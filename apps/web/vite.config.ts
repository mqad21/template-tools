import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import fs from 'node:fs'
import os from 'node:os'
import { execFileSync, execFile } from 'node:child_process'
import type { IncomingMessage, ServerResponse } from 'node:http'

const TOKEN_ENV_KEYS = ['SSO_PEGAWAI_TOKEN', 'SSO_EKSTERNAL_TOKEN', 'FASIH_BEARER_TOKEN', 'BEARER_TOKEN'] as const

function parseEnvFileForToken(filePath: string): { token: string; source: string } | null {
  try {
    if (!fs.existsSync(filePath)) return null
    const raw = fs.readFileSync(filePath, 'utf8')
    const lines = raw.split('\n')
    for (const key of TOKEN_ENV_KEYS) {
      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed || trimmed.startsWith('#')) continue
        const match = trimmed.match(new RegExp(`^(?:export\\s+)?${key}\\s*=\\s*(.+)$`))
        if (!match) continue
        let val = match[1].trim()
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1)
        }
        if (val) return { token: val, source: `${key} (${path.basename(path.dirname(filePath))}/.env)` }
      }
    }
  } catch {
    // ignore unreadable env file
  }
  return null
}

function readWindowsUserEnv(name: string): string {
  if (process.platform !== 'win32') return ''
  try {
    const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', name], {
      encoding: 'utf8',
      windowsHide: true,
      timeout: 1500,
    })
    for (const line of out.split('\n')) {
      const m = line.trimEnd().match(/^\s*\S+\s+REG_(?:EXPAND_)?SZ\s+(.*)$/)
      if (m && m[1].trim()) return m[1].trim()
    }
  } catch {
    // value not present in HKCU\Environment
  }
  return ''
}

function readUnixShellProfileToken(): { token: string; source: string } | null {
  if (process.platform === 'win32') return null
  const home = os.homedir()
  for (const rc of ['.zshrc', '.bashrc']) {
    const found = parseEnvFileForToken(path.join(home, rc))
    if (found) return found
  }
  return null
}

function resolveDesktopToken(): { token: string; source: string } {
  for (const key of TOKEN_ENV_KEYS) {
    const regVal = readWindowsUserEnv(key)
    if (regVal) return { token: regVal, source: key }
  }
  for (const key of TOKEN_ENV_KEYS) {
    const envVal = process.env[key]?.trim()
    if (envVal) return { token: envVal, source: key }
  }
  const unixRc = readUnixShellProfileToken()
  if (unixRc) return unixRc

  const candidateEnvFiles = [
    path.resolve(__dirname, '.env'),
    path.resolve(__dirname, '../../.env'),
    path.resolve(__dirname, '../../../.env'),
    'D:/fasih-sso/.env',
  ]
  for (const envFile of candidateEnvFiles) {
    const found = parseEnvFileForToken(envFile)
    if (found) return found
  }
  return { token: '', source: '' }
}

function isTrustedNetwork(ip: string): boolean {
  if (!ip) return false
  const clean = ip.replace(/^::ffff:/, '')
  if (clean === '127.0.0.1' || clean === '::1' || clean === 'localhost') return true
  // Allow private LAN & Tailscale IPs (10.x, 192.168.x, 172.16-31.x, 100.x)
  if (clean.startsWith('10.') || clean.startsWith('192.168.') || clean.startsWith('100.')) return true
  const m = clean.match(/^172\.(\d+)\./)
  if (m && Number(m[1]) >= 16 && Number(m[1]) <= 31) return true
  return false
}

function attachLocalTokenMiddleware(middlewares: any, prepend = false) {
  const handler = (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (req.method !== 'GET') return next()
    const remote = req.socket?.remoteAddress || ''
    if (!isTrustedNetwork(remote)) {
      res.statusCode = 403
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: 'Local token endpoint only accepts local/private network requests' }))
      return
    }

    const { token, source } = resolveDesktopToken()
    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')
    res.end(JSON.stringify({ token, source, hasToken: Boolean(token) }))
  }

  if (prepend && Array.isArray(middlewares.stack)) {
    middlewares.stack.unshift({ route: '/api/local-token', handle: handler })
  } else {
    middlewares.use('/api/local-token', handler)
  }
}

function attachEngineSyncMiddleware(middlewares: any) {
  middlewares.use('/api/engine/sync', (req: IncomingMessage, res: ServerResponse) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')
    const scriptPath = path.resolve(__dirname, '../../scripts/sync-latest-engine.mjs')
    const nodeExe = process.execPath || 'node'
    execFile(nodeExe, [scriptPath], { timeout: 45000, windowsHide: true }, (err: any, stdout: string, stderr: string) => {
      if (err) {
        res.statusCode = 500
        res.end(JSON.stringify({ success: false, error: err.message || stderr }))
      } else {
        res.statusCode = 200
        res.end(JSON.stringify({ success: true, output: stdout }))
      }
    })
  })
  middlewares.use('/api/engine/version', (req: IncomingMessage, res: ServerResponse) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')
    try {
      const verPath = path.resolve(__dirname, 'public/engine/version.json')
      if (fs.existsSync(verPath)) {
        res.statusCode = 200
        res.end(fs.readFileSync(verPath, 'utf8'))
      } else {
        res.statusCode = 404
        res.end(JSON.stringify({ error: 'version.json not found' }))
      }
    } catch (e: any) {
      res.statusCode = 500
      res.end(JSON.stringify({ error: e.message }))
    }
  })
}

function attachTemplateFsMiddleware(middlewares: any) {
  const TEMPLATES_DIR = path.resolve(__dirname, '../../templates')

  const readJsonSafe = (filePath: string) => {
    try {
      if (fs.existsSync(filePath)) {
        return JSON.parse(fs.readFileSync(filePath, 'utf8'))
      }
    } catch { }
    return null
  }

  // GET /api/fs/templates - list all local templates from disk
  middlewares.use('/api/fs/templates', (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (req.method !== 'GET') return next()
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')
    try {
      fs.mkdirSync(TEMPLATES_DIR, { recursive: true })
      const entries = fs.readdirSync(TEMPLATES_DIR, { withFileTypes: true })
      const templates = []
      for (const entry of entries) {
        if (!entry.isDirectory()) continue
        const tplDir = path.join(TEMPLATES_DIR, entry.name)
        const tplJson = readJsonSafe(path.join(tplDir, 'template.json'))
        const metaJson = readJsonSafe(path.join(tplDir, 'meta.json'))
        const stat = fs.statSync(tplDir)
        templates.push({
          id: entry.name,
          title: tplJson?.title || metaJson?.title || entry.name,
          version: tplJson?.version || metaJson?.version || '1.0.0',
          dataKey: tplJson?.dataKey || metaJson?.dataKey || '',
          updatedAt: metaJson?.updatedAt || stat.mtime.toISOString(),
          hasTemplate: Boolean(tplJson),
          hasValidation: fs.existsSync(path.join(tplDir, 'validation.json')),
          hasPreset: fs.existsSync(path.join(tplDir, 'preset.json')),
          hasResponse: fs.existsSync(path.join(tplDir, 'response.json')),
          hasPrincipals: fs.existsSync(path.join(tplDir, 'principals.json')),
        })
      }
      res.statusCode = 200
      res.end(JSON.stringify({ success: true, templates }))
    } catch (e: any) {
      res.statusCode = 500
      res.end(JSON.stringify({ success: false, error: e.message }))
    }
  })

  // /api/fs/template/:id
  middlewares.use('/api/fs/template', (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const url = new URL(req.url || '', `http://${req.headers.host || 'localhost'}`)
    const cleanPath = url.pathname.replace(/^\/api\/fs\/template/, '').replace(/^\//, '')
    const templateId = decodeURIComponent(cleanPath).split('/')[0]?.trim()

    if (!templateId) return next()

    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')

    const tplDir = path.join(TEMPLATES_DIR, templateId)

    if (req.method === 'GET') {
      try {
        if (!fs.existsSync(tplDir)) {
          res.statusCode = 404
          res.end(JSON.stringify({ success: false, error: 'Template not found on local disk' }))
          return
        }

        const template = readJsonSafe(path.join(tplDir, 'template.json'))
        const validation = readJsonSafe(path.join(tplDir, 'validation.json'))
        const preset = readJsonSafe(path.join(tplDir, 'preset.json'))
        const response = readJsonSafe(path.join(tplDir, 'response.json'))
        const principal = readJsonSafe(path.join(tplDir, 'principals.json'))
        const principalInput = readJsonSafe(path.join(tplDir, 'principal_input.json'))
        const meta = readJsonSafe(path.join(tplDir, 'meta.json'))

        res.statusCode = 200
        res.end(JSON.stringify({
          success: true,
          data: {
            id: templateId,
            template,
            validation,
            preset: preset || { predata: [] },
            response: response || { answers: [] },
            principal,
            principalInput,
            meta,
          }
        }))
      } catch (e: any) {
        res.statusCode = 500
        res.end(JSON.stringify({ success: false, error: e.message }))
      }
      return
    }

    if (req.method === 'POST') {
      let bodyStr = ''
      req.on('data', (chunk: any) => bodyStr += chunk)
      req.on('end', () => {
        try {
          const body = JSON.parse(bodyStr || '{}')
          fs.mkdirSync(tplDir, { recursive: true })

          // Backup existing template.json if modifying template
          if (body.template && fs.existsSync(path.join(tplDir, 'template.json'))) {
            const backupDir = path.join(tplDir, 'backup')
            fs.mkdirSync(backupDir, { recursive: true })
            const ts = new Date().toISOString().replace(/[:.]/g, '-')
            try {
              fs.copyFileSync(
                path.join(tplDir, 'template.json'),
                path.join(backupDir, `template_${ts}.json`)
              )
            } catch { }
          }

          if (body.template !== undefined) {
            fs.writeFileSync(path.join(tplDir, 'template.json'), JSON.stringify(body.template, null, 2), 'utf8')
          }
          if (body.validation !== undefined) {
            fs.writeFileSync(path.join(tplDir, 'validation.json'), JSON.stringify(body.validation, null, 2), 'utf8')
          }
          if (body.preset !== undefined) {
            fs.writeFileSync(path.join(tplDir, 'preset.json'), JSON.stringify(body.preset, null, 2), 'utf8')
          }
          if (body.response !== undefined) {
            fs.writeFileSync(path.join(tplDir, 'response.json'), JSON.stringify(body.response, null, 2), 'utf8')
          }
          if (body.principal !== undefined) {
            fs.writeFileSync(path.join(tplDir, 'principals.json'), JSON.stringify(body.principal, null, 2), 'utf8')
          }
          if (body.principalInput !== undefined) {
            fs.writeFileSync(path.join(tplDir, 'principal_input.json'), JSON.stringify(body.principalInput, null, 2), 'utf8')
          }

          const meta = {
            id: templateId,
            title: body.template?.title || body.meta?.title || templateId,
            version: body.template?.version || body.meta?.version || '1.0.0',
            dataKey: body.template?.dataKey || body.meta?.dataKey || '',
            updatedAt: new Date().toISOString(),
          }
          fs.writeFileSync(path.join(tplDir, 'meta.json'), JSON.stringify(meta, null, 2), 'utf8')

          res.statusCode = 200
          res.end(JSON.stringify({ success: true, id: templateId, meta }))
        } catch (e: any) {
          res.statusCode = 500
          res.end(JSON.stringify({ success: false, error: e.message }))
        }
      })
      return
    }

    if (req.method === 'DELETE') {
      try {
        if (fs.existsSync(tplDir)) {
          fs.rmSync(tplDir, { recursive: true, force: true })
        }
        res.statusCode = 200
        res.end(JSON.stringify({ success: true, id: templateId }))
      } catch (e: any) {
        res.statusCode = 500
        res.end(JSON.stringify({ success: false, error: e.message }))
      }
      return
    }

    next()
  })
}

function localEnvTokenPlugin(): Plugin {
  return {
    name: 'local-env-token',
    configureServer(server) {
      attachLocalTokenMiddleware(server.middlewares, false)
      attachEngineSyncMiddleware(server.middlewares)
      attachTemplateFsMiddleware(server.middlewares)

      // Automatically ensure latest default engine from server on dev startup
      setTimeout(() => {
        try {
          const scriptPath = path.resolve(__dirname, '../../scripts/sync-latest-engine.mjs')
          const out = execFileSync('node', [scriptPath], { encoding: 'utf8', timeout: 15000, stdio: ['pipe', 'pipe', 'ignore'] })
          const lastLine = out.trim().split('\n').pop()
          if (lastLine) console.log(lastLine)
        } catch { }
      }, 1500)
    },
    configurePreviewServer(server) {
      attachLocalTokenMiddleware(server.middlewares, true)
      attachEngineSyncMiddleware(server.middlewares)
      attachTemplateFsMiddleware(server.middlewares)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  envPrefix: ['VITE_', 'SSO_'],
  plugins: [react(), localEnvTokenPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'zustand',
      'lucide-react',
      'clsx',
      'tailwind-merge',
      'idb-keyval',
      'jszip',
      '@monaco-editor/react',
      'monaco-editor',
      '@fasih-form-studio/shared',
    ],
  },
  server: {
    host: true,
    allowedHosts: true,
    port: 5175,
    proxy: {
      '/api/sso': {
        target: 'https://sso.bps.go.id',
        changeOrigin: true,
        cookiePathRewrite: '/',
        timeout: 20000,
        proxyTimeout: 20000,
        rewrite: (path) => path.replace(/^\/api\/sso/, ''),
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes) => {
            if (proxyRes.headers.location && proxyRes.headers.location.startsWith('/')) {
              proxyRes.headers.location = '/api/sso' + proxyRes.headers.location
            }
          })
        }
      },
      '/api/proxy-sm': {
        target: 'https://fasih-sm.bps.go.id',
        changeOrigin: true,
        cookiePathRewrite: '/',
        timeout: 20000,
        proxyTimeout: 20000,
        rewrite: (path) => path.replace(/^\/api\/proxy-sm/, ''),
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes) => {
            if (proxyRes.headers.location && proxyRes.headers.location.startsWith('/')) {
              proxyRes.headers.location = '/api/proxy-sm' + proxyRes.headers.location
            }
          })
        }
      },
      '/api/proxy': {
        target: 'https://fasih-survey.bps.go.id',
        changeOrigin: true,
        cookiePathRewrite: '/',
        timeout: 20000,
        proxyTimeout: 20000,
        rewrite: (path) => path.replace(/^\/api\/proxy/, ''),
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes) => {
            if (proxyRes.headers.location && proxyRes.headers.location.startsWith('/')) {
              proxyRes.headers.location = '/api/proxy' + proxyRes.headers.location
            }
          })
        }
      }
    }
  }
})
