import React, { useState, useEffect, useRef } from 'react'
import { Key, Settings, X, Globe, Shield, Copy, Check, Eye, EyeOff, Trash2, LogIn, Wifi, WifiOff } from 'lucide-react'
import { useStore } from '../store/useStore'
import { loginWithSSO } from '../lib/oauth'
import { cn } from '../lib/utils'

interface SettingsDialogProps {
  isOpen: boolean
  onClose: () => void
}

export const SettingsDialog: React.FC<SettingsDialogProps> = ({ isOpen, onClose }) => {
  const { bearerToken, useProxy, setGlobalSettings, setUseProxy } = useStore()

  const [token, setToken] = useState(bearerToken)
  const [showToken, setShowToken] = useState(false)
  const [copied, setCopied] = useState(false)
  const [savedToken, setSavedToken] = useState(false)
  const saveTimerRef = useRef<any>(null)

  useEffect(() => {
    if (isOpen) {
      setToken(bearerToken)
      setShowToken(false)
      setCopied(false)
    }
  }, [isOpen, bearerToken])

  if (!isOpen) return null

  // Auto-persist token with debounce
  const handleTokenChange = (val: string) => {
    setToken(val)
    clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => {
      setGlobalSettings(val)
      setSavedToken(true)
      setTimeout(() => setSavedToken(false), 1500)
    }, 600)
  }

  const handleCopy = () => {
    if (!token) return
    navigator.clipboard.writeText(token)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const handleClear = () => {
    setToken('')
    setGlobalSettings('')
  }

  const handleProxyToggle = () => {
    setUseProxy(!useProxy)
  }

  const tokenPreview = token
    ? showToken
      ? token
      : token.slice(0, 12) + '••••••••••••' + token.slice(-4)
    : ''

  const hasToken = Boolean(token)

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-background/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-sm bg-card border rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300">

        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold leading-none">Settings</h2>
              <p className="text-[10px] text-muted-foreground mt-0.5">Auto-saved to browser</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-muted rounded-full transition-colors text-muted-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">

          {/* Bearer Token */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <Key className="w-3 h-3" />
                Bearer Token
              </label>
              <div className="flex items-center gap-1">
                {savedToken && (
                  <span className="text-[9px] font-bold text-green-600 animate-in fade-in">Saved ✓</span>
                )}
                {hasToken && (
                  <>
                    <button
                      type="button"
                      onClick={() => setShowToken(v => !v)}
                      className="p-1 rounded text-muted-foreground hover:text-foreground transition-colors"
                      title={showToken ? 'Hide token' : 'Show token'}
                    >
                      {showToken ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="p-1 rounded text-muted-foreground hover:text-foreground transition-colors"
                      title="Copy token"
                    >
                      {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={handleClear}
                      className="p-1 rounded text-muted-foreground hover:text-destructive transition-colors"
                      title="Clear token"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </>
                )}
              </div>
            </div>

            <textarea
              placeholder="Paste bearer token here..."
              className="w-full px-3 py-2.5 bg-background border rounded-xl text-[11px] font-mono focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none leading-relaxed"
              style={{ minHeight: 72 }}
              value={showToken ? token : tokenPreview}
              onFocus={() => setShowToken(true)}
              onBlur={() => setShowToken(false)}
              onChange={(e) => handleTokenChange(e.target.value)}
              spellCheck={false}
            />

            {/* SSO Buttons */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => loginWithSSO('pegawai')}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-primary/8 text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground rounded-xl text-[10px] font-bold transition-all"
              >
                <LogIn className="w-3 h-3" />
                SSO Pegawai
              </button>
              <button
                type="button"
                onClick={() => loginWithSSO('eksternal')}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-muted text-muted-foreground hover:bg-muted/80 rounded-xl text-[10px] font-bold transition-all"
              >
                <Globe className="w-3 h-3" />
                SSO Eksternal
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t" />

          {/* Proxy Toggle */}
          <div
            className={cn(
              "flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all select-none",
              useProxy
                ? "bg-primary/5 border-primary/20"
                : "bg-muted/30 border-transparent"
            )}
            onClick={handleProxyToggle}
          >
            <div className="flex items-center gap-2.5">
              {useProxy
                ? <Wifi className="w-4 h-4 text-primary" />
                : <WifiOff className="w-4 h-4 text-muted-foreground" />
              }
              <div>
                <p className="text-xs font-bold leading-none">
                  {useProxy ? 'Proxy Mode' : 'Direct Mode'}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5 leading-tight">
                  {useProxy
                    ? 'Via Vercel proxy — for public APIs'
                    : 'Direct fetch — needs CORS extension'}
                </p>
              </div>
            </div>
            {/* Toggle */}
            <div
              className={cn(
                "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors",
                useProxy ? "bg-primary" : "bg-muted-foreground/30"
              )}
            >
              <span
                className={cn(
                  "pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm ring-0 transition-transform",
                  useProxy ? "translate-x-4" : "translate-x-0.5"
                )}
              />
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-5 pb-5">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-muted hover:bg-muted/80 text-muted-foreground text-xs font-bold rounded-xl transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
