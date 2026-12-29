import React, { useState, useEffect, useRef } from 'react'
import { Copy, Check, Eye, EyeOff, Trash2, Terminal, RefreshCw, LogIn, Globe, Sun, Moon } from 'lucide-react'
import { useStore } from '../store/useStore'
import { loginWithSSO } from '../lib/oauth'
import { cn } from '../lib/utils'
import { Modal } from './Modal'

interface SettingsDialogProps {
  isOpen: boolean
  onClose: () => void
}

export const SettingsDialog: React.FC<SettingsDialogProps> = ({ isOpen, onClose }) => {
  const bearerToken = useStore(s => s.bearerToken)
  const tokenSource = useStore(s => s.tokenSource)
  const useProxy = useStore(s => s.useProxy)
  const theme = useStore(s => s.theme)
  const setGlobalSettings = useStore(s => s.setGlobalSettings)
  const loadTokenFromDesktopEnv = useStore(s => s.loadTokenFromDesktopEnv)
  const setUseProxy = useStore(s => s.setUseProxy)
  const toggleTheme = useStore(s => s.toggleTheme)

  const [token, setToken] = useState(bearerToken)
  const [showToken, setShowToken] = useState(false)
  const [copied, setCopied] = useState(false)
  const [savedToken, setSavedToken] = useState(false)
  const [envStatus, setEnvStatus] = useState<{ kind: 'idle' | 'loading' | 'ok' | 'err'; msg?: string }>({ kind: 'idle' })
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (isOpen) {
      setToken(bearerToken)
      setShowToken(false)
      setCopied(false)
      setSavedToken(false)
      setEnvStatus({ kind: 'idle' })
    }
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    }
  }, [isOpen, bearerToken])

  const handleTokenChange = (val: string) => {
    setToken(val)
    setEnvStatus({ kind: 'idle' })
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => {
      setGlobalSettings(val, 'manual')
      setSavedToken(true)
      setTimeout(() => setSavedToken(false), 1500)
    }, 500)
  }

  const handleLoadFromEnv = async () => {
    setEnvStatus({ kind: 'loading' })
    const res = await loadTokenFromDesktopEnv(true)
    if (res.ok) {
      setEnvStatus({ kind: 'ok', msg: `Loaded from ${res.source}` })
    } else {
      setEnvStatus({ kind: 'err', msg: res.error || 'Desktop env token unavailable' })
    }
  }

  const handleCopy = () => {
    if (!token) return
    navigator.clipboard.writeText(token)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const handleClear = () => {
    setToken('')
    setGlobalSettings('', 'manual')
    setEnvStatus({ kind: 'idle' })
  }

  const tokenPreview = token
    ? showToken
      ? token
      : `${token.slice(0, 12)}...${token.slice(-6)}`
    : ''

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Settings"
      subtitle="Authentication and request proxy (saved in browser)"
      size="sm"
      footer={
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 bg-inset border border-border-control hover:bg-surface text-foreground text-xs font-medium rounded transition-colors"
          >
            Done
          </button>
        </div>
      }
    >
      <div className="p-4 space-y-5 overflow-y-auto custom-scrollbar">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <label htmlFor="settings-bearer-token" className="text-xs font-semibold text-foreground">
                Bearer Token
              </label>
              {Boolean(token) && tokenSource === 'env' && (
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-sm bg-inset border border-border text-primary">
                  desktop env
                </span>
              )}
              {Boolean(token) && tokenSource === 'sso' && (
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-sm bg-inset border border-border text-primary">
                  sso
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              {savedToken && (
                <span className="text-xs font-medium text-success mr-1">Saved</span>
              )}
              {Boolean(token) && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowToken(v => !v)}
                    aria-label={showToken ? 'Hide bearer token' : 'Show bearer token'}
                    className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-inset transition-colors"
                  >
                    {showToken ? <EyeOff className="w-3.5 h-3.5" aria-hidden="true" /> : <Eye className="w-3.5 h-3.5" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy bearer token"
                    className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-inset transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear bearer token"
                    className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded text-muted-foreground hover:text-danger hover:bg-danger-bg transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>

          <textarea
            id="settings-bearer-token"
            data-autofocus
            placeholder="Paste bearer token or login via SSO..."
            className="w-full px-3 py-2 bg-canvas border border-border-control rounded text-xs font-mono text-foreground placeholder:text-muted-foreground/70 resize-y min-h-[76px]"
            value={showToken ? token : tokenPreview}
            onFocus={() => setShowToken(true)}
            onBlur={() => setShowToken(false)}
            onChange={(e) => handleTokenChange(e.target.value)}
            spellCheck={false}
          />

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => loginWithSSO('pegawai')}
              className="min-h-[36px] px-3 py-1.5 rounded border border-primary/40 bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <LogIn className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>SSO Pegawai</span>
            </button>
            <button
              type="button"
              onClick={() => loginWithSSO('eksternal')}
              className="min-h-[36px] px-3 py-1.5 rounded border border-border-control bg-inset hover:border-primary text-foreground text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
              <span>SSO Eksternal</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 p-2.5 rounded border border-border bg-inset/40">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Terminal className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>
                  Run <code className="font-mono text-foreground">fasih-sso pegawai</code> in terminal
                </span>
              </div>
              {envStatus.kind === 'ok' && (
                <p className="text-xs text-success mt-1">{envStatus.msg}</p>
              )}
              {envStatus.kind === 'err' && (
                <p className="text-xs text-warning mt-1">{envStatus.msg}</p>
              )}
            </div>

            <button
              type="button"
              onClick={handleLoadFromEnv}
              disabled={envStatus.kind === 'loading'}
              className="min-h-[34px] px-2.5 py-1.5 rounded border border-border-control bg-inset hover:border-primary text-xs font-medium text-foreground flex items-center gap-1.5 shrink-0 disabled:opacity-60"
            >
              <RefreshCw className={cn('w-3.5 h-3.5 text-primary', envStatus.kind === 'loading' && 'animate-spin')} aria-hidden="true" />
              <span>Load Env</span>
            </button>
          </div>
        </div>

          <div className="flex items-center justify-between gap-4 p-3 rounded border border-border bg-inset/50">
            <div className="min-w-0">
              <span id="theme-mode-label" className="block text-xs font-semibold text-foreground">
                Appearance
              </span>
              <span className="block text-xs text-muted-foreground mt-0.5">
                {theme === 'dark' ? 'Dark mode active' : 'Light mode active'}
              </span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={theme === 'light'}
              aria-labelledby="theme-mode-label"
              onClick={toggleTheme}
              className="min-h-[34px] px-3 py-1.5 rounded border border-border-control bg-canvas hover:border-primary text-xs font-medium text-foreground flex items-center gap-1.5 shrink-0 transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-warning" aria-hidden="true" />
                  <span>Light</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 p-3 rounded border border-border bg-inset/50">
          <div className="min-w-0">
            <span id="proxy-mode-label" className="block text-xs font-semibold text-foreground">
              {useProxy ? 'Proxy Mode' : 'Direct Mode'}
            </span>
            <span className="block text-xs text-muted-foreground mt-0.5">
              {useProxy
                ? 'Route BPS API requests through local/Vercel proxy'
                : 'Fetch directly from browser (requires CORS)'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-mono text-muted-foreground">
              {useProxy ? 'ON' : 'OFF'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={useProxy}
              aria-labelledby="proxy-mode-label"
              onClick={() => setUseProxy(!useProxy)}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors p-0.5',
                useProxy
                  ? 'bg-primary border-primary'
                  : 'bg-canvas border-border-control'
              )}
            >
              <span
                className={cn(
                  'block h-4 w-4 rounded-full transition-transform',
                  useProxy
                    ? 'translate-x-5 bg-primary-foreground'
                    : 'translate-x-0 bg-foreground'
                )}
              />
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
