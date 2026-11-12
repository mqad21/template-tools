import JSZip from 'jszip'
import { AlertCircle, Check, Download, Loader2, RefreshCw, Save, Settings2, PanelLeftOpen, ZoomIn, ZoomOut } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { getEngine } from '../lib/engineStorage'
import { cn } from '../lib/utils'
import { useStore } from '../store/useStore'
import { EngineConfigDialog } from './EngineConfigDialog'

const STATIC_JS_URL = '/engine/fasih-form.js'
const STATIC_CSS_URL = '/engine/fasih-form.css'

let builtInCache: { js: string; css: string } | null = null

declare global {
  interface Window {
    FasihForm?: any
    lib?: any
    fasihFormInstance?: any
  }
}

interface FormPreviewProps {
  isEditorOpen?: boolean
  onOpenEditor?: () => void
}

export const FormPreview: React.FC<FormPreviewProps> = ({ isEditorOpen = true, onOpenEditor }) => {
  const template = useStore(s => s.template)
  const validation = useStore(s => s.validation)
  const preset = useStore(s => s.preset)
  const externalResponseVersion = useStore(s => s.externalResponseVersion)
  const principalInput = useStore(s => s.principalInput)
  const previewMode = useStore(s => s.previewMode)
  const selectedEngineVersion = useStore(s => s.selectedEngineVersion)
  const assignmentId = useStore(s => s.assignmentId)
  const setAssignmentId = useStore(s => s.setAssignmentId)
  const assignmentMeta = useStore(s => s.assignmentMeta)

  const [loading, setLoading] = useState(true)
  const [isRendering, setIsRendering] = useState(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const instanceRef = useRef<any>(null)
  const disposeRef = useRef<(() => void) | null>(null)
  const [reloadKey, setReloadKey] = useState(0)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success'>('idle')
  const [showConfig, setShowConfig] = useState(false)

  const engineConfig = useStore(s => s.engineConfig)
  const setEngineConfig = useStore(s => s.setEngineConfig)

  const [zoom, setZoom] = useState<number>(() => {
    if (typeof window === 'undefined') return 1
    const saved = localStorage.getItem('fasih_preview_zoom')
    const val = Number(saved)
    return !isNaN(val) && val >= 0.3 && val <= 2.0 ? val : 1
  })

  const updateZoom = (nextZoom: number | ((prev: number) => number)) => {
    setZoom(prev => {
      const computed = typeof nextZoom === 'function' ? nextZoom(prev) : nextZoom
      const rounded = Math.round(Math.max(0.3, Math.min(2.0, computed)) * 100) / 100
      try {
        localStorage.setItem('fasih_preview_zoom', String(rounded))
      } catch {}
      return rounded
    })
  }

  const parseRemarkSafe = () => {
    try {
      return JSON.parse(engineConfig.remarkJson || '{}')
    } catch {
      return {}
    }
  }

  const parsePrincipalsSafe = () => {
    try {
      return JSON.parse(engineConfig.principalsJson || '[]')
    } catch {
      return []
    }
  }

  const parseUserSafe = () => {
    try {
      return JSON.parse(engineConfig.userJson || '{}')
    } catch {
      return { username: 'tester', role: 'Developer' }
    }
  }

  useEffect(() => {
    if (principalInput?.principals && (!engineConfig.principalsJson || engineConfig.principalsJson === '[]')) {
      setEngineConfig({
        principalsJson: JSON.stringify(principalInput.principals, null, 2),
      })
    }
  }, [principalInput])

  useEffect(() => {
    if (!assignmentMeta) return
    const initialMode = assignmentMeta.listing ? '1' : '2'
    const updates: any = { initialMode }
    if (assignmentMeta.mode) {
      updates.mode = assignmentMeta.mode
    }
    setEngineConfig(updates)
  }, [assignmentMeta])

  const handleReload = () => {
    setError(null)
    setLoading(true)
    setReady(false)
    setReloadKey(prev => prev + 1)
  }

  const setPreviewMode = (mode: 'mobile' | 'desktop') => {
    useStore.getState().setPreviewMode(mode)
  }

  const handleTriggerSave = () => {
    const instance = instanceRef.current
    if (!instance) {
      setError('Form instance is not ready yet. Wait for rendering to complete.')
      return
    }
    const ref = instance.ref || instance
    if (typeof ref.emit === 'function') {
      ref.emit('trigger-save')
    } else if (instance.event?.emit) {
      instance.event.emit('trigger-save')
    }
  }

  const handleDownloadZip = async () => {
    try {
      const { response: currentResp } = useStore.getState()
      const zip = new JSZip()
      if (template) zip.file('template.json', JSON.stringify(template, null, 2))
      if (preset) zip.file('preset.json', JSON.stringify(preset, null, 2))
      if (currentResp) zip.file('response.json', JSON.stringify(currentResp, null, 2))
      if (validation) zip.file('validation.json', JSON.stringify(validation, null, 2))

      const content = await zip.generateAsync({ type: 'blob' })
      const url = URL.createObjectURL(content)
      const a = document.createElement('a')
      a.href = url
      a.download = `form-assets-${Date.now()}.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (e) {
      console.error('Failed to generate zip', e)
    }
  }

  // 1. Resource loading & synchronous engine injection into iframe
  useEffect(() => {
    let mounted = true
    if (!iframeRef.current) return

    const loadResources = async () => {
      setLoading(true)
      setReady(false)
      setError(null)

      try {
        let jsText = ''
        let cssText = ''

        if (selectedEngineVersion) {
          const engine = await getEngine(selectedEngineVersion)
          if (engine) {
            jsText = engine.js
            cssText = engine.css
          }
        }

        if (!jsText) {
          if (builtInCache) {
            jsText = builtInCache.js
            cssText = builtInCache.css
          } else {
            const [jsRes, cssRes] = await Promise.all([
              fetch(STATIC_JS_URL),
              fetch(STATIC_CSS_URL),
            ])
            if (!jsRes.ok) throw new Error(`Failed to fetch FasihForm script (${jsRes.status})`)
            jsText = await jsRes.text()
            if (cssRes.ok) {
              cssText = await cssRes.text()
            }
            builtInCache = { js: jsText, css: cssText }
          }
        }

        if (!mounted || !iframeRef.current) return

        const iframeDoc = iframeRef.current.contentDocument
        const iframeWin = iframeRef.current.contentWindow as any
        if (!iframeDoc || !iframeWin) return

        iframeDoc.open()
        iframeDoc.write(
          "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8' /><meta name='viewport' content='width=device-width, initial-scale=1' /><title>Fasih Form Client</title></head><body style='margin: 0; padding: 0;'><div id='root' style='width: 100%; height: 100svh;'></div></body></html>"
        )
        iframeDoc.close()

        if (cssText) {
          const st = iframeDoc.createElement('style')
          st.setAttribute('data-fasih-engine', 'true')
          st.textContent = cssText
          iframeDoc.head.appendChild(st)
        }

        const s = iframeDoc.createElement('script')
        s.setAttribute('data-fasih-engine', 'true')
        s.textContent = jsText
        iframeDoc.head.appendChild(s)

        let attempts = 0
        const checkReady = () => {
          if (!mounted) return
          const engine = iframeWin.FasihForm || iframeWin.lib
          if (
            typeof engine === 'function' ||
            (engine && (typeof engine.init === 'function' || typeof engine.render === 'function'))
          ) {
            setLoading(false)
            setReady(true)
            setError(null)
          } else if (attempts < 60) {
            attempts++
            setTimeout(checkReady, 50)
          } else {
            setError('FasihForm engine failed to initialize in preview iframe.')
            setLoading(false)
          }
        }

        setTimeout(checkReady, 40)
      } catch (err: any) {
        if (mounted) {
          setError(err.message || 'Failed to load form engine')
          setLoading(false)
        }
      }
    }

    loadResources()
    return () => {
      mounted = false
    }
  }, [selectedEngineVersion, reloadKey])

  // 2. Synchronous render execution
  useEffect(() => {
    let mounted = true
    if (!ready || !template || !iframeRef.current) {
      setIsRendering(false)
      return
    }

    const iframeDoc = iframeRef.current.contentDocument
    const iframeWin = iframeRef.current.contentWindow as any
    if (!iframeDoc || !iframeWin) {
      setIsRendering(false)
      return
    }

    setIsRendering(true)

    const timer = setTimeout(() => {
      if (!mounted) return
      try {
        if (disposeRef.current) {
          try { disposeRef.current() } catch {}
          disposeRef.current = null
        }
        if (instanceRef.current?.event?.off) {
          try {
            instanceRef.current.event.off('save')
            instanceRef.current.event.off('lookup-request')
            instanceRef.current.event.off('external-data-fetch')
          } catch {}
        }
        instanceRef.current = null

        let root = iframeDoc.getElementById('root')
        if (!root) {
          root = iframeDoc.createElement('div')
          root.id = 'root'
          root.style.width = '100%'
          root.style.height = '100svh'
          iframeDoc.body.appendChild(root)
        } else {
          while (root.firstChild) {
            root.removeChild(root.firstChild)
          }
        }

        const FF = iframeWin.FasihForm || iframeWin.lib
        if (!FF) throw new Error('FasihForm engine not available in iframe')

        const fastClone = (obj: any) => {
          if (!obj) return null
          try {
            return JSON.parse(JSON.stringify(obj))
          } catch {
            return obj
          }
        }

        const currentResponse = useStore.getState().response

        const options = {
          debug: false,
          mode: engineConfig.mode || 'CAPI',
          assignmentId: assignmentId || 'preview',
          template: fastClone(template),
          validation: validation ? fastClone(validation) : { testFunctions: [] },
          preset: preset ? fastClone(preset) : { predata: [] },
          response: currentResponse ? fastClone(currentResponse) : { answers: [] },
          remark: parseRemarkSafe(),
          principals: parsePrincipalsSafe(),
          formMode: Number(engineConfig.formMode) || 1,
          initialMode: Number(engineConfig.initialMode) || 2,
          user: parseUserSafe(),
          locale: engineConfig.locale || 'id',
        }

        const instance = FF('#root', options)
        instanceRef.current = instance

        instance.event.on('save', (data: any) => {
          useStore.getState().setResponse(data.response, 'internal')
          if (data.principal) {
            useStore.getState().setPrincipal(data.principal)
          }
          setSaveStatus('success')
          setTimeout(() => setSaveStatus('idle'), 2200)
        })

        instance.event.on('lookup-request', async (config: any, params: any) => {
          try {
            const handleJSON = (str: any) => (typeof str !== 'string' ? str : JSON.parse(str))
            const cfg = handleJSON(config)
            const pms = handleJSON(params)

            const proxyPath = `/lookup/api/v1/collections/${cfg.id}/filter`
            const searchParams = new URLSearchParams()
            if (Array.isArray(pms)) {
              for (const p of pms) {
                searchParams.append('keys', p.key)
                searchParams.append('values', p.value?.toString() ?? '')
              }
            }
            searchParams.append('version', cfg.version.toString())

            const { bearerToken } = useStore.getState()
            const res = await fetch(`/api/proxy${proxyPath}?${searchParams.toString()}`, {
              headers: bearerToken
                ? { Authorization: bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}` }
                : {},
            })
            const data = await res.json()
            return data.data
          } catch (err) {
            console.error('Lookup request error:', err)
            return []
          }
        })

        instance.event.on('external-data-fetch', async (hitType: any, payload: any) => {
          try {
            const { bearerToken } = useStore.getState()
            const res = await fetch(`/api/proxy/connector/api/hit/${hitType}`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                ...(bearerToken
                  ? { Authorization: bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}` }
                  : {}),
              },
              body: JSON.stringify({
                assignmentId,
                queryParameter: null,
                pathParameter: null,
                body: payload,
              }),
            })
            return res.ok ? await res.json() : { error: true, status: res.status }
          } catch (err) {
            console.error('External data fetch error:', err)
            return { error: true, message: String(err) }
          }
        })

        const dispose = instance.render()
        if (typeof dispose === 'function') {
          disposeRef.current = dispose
        }
        setError(null)
      } catch (err: any) {
        setError(err.message || 'Render error')
      } finally {
        if (mounted) setIsRendering(false)
      }
    }, 60)

    return () => {
      mounted = false
      clearTimeout(timer)
      setIsRendering(false)
      if (disposeRef.current) {
        try { disposeRef.current() } catch {}
        disposeRef.current = null
      }
      if (instanceRef.current?.event?.off) {
        try {
          instanceRef.current.event.off('save')
          instanceRef.current.event.off('lookup-request')
          instanceRef.current.event.off('external-data-fetch')
        } catch {}
      }
    }
  }, [
    template,
    validation,
    preset,
    externalResponseVersion,
    ready,
    reloadKey,
    assignmentId,
    engineConfig,
  ])

  const builtInEngineVersion = useStore(s => s.builtInEngineVersion)
  const engineLabel = selectedEngineVersion
    ? selectedEngineVersion.startsWith('local-')
      ? 'local'
      : `v${selectedEngineVersion}`
    : builtInEngineVersion
      ? `v${builtInEngineVersion} (default)`
      : 'default'

  return (
    <section aria-label="Live Form Preview" className="w-full h-full flex flex-col bg-canvas overflow-hidden">
      {/* Unified 44px Preview Toolbar */}
      <div className="min-h-[44px] lg:h-[44px] px-3 py-1.5 lg:py-0 border-b border-border bg-surface flex items-center justify-between gap-2 flex-wrap shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          {!isEditorOpen && onOpenEditor && (
            <button
              type="button"
              onClick={onOpenEditor}
              className="hidden lg:inline-flex items-center gap-1.5 min-h-[30px] px-2.5 py-1 rounded border border-border-control bg-inset hover:border-primary text-xs font-medium text-foreground"
            >
              <PanelLeftOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Show Editor
            </button>
          )}
          <span className="text-xs font-semibold text-foreground">Preview</span>
          <span className="text-xs font-mono text-muted-foreground">
            {engineLabel} · {loading ? 'loading' : isRendering ? 'rendering' : 'ready'}
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <div role="group" aria-label="Preview viewport width" className="flex bg-canvas p-0.5 rounded border border-border">
            <button
              type="button"
              aria-pressed={previewMode === 'mobile'}
              onClick={() => setPreviewMode('mobile')}
              className={cn(
                'min-h-[26px] px-2 sm:px-2.5 py-0.5 text-xs font-medium rounded-sm transition-colors',
                previewMode === 'mobile'
                  ? 'bg-inset text-primary border border-primary/50 font-semibold'
                  : 'text-muted-foreground hover:text-foreground border border-transparent'
              )}
            >
              Mobile
            </button>
            <button
              type="button"
              aria-pressed={previewMode === 'desktop'}
              onClick={() => setPreviewMode('desktop')}
              className={cn(
                'min-h-[26px] px-2 sm:px-2.5 py-0.5 text-xs font-medium rounded-sm transition-colors',
                previewMode === 'desktop'
                  ? 'bg-inset text-primary border border-primary/50 font-semibold'
                  : 'text-muted-foreground hover:text-foreground border border-transparent'
              )}
            >
              Desktop
            </button>
          </div>

          {/* Persistent Zoom Controls */}
          <div role="group" aria-label="Preview zoom" className="flex items-center bg-canvas p-0.5 rounded border border-border">
            <button
              type="button"
              onClick={() => updateZoom(z => z - 0.1)}
              disabled={zoom <= 0.3}
              aria-label="Zoom out preview"
              title="Zoom Out (Ctrl -)"
              className="min-w-[26px] min-h-[26px] flex items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-inset disabled:opacity-40"
            >
              <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => updateZoom(1)}
              aria-label="Reset zoom to 100%"
              title="Reset Zoom to 100%"
              className="min-h-[26px] px-1.5 text-[11px] font-mono font-medium text-foreground hover:bg-inset rounded"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => updateZoom(z => z + 0.1)}
              disabled={zoom >= 2.0}
              aria-label="Zoom in preview"
              title="Zoom In (Ctrl +)"
              className="min-w-[26px] min-h-[26px] flex items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-inset disabled:opacity-40"
            >
              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleTriggerSave}
            disabled={!ready || loading}
            className={cn(
              'min-h-[30px] px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1.5 transition-colors border disabled:bg-inset disabled:text-muted-foreground disabled:border-border',
              saveStatus === 'success'
                ? 'bg-success-bg text-success border-success/50 font-semibold'
                : 'bg-inset border-border-control hover:border-primary text-foreground'
            )}
          >
            {saveStatus === 'success' ? (
              <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
            ) : (
              <Save className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{saveStatus === 'success' ? 'Saved' : 'Save Form'}</span>
            <span className="sm:hidden">{saveStatus === 'success' ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowConfig(true)}
            aria-label="Open engine runtime configuration"
            className="min-h-[30px] px-2 sm:px-2.5 py-1 flex items-center gap-1.5 rounded border border-border-control bg-inset hover:border-primary text-xs font-medium text-foreground"
            title="Engine Config"
          >
            <Settings2 className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
            <span className="hidden sm:inline">Config</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadZip}
            aria-label="Download form assets ZIP"
            title="Download ZIP"
            className="min-w-[30px] min-h-[30px] px-1.5 sm:px-2 flex items-center justify-center rounded border border-border-control bg-inset hover:border-primary text-foreground"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleReload}
            aria-label="Reload form preview"
            title="Reload Preview"
            className="min-w-[30px] min-h-[30px] px-1.5 sm:px-2 flex items-center justify-center rounded border border-border-control bg-inset hover:border-primary text-foreground"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', isRendering && 'animate-spin')} aria-hidden="true" />
          </button>
        </div>
      </div>

      {showConfig && (
        <EngineConfigDialog
          isOpen={showConfig}
          onClose={() => setShowConfig(false)}
          config={{
            mode: engineConfig.mode,
            assignmentId,
            locale: engineConfig.locale,
            formMode: engineConfig.formMode,
            initialMode: engineConfig.initialMode,
            remarkJson: engineConfig.remarkJson,
            principalsJson: engineConfig.principalsJson,
            userJson: engineConfig.userJson,
          }}
          onSave={newConfig => {
            setEngineConfig({
              mode: newConfig.mode,
              locale: newConfig.locale,
              formMode: newConfig.formMode,
              initialMode: newConfig.initialMode,
              remarkJson: newConfig.remarkJson,
              principalsJson: newConfig.principalsJson,
              userJson: newConfig.userJson,
            })
            setAssignmentId(newConfig.assignmentId)

            try {
              const parsedArray = JSON.parse(newConfig.principalsJson)
              const currentPrincipalInput = useStore.getState().principalInput
              useStore.getState().setPrincipalInput({
                ...(currentPrincipalInput || {
                  createdAt: new Date().toISOString(),
                  createdBy: 'tester',
                  templateDataKey: template?.dataKey || '',
                  templateVersion: template?.version || '1.0.0',
                }),
                principals: parsedArray,
                updatedAt: new Date().toISOString(),
                updatedBy: 'tester',
              })
            } catch (e) {
              console.error('Failed to sync principals to store from config dialog', e)
            }

            handleReload()
          }}
        />
      )}

      {/* Preview Stage */}
      <div className="flex-1 min-h-0 overflow-hidden bg-canvas p-2 sm:p-4 relative flex flex-col items-center justify-center">
        {loading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-canvas/90 gap-2.5">
            <Loader2 className="w-7 h-7 animate-spin text-primary" aria-hidden="true" />
            <p className="text-xs font-medium text-muted-foreground">Loading Fasih Form Engine...</p>
          </div>
        )}

        {error && (
          <div role="alert" className="absolute inset-0 z-30 bg-canvas/95 flex flex-col items-center justify-center p-6 text-center">
            <AlertCircle className="w-8 h-8 text-danger mb-3" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-foreground mb-1">Preview Error</h3>
            <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">{error}</p>
            <button
              type="button"
              onClick={handleReload}
              className="mt-4 min-h-[38px] px-4 py-2 bg-primary text-primary-foreground rounded font-semibold text-xs hover:bg-primary-hover"
            >
              Reload Engine
            </button>
          </div>
        )}

        <div className="w-full flex-1 flex justify-center items-center min-h-0 h-full overflow-auto p-1 custom-scrollbar">
          <div
            className={cn(
              'bg-white border border-border-control rounded-md overflow-hidden flex flex-col relative shadow-sm transition-[width,max-width]',
              previewMode === 'mobile'
                ? 'w-[390px] h-[844px] max-h-full shrink-0'
                : 'w-full h-full'
            )}
            style={{
              zoom,
            }}
          >
            <iframe
              key={reloadKey}
              ref={iframeRef}
              src="about:blank"
              className="w-full h-full border-none bg-white block flex-1"
              title="Form Preview"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
