import JSZip from 'jszip'
import { AlertCircle, Check, Database, Download, Eye, Loader2, RefreshCw, Save, Settings2, Sliders, ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createBlobUrls, getEngine } from '../lib/engineStorage'
import { cn } from '../lib/utils'
import { useStore } from '../store/useStore'
import { EngineConfigDialog } from './EngineConfigDialog'

const STATIC_JS_URL = "/engine/fasih-form.js";
const STATIC_CSS_URL = "/engine/fasih-form.css";

declare global {
  interface Window {
    FasihForm?: any;
    lib?: any;
    fasihFormInstance?: any;
  }
}

export const FormPreview = () => {
  // Granular selectors — prevents re-render from unrelated state (e.g., previewWidth)
  const template = useStore(s => s.template)
  const validation = useStore(s => s.validation)
  const preset = useStore(s => s.preset)
  const response = useStore(s => s.response)
  const principalInput = useStore(s => s.principalInput)
  const previewMode = useStore(s => s.previewMode)
  const selectedEngineVersion = useStore(s => s.selectedEngineVersion)
  const assignmentId = useStore(s => s.assignmentId)
  const setAssignmentId = useStore(s => s.setAssignmentId)
  const fetchAssignmentData = useStore(s => s.fetchAssignmentData)
  const assignmentMeta = useStore(s => s.assignmentMeta)

  const [loading, setLoading] = useState(true)
  const [isRendering, setIsRendering] = useState(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [iframeReady, setIframeReady] = useState(false)
  const instanceRef = useRef<any>(null)
  const isEngineSaveRef = useRef(false)
  const innerTimerRef = useRef<any>(null)
  const [reloadKey, setReloadKey] = useState(0)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success'>('idle')
  const [isRefetchingAssignment, setIsRefetchingAssignment] = useState(false)
  const [isRefetchMenuOpen, setIsRefetchMenuOpen] = useState(false)
  const refetchMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (refetchMenuRef.current && !refetchMenuRef.current.contains(event.target as Node)) {
        setIsRefetchMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleRefetchAssignment = async (withDetail = false) => {
    if (!assignmentId || assignmentId === 'preview') return
    setIsRefetchingAssignment(true)
    try {
      await fetchAssignmentData(assignmentId, { withDetail })
      setReloadKey(k => k + 1)
    } catch (e: any) {
      console.error('Refetch assignment failed:', e)
    } finally {
      setIsRefetchingAssignment(false)
    }
  }

  // Form Engine Config
  const [showConfig, setShowConfig] = useState(false)

  // --- active fields ---
  const [cfgMode, setCfgMode] = useState('CAPI')
  const [cfgFormMode, setCfgFormMode] = useState('1')
  const [cfgInitialMode, setCfgInitialMode] = useState('2')
  const [cfgLocale, setCfgLocale] = useState('id')

  // --- JSON fields ---
  const [remarkJson, setRemarkJson] = useState('{}')
  const [principalsJson, setPrincipalsJson] = useState('[]')
  const [userJson, setUserJson] = useState(JSON.stringify({ username: 'tester', role: 'Developer' }, null, 2))

  const parseRemarkSafe = () => {
    try {
      return JSON.parse(remarkJson)
    } catch (e) {
      return {}
    }
  }

  const parsePrincipalsSafe = () => {
    try {
      return JSON.parse(principalsJson)
    } catch (e) {
      return []
    }
  }

  const parseUserSafe = () => {
    try {
      return JSON.parse(userJson)
    } catch (e) {
      return { username: 'tester', role: 'Developer' }
    }
  }
  // Track active Blob URLs so we can revoke them on cleanup
  const blobUrlsRef = useRef<{ jsUrl: string; cssUrl: string } | null>(null)

  useEffect(() => {
    if (principalInput && principalInput.principals) {
      setPrincipalsJson(JSON.stringify(principalInput.principals, null, 2))
    } else {
      setPrincipalsJson('[]')
    }
  }, [principalInput])

  // Auto-update cfgMode & cfgInitialMode saat assignment di-load
  useEffect(() => {
    if (!assignmentMeta) return
    // initialMode: 1 jika listing, 2 jika bukan listing
    setCfgInitialMode(assignmentMeta.listing ? '1' : '2')
    // mode: ambil langsung dari meta (sudah di-parse dari '[CAPI]' -> 'CAPI')
    if (assignmentMeta.mode) {
      setCfgMode(assignmentMeta.mode)
    }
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

  const handleDownloadZip = async () => {
    try {
      const zip = new JSZip()
      if (template) {
        zip.file("template.json", JSON.stringify(template, null, 2))
      }
      if (preset) {
        zip.file("preset.json", JSON.stringify(preset, null, 2))
      }
      if (response) {
        zip.file("response.json", JSON.stringify(response, null, 2))
      }
      if (validation) {
        zip.file("validation.json", JSON.stringify(validation, null, 2))
      }
      
      const content = await zip.generateAsync({ type: "blob" })
      const url = URL.createObjectURL(content)
      const a = document.createElement('a')
      a.href = url
      a.download = `form-assets-${Date.now()}.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (e) {
      console.error("Failed to generate zip", e)
    }
  }

  // 1. Resource loading & Engine polling
  useEffect(() => {
    let mounted = true
    if (!iframeReady || !iframeRef.current) return;

    const iframeDoc = iframeRef.current.contentDocument;
    const iframeWin = iframeRef.current.contentWindow as any;
    if (!iframeDoc || !iframeWin) return;

    // Revoke old blob URLs if any
    if (blobUrlsRef.current) {
      URL.revokeObjectURL(blobUrlsRef.current.jsUrl)
      URL.revokeObjectURL(blobUrlsRef.current.cssUrl)
      blobUrlsRef.current = null
    }

    const loadResources = async () => {
      try {
        let jsUrl = STATIC_JS_URL
        let cssUrl = STATIC_CSS_URL

        // If a local version is selected, try to load it from IndexedDB
        if (selectedEngineVersion) {
          const engine = await getEngine(selectedEngineVersion)
          if (engine) {
            const urls = createBlobUrls(engine)
            blobUrlsRef.current = urls
            jsUrl = urls.jsUrl
            cssUrl = urls.cssUrl
            console.log(`[Engine] Loading v${selectedEngineVersion} from local cache (blob URL)`)
          } else {
            console.warn(`[Engine] v${selectedEngineVersion} not found in local cache, falling back to static.`)
          }
        }

        // Remove any previous engine scripts/styles before loading new ones
        iframeDoc.querySelectorAll('script[data-fasih-engine]').forEach(el => el.remove())
        iframeDoc.querySelectorAll('link[data-fasih-engine]').forEach(el => el.remove())
        // Remove old window globals so new script can register them
        delete iframeWin.FasihForm
        delete iframeWin.lib

        // Load Script
        await new Promise<void>((resolve, reject) => {
          const s = iframeDoc.createElement("script");
          s.src = jsUrl;
          s.async = true;
          s.setAttribute('data-fasih-engine', 'true')
          s.onload = () => resolve();
          s.onerror = () => reject(new Error(`Failed to load FasihForm script from: ${jsUrl}`));
          iframeDoc.head.appendChild(s);
        });

        // Load Style
        const l = iframeDoc.createElement("link");
        l.rel = "stylesheet";
        l.href = cssUrl;
        l.setAttribute('data-fasih-engine', 'true')
        iframeDoc.head.appendChild(l);

        // Poll for FasihForm or lib on window
        let attempts = 0;
        const checkLibrary = () => {
          if (!mounted) return;
          const engine = iframeWin.FasihForm || iframeWin.lib;

          if (typeof engine === "function" || (engine && (typeof engine.init === 'function' || typeof engine.render === 'function'))) {
            setLoading(false);
            setReady(true);
          } else if (attempts < 50) {
            attempts++;
            setTimeout(checkLibrary, 200);
          } else {
            setError("FasihForm library not found. Please ensure engine files are correctly placed in /public/engine/");
            setLoading(false);
          }
        };

        checkLibrary();
      } catch (err: any) {
        if (mounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    loadResources()
    return () => {
      mounted = false
    }
  }, [selectedEngineVersion, reloadKey, iframeReady])

  // 2. Sophisticated Render Logic (Double-buffering & Event Handlers)
  useEffect(() => {
    let mounted = true;
    if (!ready || !template || !iframeRef.current) return

    const iframeDoc = iframeRef.current.contentDocument;
    const iframeWin = iframeRef.current.contentWindow as any;
    if (!iframeDoc || !iframeWin) return;

    // Prevent re-render loop if update came from engine itself
    if (isEngineSaveRef.current) {
      isEngineSaveRef.current = false;
      return;
    }

    const engine = iframeWin.FasihForm || iframeWin.lib;

    // Debounce re-render to avoid flicker
    const timer = setTimeout(() => {
      if (!mounted) return;
      setIsRendering(true);

      // Inner timer to allow isRendering state to paint
      innerTimerRef.current = setTimeout(() => {
        if (!mounted) {
          setIsRendering(false);
          return;
        }

        try {
          // 1. Cleanup previous instance & clear container DOM & reset scroll position
          iframeDoc.body.scrollTop = 0;
          iframeDoc.documentElement.scrollTop = 0;
          while (iframeDoc.body.firstChild) {
            iframeDoc.body.removeChild(iframeDoc.body.firstChild);
          }

          if (instanceRef.current) {
            try {
              if (typeof instanceRef.current.destroy === 'function') {
                instanceRef.current.destroy();
              }
            } catch (e) {
              console.warn("Error destroying previous form instance:", e);
            }
            instanceRef.current = null;
          }

          // 2. Create unique off-screen root
          const uniqueId = `ff-inner-${Date.now()}`;
          const newRoot = iframeDoc.createElement('div');
          newRoot.id = uniqueId;
          newRoot.className = 'fasih-form-wrapper';

          // Initial hidden state for smooth swap
          newRoot.style.width = '100%';
          newRoot.style.height = '100svh';
          newRoot.style.minHeight = '100%';
          newRoot.style.opacity = '0';
          newRoot.style.transition = 'opacity 0.3s ease';

          iframeDoc.body.appendChild(newRoot);

          const deepClone = (obj: any) => {
            if (!obj) return null;
            try {
              if (typeof structuredClone === 'function') return structuredClone(obj);
            } catch (e) {
              console.warn("structuredClone failed, falling back to JSON:", e);
            }
            return JSON.parse(JSON.stringify(obj));
          };

          const options = {
            debug: true,
            mode: cfgMode || 'CAPI',
            assignmentId: assignmentId || 'preview',
            template: deepClone(template),
            validation: validation ? deepClone(validation) : { testFunctions: [] },
            preset: preset ? deepClone(preset) : { predata: [] },
            response: response ? deepClone(response) : { answers: [] },
            remark: parseRemarkSafe(),
            principals: parsePrincipalsSafe(),
            formMode: Number(cfgFormMode) || 1,
            initialMode: Number(cfgInitialMode) || 2,
            user: parseUserSafe(),
            locale: cfgLocale || 'id',
          };

          const FF = typeof engine === 'function' ? engine : (engine && engine.render ? engine : null);
          if (!FF) throw new Error("FasihForm constructor or render function not found");

          // Schedule rendering for the next frame so layout finishes reflow
          (iframeWin.requestAnimationFrame || requestAnimationFrame)(() => {
            if (!mounted) return;
            try {
              instanceRef.current = FF(`#${uniqueId}`, options);

              // Register Event Handlers
              instanceRef.current.event.on('save', async (data: any) => {
                isEngineSaveRef.current = true;
                try {
                  useStore.getState().setResponse(data.response);
                  if (data.principal) {
                    useStore.getState().setPrincipal(data.principal);
                  }
                  setSaveStatus('success');
                  setTimeout(() => setSaveStatus('idle'), 3000);
                } catch (e) {
                  console.error("Failed to persist save:", e);
                }
              });

              instanceRef.current.event.on('lookup-request', async (config: any, params: any) => {
                try {
                  const handleJSON = (str: any) => typeof str !== "string" ? str : JSON.parse(str);
                  const cfg = handleJSON(config);
                  const pms = handleJSON(params);

                  const proxyPath = `/lookup/api/v1/collections/${cfg.id}/filter`;
                  const searchParams = new URLSearchParams();

                  if (Array.isArray(pms)) {
                    for (const p of pms) {
                      searchParams.append("keys", p.key);
                      searchParams.append("values", p.value?.toString() ?? "");
                    }
                  }

                  searchParams.append("version", cfg.version.toString());

                  const { bearerToken } = useStore.getState();
                  const res = await fetch(`/api/proxy${proxyPath}?${searchParams.toString()}`, {
                    headers: bearerToken ? { 'Authorization': bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}` } : {}
                  });
                  const data = await res.json();

                  return data.data;
                } catch (e: any) {
                  console.error("Failed to get lookup data:", e);
                  throw e;
                }
              });

              instanceRef.current.event.on('external-data-fetch', async (type: string, payload: any) => {
                try {
                  const { bearerToken } = useStore.getState();
                  const res = await fetch(`/api/proxy/connector/api/hit/${type}`, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      ...(bearerToken ? { 'Authorization': bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}` } : {})
                    },
                    body: JSON.stringify({
                      assignmentId: assignmentId,
                      queryParameter: null,
                      pathParameter: null,
                      body: payload
                    }),
                  });
                  
                  if (!res.ok) {
                    try {
                      return await res.json();
                    } catch {
                      const text = await res.text();
                      return { error: true, status: res.status, message: text };
                    }
                  }
                  
                  return await res.json();
                } catch (e: any) {
                  console.error("Failed to fetch external data:", e);
                  return null;
                }
              });

              instanceRef.current.render();

              // Expose to window for the user's trigger logic
              iframeWin.fasihFormInstance = instanceRef.current;
              window.fasihFormInstance = instanceRef.current;

              // Fade in
              newRoot.style.opacity = '1';
              setError(null);
            } catch (err: any) {
              console.error("FF Render Error inside RAF:", err);
              setError(`Render Error: ${err.message}`);
            } finally {
              setIsRendering(false);
            }
          });
        } catch (err: any) {
          console.error("FF Render Prep Error:", err);
          setError(`Render Prep Error: ${err.message}`);
          setIsRendering(false);
        }
      }, 50);
    }, 150);

    return () => {
      mounted = false;
      clearTimeout(timer);
      if (innerTimerRef.current) clearTimeout(innerTimerRef.current);
    }
  }, [template, validation, preset, response, ready, reloadKey, previewMode, remarkJson, principalsJson, userJson, cfgMode, assignmentId, cfgFormMode, cfgInitialMode, cfgLocale])

  return (
    <div className="w-full flex flex-col bg-background border-l">
      {/* Header */}
      <div className="p-4 border-b bg-background flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold leading-none">Live Preview</h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1">
                <div className={cn("w-1.5 h-1.5 rounded-full", ready ? "bg-green-500" : "bg-red-500 animate-pulse")} />
                <span className="text-[8px] text-muted-foreground uppercase">Engine</span>
              </div>
              <div className="flex items-center gap-1">
                <div className={cn("w-1.5 h-1.5 rounded-full", isRendering ? "bg-amber-500 animate-pulse" : "bg-green-500")} />
                <span className="text-[8px] text-muted-foreground uppercase">{isRendering ? 'Rendering' : 'Ready'}</span>
              </div>
              {/* Engine version indicator */}
              {selectedEngineVersion ? (
                <span className="text-[8px] font-bold bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-mono">
                  v{selectedEngineVersion}
                </span>
              ) : (
                <span className="text-[8px] text-muted-foreground opacity-60 font-mono">built-in</span>
              )}

            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center bg-muted/50 p-1 rounded-xl border border-border/50">
            <button
              onClick={() => setPreviewMode('mobile')}
              className={cn(
                "px-4 py-1.5 text-[10px] font-bold rounded-lg transition-all",
                previewMode === 'mobile'
                  ? "bg-background shadow-sm text-primary ring-1 ring-border"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              MOBILE
            </button>
            <button
              onClick={() => setPreviewMode('desktop')}
              className={cn(
                "px-4 py-1.5 text-[10px] font-bold rounded-lg transition-all",
                previewMode === 'desktop'
                  ? "bg-background shadow-sm text-primary ring-1 ring-border"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              DESKTOP
            </button>
          </div>

          <div className="flex items-center gap-2 border-l pl-4 border-border/50">
            {isRendering && <Loader2 className="w-4 h-4 animate-spin text-primary" />}
            <button
              onClick={() => setShowConfig(v => !v)}
              className={cn(
                "p-2 rounded-xl transition-colors",
                showConfig
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground"
              )}
              title="Engine Config"
            >
              <Settings2 className="w-4 h-4" />
            </button>
            <button onClick={handleDownloadZip} className="p-2 hover:bg-muted rounded-xl text-muted-foreground transition-colors" title="Download Assets ZIP">
              <Download className="w-4 h-4" />
            </button>
            {assignmentId && assignmentId !== 'preview' && (
              <div className="relative" ref={refetchMenuRef}>
                <button 
                  onClick={() => setIsRefetchMenuOpen(v => !v)}
                  disabled={isRefetchingAssignment}
                  className={cn(
                    "p-2 rounded-xl transition-colors disabled:opacity-50 flex items-center gap-1",
                    isRefetchMenuOpen 
                      ? "bg-emerald-500 text-white" 
                      : "hover:bg-muted text-emerald-600 dark:text-emerald-400"
                  )}
                  title={`Refetch options (${assignmentId})`}
                >
                  <Database className={cn("w-4 h-4", isRefetchingAssignment && "animate-spin")} />
                  <ChevronDown className={cn("w-3 h-3 transition-transform", isRefetchMenuOpen && "rotate-180")} />
                </button>

                {isRefetchMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-card border rounded-xl shadow-2xl z-50 overflow-hidden animate-in zoom-in-95 slide-in-from-top-2 duration-200 p-1.5 space-y-1">
                    <div className="px-2.5 py-1.5 border-b bg-muted/30 -mx-1.5 -mt-1.5 mb-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Refetch Options</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsRefetchMenuOpen(false)
                        handleRefetchAssignment(false)
                      }}
                      disabled={isRefetchingAssignment}
                      className="w-full flex items-start gap-2.5 p-2 rounded-lg text-left hover:bg-muted transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors mt-0.5 shrink-0">
                        <Database className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">Refetch Data Only</p>
                        <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                          Perbarui preset & data jawaban saja (pertahankan mode/listing).
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsRefetchMenuOpen(false)
                        handleRefetchAssignment(true)
                      }}
                      disabled={isRefetchingAssignment}
                      className="w-full flex items-start gap-2.5 p-2 rounded-lg text-left hover:bg-muted transition-colors group cursor-pointer"
                    >
                      <div className="p-1.5 rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors mt-0.5 shrink-0">
                        <Sliders className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">Refetch with Assignment Detail</p>
                        <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                          Perbarui data & reset mode serta listing dari server.
                        </p>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            )}
            <button onClick={handleReload} className="p-2 hover:bg-muted rounded-xl text-muted-foreground transition-colors" title="Force Reload">
              <RefreshCw className={cn("w-4 h-4", isRendering && "animate-spin")} />
            </button>
          </div>
        </div>
      </div>

      <EngineConfigDialog
        isOpen={showConfig}
        onClose={() => setShowConfig(false)}
        config={{
          mode: cfgMode,
          assignmentId: assignmentId,
          locale: cfgLocale,
          formMode: cfgFormMode,
          initialMode: cfgInitialMode,
          remarkJson,
          principalsJson,
          userJson
        }}
        onSave={(newConfig) => {
          setCfgMode(newConfig.mode)
          setAssignmentId(newConfig.assignmentId)
          setCfgLocale(newConfig.locale)
          setCfgFormMode(newConfig.formMode)
          setCfgInitialMode(newConfig.initialMode)
          setRemarkJson(newConfig.remarkJson)
          setPrincipalsJson(newConfig.principalsJson)
          setUserJson(newConfig.userJson)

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
            console.error("Failed to sync principals to store from config dialog", e)
          }
        }}
      />

      {/* Content Area */}
      <div className="flex-1 overflow-auto bg-muted/10 p-6 relative flex flex-col items-center custom-scrollbar">
        {loading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background/50 backdrop-blur-sm">
            <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
            <p className="text-sm font-medium text-muted-foreground animate-pulse">Initializing Engine...</p>
          </div>
        )}

        {/* Floating Action Button - Save */}
        {ready && !loading && (
          <button
            onClick={() => {
              const instance = instanceRef.current || window.fasihFormInstance;
              if (instance) {
                // Try multiple ways to emit just in case the API is slightly different
                const ref = instance.ref || instance;
                if (typeof ref.emit === 'function') {
                  ref.emit('trigger-save');
                } else if (instance.event?.emit) {
                  instance.event.emit('trigger-save');
                }
                console.log('Triggered save on instance:', instance);
              } else {
                console.warn('Fasih Form instance not found for saving');
              }
            }}
            className={cn(
              "fixed bottom-10 right-[88px] w-12 h-12 rounded-full shadow-2xl transition-all active:scale-90 z-50 group",
              "grid place-items-center p-0",
              saveStatus === 'success'
                ? "bg-green-500 text-white shadow-green-500/40"
                : "bg-primary text-primary-foreground shadow-primary/20 hover:bg-primary/90"
            )}
            title="Trigger Save"
          >
            {saveStatus === 'success' ? (
              <Check className="w-6 h-6 animate-in zoom-in duration-300" />
            ) : (
              <Save className="w-6 h-6 group-hover:scale-110 transition-transform" />
            )}

            {/* Tooltip/Feedback */}
            <span className={cn(
              "absolute bottom-full mb-3 right-0 px-2 py-1 text-[10px] font-bold rounded shadow-xl border transition-all whitespace-nowrap pointer-events-none",
              saveStatus === 'success'
                ? "bg-green-500 text-white border-green-400 opacity-100 translate-y-0"
                : "bg-zinc-900 text-white border-zinc-800 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0"
            )}>
              {saveStatus === 'success' ? 'SAVED SUCCESSFULLY' : 'TRIGGER SAVE'}
            </span>

            {saveStatus === 'idle' && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-foreground/50 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-foreground"></span>
              </span>
            )}
          </button>
        )}

        {error && (
          <div className="absolute inset-0 z-30 bg-destructive/5 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-6">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-destructive mb-2">Preview Error</h3>
            <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">{error}</p>
            <button
              onClick={handleReload}
              className="mt-6 px-6 py-2 bg-destructive text-destructive-foreground rounded-xl font-bold text-xs hover:opacity-90 transition-all"
            >
              Try Again
            </button>
          </div>
        )}

        <div className="w-full flex-1 flex justify-center h-full pb-6">
          <div
            className={cn(
              "bg-white transition-all duration-300 relative isolate ring-1 ring-border shadow-sm w-full",
              previewMode === 'mobile'
                ? "max-w-[375px] rounded-2xl overflow-hidden"
                : "rounded-xl overflow-hidden"
            )}
            style={{ minHeight: 'calc(100vh - 200px)' }}
          >
            <iframe
              ref={iframeRef}
              onLoad={() => setIframeReady(true)}
              srcDoc="<!DOCTYPE html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width, initial-scale=1, maximum-scale=1'></head><body style='margin:0;padding:0;overflow-x:hidden;'></body></html>"
              className="w-full h-full min-h-[calc(100vh-200px)] border-none outline-none bg-transparent"
              title="Form Preview"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
