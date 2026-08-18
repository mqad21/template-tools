import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  envPrefix: ['VITE_', 'SSO_'],
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    proxy: {
      '/api/proxy-sm': {
        target: 'https://fasih-sm.bps.go.id',
        changeOrigin: true,
        cookiePathRewrite: '/',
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
        rewrite: (path) => path.replace(/^\/api\/proxy/, ''),
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes) => {
            if (proxyRes.headers.location && proxyRes.headers.location.startsWith('/')) {
              proxyRes.headers.location = '/api/proxy' + proxyRes.headers.location
            }
          })
        }
      },
      '/api/sso': {
        target: 'https://sso.bps.go.id',
        changeOrigin: true,
        cookiePathRewrite: '/',
        rewrite: (path) => path.replace(/^\/api\/sso/, ''),
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes) => {
            if (proxyRes.headers.location && proxyRes.headers.location.startsWith('/')) {
              proxyRes.headers.location = '/api/sso' + proxyRes.headers.location
            }
          })
        }
      }
    }
  }
})
