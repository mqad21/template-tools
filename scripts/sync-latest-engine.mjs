import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import https from 'https'
import http from 'http'
import { execFileSync } from 'child_process'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const ENGINE_DEST_DIRS = [
  path.join(ROOT_DIR, 'apps', 'web', 'public', 'engine'),
  path.join(ROOT_DIR, 'apps', 'extension', 'public', 'web', 'engine'),
]

// Try loading jszip from node_modules/.pnpm/jszip@3.10.1 or workspace
let JSZip
try {
  const pnpmDir = path.join(ROOT_DIR, 'node_modules', '.pnpm')
  if (fs.existsSync(pnpmDir)) {
    const jszipFolder = fs.readdirSync(pnpmDir).find(d => d.startsWith('jszip@'))
    if (jszipFolder) {
      const jszipPath = path.join(pnpmDir, jszipFolder, 'node_modules', 'jszip', 'dist', 'jszip.min.js')
      const mod = await import('file://' + jszipPath.replace(/\\/g, '/'))
      JSZip = mod.default || mod
    }
  }
} catch (e) {
  console.warn('[sync-engine] Could not load jszip directly:', e.message)
}

export function resolveToken() {
  try {
    const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', 'SSO_PEGAWAI_TOKEN'], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] })
    const m = out.match(/SSO_PEGAWAI_TOKEN\s+REG_SZ\s+(\S+)/)
    if (m && m[1]) {
      console.log('[sync-engine] Found token in Windows Registry HKCU\\Environment')
      return m[1].trim()
    }
  } catch {}
  if (process.env.SSO_PEGAWAI_TOKEN) {
    console.log('[sync-engine] Found token in process.env.SSO_PEGAWAI_TOKEN')
    return process.env.SSO_PEGAWAI_TOKEN
  }
  try {
    const envPaths = [
      path.join(ROOT_DIR, '.env'),
      path.join(ROOT_DIR, 'apps', 'web', '.env'),
      path.join(process.cwd(), '.env'),
    ]
    for (const ep of envPaths) {
      if (fs.existsSync(ep)) {
        const text = fs.readFileSync(ep, 'utf8')
        const m = text.match(/SSO_PEGAWAI_TOKEN=(?:Bearer\s+)?([^\r\n"']+)/)
        if (m && m[1]) {
          console.log('[sync-engine] Found token in .env at', ep)
          return m[1].trim()
        }
      }
    }
  } catch {}
  return ''
}

function fetchJson(url, token) {
  return new Promise((resolve, reject) => {
    const cleanToken = token.replace(/^Bearer\s+/i, '').trim()
    const u = new URL(url)
    const client = u.protocol === 'https:' ? https : http
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Authorization': `Bearer ${cleanToken}`,
        'Accept': 'application/json, text/plain, */*',
        'X-Requested-With': 'XMLHttpRequest'
      }
    }

    const req = client.get(url, options, (res) => {
      console.log(`[sync-engine] HTTP ${res.statusCode} from ${url}`)
      let data = ''
      res.on('data', chunk => data += chunk)
      res.on('end', () => {
        try {
          resolve(JSON.parse(data))
        } catch (e) {
          reject(new Error(`Failed to parse JSON (HTTP ${res.statusCode}): ${data.slice(0, 200)}`))
        }
      })
    })
    req.on('error', reject)
  })
}

function downloadBinary(url, token) {
  return new Promise((resolve, reject) => {
    const cleanToken = token.replace(/^Bearer\s+/i, '').trim()
    const u = new URL(url)
    const client = u.protocol === 'https:' ? https : http
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Authorization': `Bearer ${cleanToken}`,
        'Accept': '*/*'
      }
    }

    const req = client.get(url, options, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadBinary(res.headers.location, token).then(resolve, reject)
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Download failed with status HTTP ${res.statusCode}`))
      }
      const chunks = []
      res.on('data', c => chunks.push(c))
      res.on('end', () => resolve(Buffer.concat(chunks)))
    })
    req.on('error', reject)
  })
}

export async function syncLatestEngine(options = {}) {
  const token = options.token || resolveToken()
  if (!token) {
    throw new Error('SSO_PEGAWAI_TOKEN not found in environment or Windows registry.')
  }

  console.log('[sync-engine] Fetching engine release list from BPS server...')
  let listUrl = 'https://fasih-survey.bps.go.id/designer/api/form-engine/list-form-engine-release'
  let listData
  try {
    listData = await fetchJson(listUrl, token)
  } catch (err) {
    listUrl = 'http://localhost:5175/api/proxy/designer/api/form-engine/list-form-engine-release'
    listData = await fetchJson(listUrl, token)
  }

  const releases = (listData.data || [])
    .filter(r => r.formEngineId === 2)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  if (releases.length === 0) {
    throw new Error('No formEngineId=2 releases found.')
  }

  const latest = releases[0]
  console.log(`[sync-engine] Found latest release: v${latest.version} (Created: ${latest.createdAt})`)

  // Check if existing version matches
  const currentVerPath = path.join(ENGINE_DEST_DIRS[0], 'version.json')
  if (!options.force && fs.existsSync(currentVerPath)) {
    try {
      const cur = JSON.parse(fs.readFileSync(currentVerPath, 'utf8'))
      if (cur.version === latest.version) {
        console.log(`[sync-engine] Local default engine is already up to date (v${latest.version}).`)
        // Still ensure both dirs have it
        for (const destDir of ENGINE_DEST_DIRS) {
          if (!fs.existsSync(path.join(destDir, 'fasih-form.js'))) {
            fs.mkdirSync(destDir, { recursive: true })
            fs.copyFileSync(path.join(ENGINE_DEST_DIRS[0], 'fasih-form.js'), path.join(destDir, 'fasih-form.js'))
            fs.copyFileSync(path.join(ENGINE_DEST_DIRS[0], 'fasih-form.css'), path.join(destDir, 'fasih-form.css'))
            fs.copyFileSync(path.join(ENGINE_DEST_DIRS[0], 'version.json'), path.join(destDir, 'version.json'))
          }
        }
        return { updated: false, version: latest.version, createdAt: latest.createdAt }
      }
    } catch {}
  }

  console.log(`[sync-engine] Downloading release zip for v${latest.version}...`)
  const dlUrl = `https://fasih-survey.bps.go.id/mobile/assignment-sync/api/mobile/template/download-form-engine?formEngineId=2&version=${encodeURIComponent(latest.version)}`
  const zipBuf = await downloadBinary(dlUrl, token)
  console.log(`[sync-engine] Downloaded ${zipBuf.length} bytes. Extracting to destinations...`)

  if (!JSZip) {
    throw new Error('JSZip is not available for unpacking engine zip')
  }

  const zip = await JSZip.loadAsync(zipBuf)
  let jsFile = zip.file(/fasih-form\.umd\.js$/i)[0] || zip.file(/fasih-form.*\.js$/i)[0]
  let cssFile = zip.file(/style\.css$/i)[0] || zip.file(/\.css$/i)[0]

  if (!jsFile) throw new Error('No JS bundle found in engine zip')

  const jsText = await jsFile.async('nodebuffer')
  const cssText = cssFile ? await cssFile.async('nodebuffer') : Buffer.from('')
  const versionData = JSON.stringify({
    version: latest.version,
    createdAt: latest.createdAt,
    updatedLocally: new Date().toISOString()
  }, null, 2)

  for (const destDir of ENGINE_DEST_DIRS) {
    fs.mkdirSync(destDir, { recursive: true })
    fs.writeFileSync(path.join(destDir, 'fasih-form.js'), jsText)
    fs.writeFileSync(path.join(destDir, 'fasih-form.css'), cssText)
    fs.writeFileSync(path.join(destDir, 'version.json'), versionData)
    console.log(`[sync-engine] Updated assets in ${destDir}`)
  }

  console.log(`[sync-engine] Successfully updated default engine to v${latest.version}!`)
  return { updated: true, version: latest.version, createdAt: latest.createdAt }
}

const isDirectRun = process.argv[1] && (
  process.argv[1].endsWith('sync-latest-engine.mjs') ||
  process.argv[1].replace(/\\/g, '/').endsWith('scripts/sync-latest-engine.mjs')
)

if (isDirectRun) {
  syncLatestEngine().catch(err => {
    console.error('[sync-engine] Failed:', err.message)
    process.exit(1)
  })
}
