import React, { useEffect, useState } from 'react'
import { Loader2, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react'
import { useStore } from '../store/useStore'
import { cn } from '../lib/utils'
import { Modal } from './Modal'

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
  const currentTemplateId = useStore(s => s.currentTemplateId)
  const bearerToken = useStore(s => s.bearerToken)
  const syncFromServer = useStore(s => s.syncFromServer)

  const [versions, setVersions] = useState<TemplateVersion[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [syncingVersion, setSyncingVersion] = useState<string | null>(null)
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    if (!isOpen) return
    if (!currentTemplateId || !bearerToken) {
      setVersions([])
      setError(!currentTemplateId ? 'Select a template ID first.' : 'Configure bearer token in Settings first.')
      return
    }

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
                else reject(new Error(res?.error || 'Failed to fetch versions'))
              }
            )
          })
        } else {
          const res = await fetch(`${baseUrl}${path}`, {
            headers: {
              Authorization: bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}`,
            },
          })
          if (!res.ok) throw new Error(`HTTP error ${res.status}`)
          const json = await res.json()
          if (!json.success) throw new Error(json.message || 'API error')
          data = json.data
        }

        if (isMounted) {
          setVersions(Array.isArray(data) ? data : [])
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err.message || 'Failed to load template versions')
        }
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    fetchVersions()
    return () => {
      isMounted = false
    }
  }, [isOpen, currentTemplateId, bearerToken])

  const handleSyncVersion = async (version: TemplateVersion) => {
    setSyncingVersion(version.templateVersion)
    setSyncStatus('idle')
    setError(null)
    try {
      await syncFromServer({
        templateVersion: version.templateVersion,
        validationVersion: version.validationVersion,
      })
      setSyncStatus('success')
      setTimeout(() => {
        setSyncStatus('idle')
        setSyncingVersion(null)
        onClose()
      }, 900)
    } catch (err: any) {
      setSyncStatus('error')
      setError(err.message || 'Sync failed')
      setSyncingVersion(null)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Template Versions"
      subtitle={currentTemplateId || 'No template selected'}
      subtitleMono={Boolean(currentTemplateId)}
      size="lg"
    >
      <div className="p-4 overflow-y-auto custom-scrollbar flex-1">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-2.5">
            <Loader2 className="w-6 h-6 animate-spin text-primary" aria-hidden="true" />
            <p className="text-xs">Loading template versions from BPS server...</p>
          </div>
        ) : error && versions.length === 0 ? (
          <div role="alert" className="p-4 bg-danger-bg border border-danger/40 rounded text-danger flex items-start gap-2.5 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Could not load template versions</p>
              <p className="mt-1">{error}</p>
            </div>
          </div>
        ) : versions.length === 0 ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            No published versions returned for this template ID.
          </div>
        ) : (
          <div className="space-y-2">
            {error && (
              <div role="alert" className="p-3 bg-danger-bg border border-danger/40 text-danger rounded text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}
            <div className="divide-y divide-border border border-border rounded">
              {versions.map((v, i) => {
                const isSyncingThis = syncingVersion === v.templateVersion
                const isDoneThis = syncStatus === 'success' && isSyncingThis

                return (
                  <div
                    key={`${v.templateVersion}-${i}`}
                    className="flex items-center justify-between gap-3 p-3 bg-canvas/40 hover:bg-inset/60 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold font-mono text-foreground">
                        v{v.templateVersion}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Validation: <span className="font-mono">{v.validationVersion}</span> · Engine: {v.formEngineBrandName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSyncVersion(v)}
                      disabled={syncingVersion !== null}
                      className={cn(
                        'min-h-[38px] px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors',
                        isDoneThis
                          ? 'bg-success-bg text-success border border-success/40'
                          : isSyncingThis
                            ? 'bg-inset text-muted-foreground'
                            : 'bg-primary text-primary-foreground hover:bg-primary-hover disabled:bg-inset disabled:text-muted-foreground disabled:border disabled:border-border'
                      )}
                    >
                      {isDoneThis ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Synced
                        </>
                      ) : isSyncingThis ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                          Syncing...
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                          Sync Version
                        </>
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}
