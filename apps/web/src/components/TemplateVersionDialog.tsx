import React, { useEffect, useState } from 'react'
import { X, Loader2, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react'
import { useStore } from '../store/useStore'
import { cn } from '../lib/utils'

interface TemplateVersionDialogProps {
  isOpen: boolean
  onClose: () => void
}

interface TemplateVersion {
  templateVersion: string
  validationVersion: string
  formEngineId: number
  formEngineBrandName: string
}

export const TemplateVersionDialog: React.FC<TemplateVersionDialogProps> = ({ isOpen, onClose }) => {
  const { currentTemplateId, bearerToken, syncFromServer } = useStore()
  
  const [versions, setVersions] = useState<TemplateVersion[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const [syncingVersion, setSyncingVersion] = useState<string | null>(null)
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    if (!isOpen || !currentTemplateId || !bearerToken) return

    let isMounted = true
    const fetchVersions = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const isExtension = typeof window !== 'undefined' && window.location.protocol === 'chrome-extension:'
        const baseUrl = isExtension ? 'https://fasih-qd.bps.go.id' : '/api/proxy'
        const path = `/designer/api/template/list-template-version/${currentTemplateId}`

        let data: any
        if (isExtension) {
          data = await new Promise((resolve, reject) => {
            const win = window as any
            const timeout = setTimeout(() => reject(new Error('Timeout fetching versions')), 15000)
            win.chrome?.runtime?.sendMessage(
              { action: 'fetchFromBps', path, token: bearerToken },
              (res: any) => {
                clearTimeout(timeout)
                if (res?.success) resolve(res.data)
                else reject(new Error(res?.error || 'Failed to fetch'))
              }
            )
          })
        } else {
          const res = await fetch(`${baseUrl}${path}`, {
            headers: {
              'Authorization': bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}`
            }
          })
          if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
          const json = await res.json()
          if (!json.success) throw new Error(json.message || 'API Error')
          data = json.data
        }

        if (isMounted) {
          setVersions(Array.isArray(data) ? data : [])
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err.message || 'Failed to fetch versions')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    fetchVersions()
    
    return () => { isMounted = false }
  }, [isOpen, currentTemplateId, bearerToken])

  const handleSyncVersion = async (version: TemplateVersion) => {
    setSyncingVersion(version.templateVersion)
    setSyncStatus('idle')
    setError(null)

    try {
      await syncFromServer({
        templateVersion: version.templateVersion,
        validationVersion: version.validationVersion
      })
      setSyncStatus('success')
      setTimeout(() => {
        setSyncStatus('idle')
        setSyncingVersion(null)
        onClose()
      }, 1500)
    } catch (err: any) {
      setSyncStatus('error')
      setError(err.message || 'Sync failed')
      setSyncingVersion(null)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-card w-full max-w-2xl rounded-2xl shadow-2xl border flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b bg-muted/20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <RefreshCw className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold">Sync Template Version</h2>
              <p className="text-xs text-muted-foreground truncate max-w-[300px]">
                {currentTemplateId}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-xl transition-colors text-muted-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto max-h-[60vh] custom-scrollbar">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-sm font-medium">Loading versions...</p>
            </div>
          ) : error && !versions.length ? (
            <div className="flex flex-col items-center justify-center py-12 text-destructive gap-3 text-center">
              <AlertCircle className="w-10 h-10" />
              <div>
                <p className="font-bold">Failed to load versions</p>
                <p className="text-xs opacity-80 mt-1">{error}</p>
              </div>
            </div>
          ) : versions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-3">
              <RefreshCw className="w-10 h-10 opacity-20" />
              <p className="text-sm font-medium">No versions found</p>
            </div>
          ) : (
            <div className="space-y-2">
              {error && (
                <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg flex items-center gap-2 text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              
              <div className="grid gap-2">
                {versions.map((v, i) => (
                  <div 
                    key={`${v.templateVersion}-${i}`}
                    className="flex items-center justify-between p-3 rounded-xl border bg-card hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex flex-col">
                      <span className="font-bold text-sm">Version {v.templateVersion}</span>
                      <span className="text-xs text-muted-foreground">
                        Validation: {v.validationVersion} • Engine: {v.formEngineBrandName}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => handleSyncVersion(v)}
                      disabled={syncingVersion !== null}
                      className={cn(
                        "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
                        syncingVersion === v.templateVersion 
                          ? "bg-primary/20 text-primary cursor-wait"
                          : syncStatus === 'success' && syncingVersion === v.templateVersion
                            ? "bg-green-500/20 text-green-600"
                            : "bg-primary text-primary-foreground hover:bg-primary/90"
                      )}
                    >
                      {syncingVersion === v.templateVersion ? (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin" />
                          Syncing...
                        </>
                      ) : syncStatus === 'success' && syncingVersion === v.templateVersion ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          Done
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-3 h-3" />
                          Sync This Version
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
