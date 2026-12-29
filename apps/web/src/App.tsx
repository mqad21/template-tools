import React, { useEffect, useState, useCallback, useRef } from 'react'
import { Sidebar } from './components/Sidebar'
import { PropertyEditor } from './components/PropertyEditor'
import { FormPreview } from './components/FormPreview'
import { useStore } from './store/useStore'
import {
  RefreshCw, Settings, AlertCircle, CheckCircle2, Loader2,
  Database, FileJson, Cpu, GitCompare, MoreHorizontal, PanelLeftClose, PanelLeftOpen,
  Sun, Moon
} from 'lucide-react'
import { SettingsDialog } from './components/SettingsDialog'
import { TemplateSwitcher } from './components/TemplateSwitcher'
import { EngineManagerDialog } from './components/EngineManagerDialog'
import { CompareDialog } from './components/CompareDialog'
import { LoadAssignmentDialog } from './components/LoadAssignmentDialog'
import { TemplateVersionDialog } from './components/TemplateVersionDialog'
import { cn } from './lib/utils'
import { handleSSOCallback } from './lib/oauth'

function App() {
  const loadCurrentTemplate = useStore(s => s.loadCurrentTemplate)
  const template = useStore(s => s.template)
  const syncFromServer = useStore(s => s.syncFromServer)
  const bearerToken = useStore(s => s.bearerToken)
  const currentTemplateId = useStore(s => s.currentTemplateId)
  const isLoading = useStore(s => s.isLoading)
  const assignmentId = useStore(s => s.assignmentId)
  const addTemplate = useStore(s => s.addTemplate)
  const switchTemplate = useStore(s => s.switchTemplate)
  const theme = useStore(s => s.theme)
  const toggleTheme = useStore(s => s.toggleTheme)

  const [sidebarWidth, setSidebarWidth] = useState(272)
  const [editorWidth, setEditorWidth] = useState(460)
  const [isExplorerOpen, setIsExplorerOpen] = useState(true)
  const [isEditorOpen, setIsEditorOpen] = useState(true)
  const [isEditorExpanded, setIsEditorExpanded] = useState(false)
  const [mobilePane, setMobilePane] = useState<'explorer' | 'editor' | 'preview'>('preview')

  const isResizingSidebar = useRef(false)
  const isResizingEditor = useRef(false)

  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isEngineManagerOpen, setIsEngineManagerOpen] = useState(false)
  const [isCompareOpen, setIsCompareOpen] = useState(false)
  const [isLoadAssignmentOpen, setIsLoadAssignmentOpen] = useState(false)
  const [isTemplateVersionOpen, setIsTemplateVersionOpen] = useState(false)
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false)
  const moreMenuRef = useRef<HTMLDivElement>(null)

  const [syncStatus, setSyncStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [syncError, setSyncError] = useState('')
  const [emptyIdInput, setEmptyIdInput] = useState('')

  const isExtension =
    typeof window !== 'undefined' &&
    (window.location.protocol === 'chrome-extension:' || Boolean((window as any).chrome?.runtime?.id))

  useEffect(() => {
    if (!isExtension) {
      handleSSOCallback().then((loggedIn) => {
        if (!loggedIn) {
          useStore.getState().loadTokenFromDesktopEnv(false)
        }
      })
      useStore.getState().fetchLocalTemplates()
    }
    useStore.getState().loadBuiltInEngineVersion()
    useStore.getState().refreshStoredVersions()
    useStore.getState().fetchEngineVersions()
  }, [isExtension])

  // 1. Load initial template once on mount
  useEffect(() => {
    loadCurrentTemplate()

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'FFS_SYNC') {
        const { templateId, template: tpl, validation, token } = event.data
        const STORAGE_KEYS = {
          CURRENT_ID: 'fasih_current_template_id',
          ID_LIST: 'fasih_template_ids',
          TOKEN: 'fasih_bearer_token',
          TEMPLATE: (id: string) => `fasih_template_${id}`,
          VALIDATION: (id: string) => `fasih_validation_${id}`,
        }

        localStorage.setItem(STORAGE_KEYS.CURRENT_ID, templateId)
        localStorage.setItem(STORAGE_KEYS.TEMPLATE(templateId), JSON.stringify(tpl))
        localStorage.setItem(STORAGE_KEYS.VALIDATION(templateId), JSON.stringify(validation))

        if (token) {
          localStorage.setItem(STORAGE_KEYS.TOKEN, token)
          useStore.getState().setGlobalSettings(token)
        }

        const idList = JSON.parse(localStorage.getItem(STORAGE_KEYS.ID_LIST) || '[]')
        if (!idList.includes(templateId)) {
          idList.push(templateId)
          localStorage.setItem(STORAGE_KEYS.ID_LIST, JSON.stringify(idList))
        }

        window.location.reload()
      }
    }

    window.addEventListener('message', handleMessage)
    return () => {
      window.removeEventListener('message', handleMessage)
    }
  }, [loadCurrentTemplate])

  // 2. High-performance RAF-throttled pane resize listeners (decoupled from template load)
  const sidebarWidthRef = useRef(sidebarWidth)
  sidebarWidthRef.current = sidebarWidth
  const isExplorerOpenRef = useRef(isExplorerOpen)
  isExplorerOpenRef.current = isExplorerOpen
  const resizeRafRef = useRef<number | null>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizingSidebar.current && !isResizingEditor.current) return

      if (resizeRafRef.current) return
      resizeRafRef.current = requestAnimationFrame(() => {
        resizeRafRef.current = null
        if (isResizingSidebar.current) {
          setSidebarWidth(Math.max(210, Math.min(420, e.clientX)))
        }
        if (isResizingEditor.current) {
          const offsetLeft = isExplorerOpenRef.current ? sidebarWidthRef.current : 0
          const maxW = Math.max(360, window.innerWidth - offsetLeft - 360)
          setEditorWidth(Math.max(320, Math.min(maxW, e.clientX - offsetLeft)))
        }
      })
    }

    const handleMouseUp = () => {
      if (isResizingSidebar.current || isResizingEditor.current) {
        isResizingSidebar.current = false
        isResizingEditor.current = false
        document.body.style.cursor = 'default'
        if (resizeRafRef.current) {
          cancelAnimationFrame(resizeRafRef.current)
          resizeRafRef.current = null
        }
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      if (resizeRafRef.current) {
        cancelAnimationFrame(resizeRafRef.current)
        resizeRafRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!isMoreMenuOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setIsMoreMenuOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMoreMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMoreMenuOpen])

  const handleSync = useCallback(async () => {
    let currentToken = bearerToken
    if (!currentToken) {
      currentToken = localStorage.getItem('fasih_bearer_token') || ''
      if (currentToken) {
        useStore.getState().setGlobalSettings(currentToken, (localStorage.getItem('fasih_token_source') as 'manual' | 'env') || 'manual')
      } else if (!isExtension) {
        const res = await useStore.getState().loadTokenFromDesktopEnv(true)
        if (res.ok) {
          currentToken = useStore.getState().bearerToken
        }
      }
    }

    if (!currentToken || !currentTemplateId) {
      setSyncStatus('error')
      setSyncError(
        !currentTemplateId
          ? 'Select or add a template ID first.'
          : isExtension
            ? 'Extension sync failed. Try reloading.'
            : 'Missing bearer token. Run `fasih-sso pegawai` or set it in Settings.'
      )
      if (!isExtension && !currentToken) {
        setIsSettingsOpen(true)
      }
      setTimeout(() => setSyncStatus('idle'), 3500)
      return
    }

    setSyncStatus('loading')
    setSyncError('')
    try {
      await syncFromServer()
      setSyncStatus('success')
      setTimeout(() => setSyncStatus('idle'), 2000)
    } catch (error: any) {
      if (!isExtension && String(error?.message || '').includes('401')) {
        const refreshed = await useStore.getState().loadTokenFromDesktopEnv(true)
        if (refreshed.ok && refreshed.updated) {
          try {
            await syncFromServer()
            setSyncStatus('success')
            setTimeout(() => setSyncStatus('idle'), 2000)
            return
          } catch (retryErr: any) {
            error = retryErr
          }
        }
      }
      setSyncStatus('error')
      setSyncError(error.message || 'Sync failed')
      setTimeout(() => setSyncStatus('idle'), 3500)
    }
  }, [bearerToken, currentTemplateId, isExtension, syncFromServer])

  const handleEmptyAddAndSync = async (e: React.FormEvent) => {
    e.preventDefault()
    const id = emptyIdInput.trim()
    if (!id) return
    addTemplate(id)
    await switchTemplate(id)
    setEmptyIdInput('')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-canvas">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-6 h-6 text-primary animate-spin" aria-hidden="true" />
          <p className="text-xs font-medium text-muted-foreground">Loading Fasih Studio...</p>
        </div>
      </div>
    )
  }

  const hasTemplate = Boolean(template)
  const hasAssignment = Boolean(assignmentId && assignmentId !== 'preview')
  const shortAssignmentId = hasAssignment
    ? assignmentId.length > 8
      ? `${assignmentId.slice(0, 8)}...`
      : assignmentId
    : ''

  return (
    <div className="h-screen flex flex-col bg-canvas text-foreground overflow-hidden">
      <a href="#main-content" className="skip-link">
        Skip to workspace
      </a>

      {/* Single-Row Top Bar */}
      <header className="min-h-[48px] border-b border-border bg-surface px-3 flex items-center justify-between gap-2 shrink-0 z-[110]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-2 shrink-0">
            <img
              src="./favicon.svg"
              width={20}
              height={20}
              alt=""
              className="w-5 h-5 rounded-sm shrink-0"
            />
            <h1 className="text-sm font-semibold text-foreground whitespace-nowrap hidden sm:block">
              Fasih Studio
            </h1>
          </div>

          <TemplateSwitcher />

          {hasTemplate && (
            <button
              type="button"
              onClick={() => setIsExplorerOpen(v => !v)}
              aria-label={isExplorerOpen ? 'Hide explorer pane' : 'Show explorer pane'}
              title={isExplorerOpen ? 'Hide Explorer' : 'Show Explorer'}
              className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded border border-border-control bg-inset hover:border-primary text-muted-foreground hover:text-foreground shrink-0"
            >
              {isExplorerOpen ? <PanelLeftClose className="w-3.5 h-3.5" aria-hidden="true" /> : <PanelLeftOpen className="w-3.5 h-3.5" aria-hidden="true" />}
            </button>
          )}
        </div>

        <nav aria-label="Workspace actions" className="flex items-center gap-1.5 shrink-0">
          {syncStatus !== 'idle' && (
            <span
              role="status"
              className={cn(
                'hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border text-xs font-medium max-w-[200px] truncate',
                syncStatus === 'loading' && 'bg-inset border-border text-muted-foreground',
                syncStatus === 'success' && 'bg-success-bg border-success/40 text-success',
                syncStatus === 'error' && 'bg-danger-bg border-danger/40 text-danger'
              )}
              title={syncError || undefined}
            >
              {syncStatus === 'loading' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
              ) : syncStatus === 'success' ? (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">
                {syncStatus === 'loading' ? 'Syncing...' : syncStatus === 'success' ? 'Synced' : syncError}
              </span>
            </span>
          )}

          {!isExtension && (
            <>
              <button
                type="button"
                onClick={handleSync}
                disabled={syncStatus === 'loading' || !currentTemplateId}
                className="min-h-[40px] sm:min-h-[34px] flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold transition-colors whitespace-nowrap disabled:bg-inset disabled:text-muted-foreground disabled:border disabled:border-border"
              >
                <RefreshCw className={cn('w-3.5 h-3.5', syncStatus === 'loading' && 'animate-spin')} aria-hidden="true" />
                <span>{syncStatus === 'loading' ? 'Syncing...' : 'Sync'}</span>
              </button>

              {hasTemplate && (
                <button
                  type="button"
                  onClick={() => setIsLoadAssignmentOpen(true)}
                  className="hidden sm:inline-flex min-h-[34px] items-center gap-1.5 px-2.5 py-1.5 rounded border border-border-control bg-inset hover:border-primary text-foreground text-xs font-medium whitespace-nowrap"
                >
                  <Database className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>{hasAssignment ? `Data: ${shortAssignmentId}` : 'Assignment'}</span>
                </button>
              )}

              {/* Desktop Secondary Actions */}
              <div className="hidden lg:flex items-center gap-1.5">
                {currentTemplateId && (
                  <button
                    type="button"
                    onClick={() => setIsTemplateVersionOpen(true)}
                    className="min-h-[34px] flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-border-control bg-inset hover:border-primary text-foreground text-xs font-medium whitespace-nowrap"
                  >
                    <FileJson className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                    <span>Versions</span>
                  </button>
                )}

                {hasTemplate && (
                  <button
                    type="button"
                    onClick={() => setIsCompareOpen(true)}
                    className="min-h-[34px] flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-border-control bg-inset hover:border-primary text-foreground text-xs font-medium whitespace-nowrap"
                  >
                    <GitCompare className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                    <span>Compare</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsEngineManagerOpen(true)}
                  className="min-h-[34px] flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-border-control bg-inset hover:border-primary text-foreground text-xs font-medium whitespace-nowrap"
                >
                  <Cpu className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                  <span>Engine</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(true)}
                  className="min-h-[34px] flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-border-control bg-inset hover:border-primary text-foreground text-xs font-medium whitespace-nowrap"
                >
                  <Settings className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                  <span>Settings</span>
                </button>
              </div>

              {/* Compact More Menu (< 1024px) */}
              <div className="relative lg:hidden" ref={moreMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsMoreMenuOpen(v => !v)}
                  aria-expanded={isMoreMenuOpen}
                  aria-haspopup="menu"
                  aria-label="More tools and settings"
                  className="min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded border border-border-control bg-inset hover:border-primary text-foreground"
                >
                  <MoreHorizontal className="w-4 h-4" aria-hidden="true" />
                </button>

                {isMoreMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full mt-1.5 w-52 bg-surface border border-border rounded-md shadow-[0_16px_40px_rgba(0,0,0,0.45)] z-[130] p-1 space-y-0.5"
                  >
                    {hasTemplate && (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsMoreMenuOpen(false)
                          setIsLoadAssignmentOpen(true)
                        }}
                        className="w-full min-h-[42px] px-3 py-2 rounded text-left text-xs font-medium text-foreground hover:bg-inset flex items-center gap-2 sm:hidden"
                      >
                        <Database className="w-4 h-4 text-primary" aria-hidden="true" />
                        <span>{hasAssignment ? `Assignment (${shortAssignmentId})` : 'Load Assignment'}</span>
                      </button>
                    )}

                    {currentTemplateId && (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsMoreMenuOpen(false)
                          setIsTemplateVersionOpen(true)
                        }}
                        className="w-full min-h-[42px] px-3 py-2 rounded text-left text-xs font-medium text-foreground hover:bg-inset flex items-center gap-2"
                      >
                        <FileJson className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                        <span>Template Versions</span>
                      </button>
                    )}

                    {hasTemplate && (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsMoreMenuOpen(false)
                          setIsCompareOpen(true)
                        }}
                        className="w-full min-h-[42px] px-3 py-2 rounded text-left text-xs font-medium text-foreground hover:bg-inset flex items-center gap-2"
                      >
                        <GitCompare className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                        <span>Compare Templates</span>
                      </button>
                    )}

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setIsMoreMenuOpen(false)
                        setIsEngineManagerOpen(true)
                      }}
                      className="w-full min-h-[42px] px-3 py-2 rounded text-left text-xs font-medium text-foreground hover:bg-inset flex items-center gap-2"
                    >
                      <Cpu className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                      <span>Engine Versions</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setIsMoreMenuOpen(false)
                        setIsSettingsOpen(true)
                      }}
                      className="w-full min-h-[42px] px-3 py-2 rounded text-left text-xs font-medium text-foreground hover:bg-inset flex items-center gap-2"
                    >
                      <Settings className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                      <span>Settings</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            className="min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded border border-border-control bg-inset hover:border-primary text-foreground shrink-0 transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-warning" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            )}
          </button>
        </nav>
      </header>

      {/* Main Workspace */}
      {!hasTemplate ? (
        <main id="main-content" tabIndex={-1} className="flex-1 overflow-y-auto flex items-center justify-center p-4 sm:p-8 bg-canvas">
          <div className="w-full max-w-md bg-surface border border-border rounded-md p-6 space-y-5">
            {currentTemplateId ? (
              <>
                <div className="space-y-1.5">
                  <h2 className="text-lg font-semibold text-foreground">Template Not Synced Locally</h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    No cached JSON found for template{' '}
                    <code className="font-mono text-foreground bg-inset px-1.5 py-0.5 rounded border border-border">
                      {currentTemplateId}
                    </code>
                    . Synchronize from the BPS server to load it.
                  </p>
                </div>

                {syncStatus === 'error' && syncError && (
                  <div role="alert" className="p-3 bg-danger-bg border border-danger/40 text-danger rounded text-xs">
                    {syncError}
                  </div>
                )}

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleSync}
                    disabled={syncStatus === 'loading'}
                    className="w-full min-h-[44px] px-4 py-2.5 bg-primary hover:bg-primary-hover text-primary-foreground rounded font-semibold text-sm flex items-center justify-center gap-2 disabled:bg-inset disabled:text-muted-foreground disabled:border disabled:border-border"
                  >
                    <RefreshCw className={cn('w-4 h-4', syncStatus === 'loading' && 'animate-spin')} aria-hidden="true" />
                    <span>{syncStatus === 'loading' ? 'Syncing Template...' : 'Sync From BPS Server'}</span>
                  </button>

                  {!isExtension && (
                    <button
                      type="button"
                      onClick={() => setIsSettingsOpen(true)}
                      className="w-full min-h-[40px] px-4 py-2 bg-inset border border-border hover:border-border-control text-foreground rounded text-xs font-medium"
                    >
                      Configure Bearer Token & Proxy
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="space-y-1.5">
                  <h2 className="text-lg font-semibold text-foreground">Open a Form Template</h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Enter a BPS FASIH template UUID below to sync from the server, or open one from the browser extension. Desktop tokens from <code className="font-mono text-foreground">SSO_PEGAWAI_TOKEN</code> load automatically.
                  </p>
                </div>

                <form onSubmit={handleEmptyAddAndSync} className="space-y-3">
                  <div className="space-y-1.5">
                    <label htmlFor="empty-template-id" className="block text-xs font-semibold text-foreground">
                      Template UUID
                    </label>
                    <input
                      id="empty-template-id"
                      type="text"
                      placeholder="e.g. 64c0f8..."
                      value={emptyIdInput}
                      onChange={e => setEmptyIdInput(e.target.value)}
                      className="w-full px-3 py-2.5 bg-canvas border border-border-control rounded text-xs font-mono text-foreground placeholder:text-muted-foreground/70"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      type="submit"
                      disabled={!emptyIdInput.trim()}
                      className="flex-1 min-h-[44px] px-4 py-2 bg-primary hover:bg-primary-hover text-primary-foreground rounded text-xs font-semibold disabled:bg-inset disabled:text-muted-foreground disabled:border disabled:border-border"
                    >
                      Open Template
                    </button>
                    {!isExtension && (
                      <button
                        type="button"
                        onClick={() => setIsSettingsOpen(true)}
                        className="min-h-[44px] px-4 py-2 bg-inset border border-border hover:border-border-control text-foreground rounded text-xs font-medium"
                      >
                        Settings
                      </button>
                    )}
                  </div>
                </form>
              </>
            )}
          </div>
        </main>
      ) : (
        <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Mobile / Tablet Pane Switcher (< 1024px) */}
          <div
            role="tablist"
            aria-label="Workspace panes"
            className="flex lg:hidden border-b border-border bg-surface shrink-0"
          >
            {[
              { id: 'explorer', label: 'Explorer' },
              { id: 'editor', label: 'Editor' },
              { id: 'preview', label: 'Preview' },
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={mobilePane === tab.id}
                onClick={() => setMobilePane(tab.id as any)}
                className={cn(
                  'flex-1 min-h-[44px] text-xs font-semibold border-b-2 transition-colors',
                  mobilePane === tab.id
                    ? 'border-primary text-primary bg-inset/40'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Unified Single-Instance 3-Pane Split */}
          <div
            className="flex-1 flex min-h-0 overflow-hidden"
            style={
              {
                '--sidebar-w': `${sidebarWidth}px`,
                '--editor-w': `${editorWidth}px`,
              } as React.CSSProperties
            }
          >
            {/* Pane 1: Component Explorer */}
            <div
              className={cn(
                'min-h-0 shrink-0 w-full lg:w-[var(--sidebar-w)]',
                mobilePane === 'explorer' ? 'flex' : 'hidden',
                isExplorerOpen ? 'lg:flex' : 'lg:hidden'
              )}
            >
              <Sidebar
                onSelectComponent={() => {
                  setIsEditorOpen(true)
                  setMobilePane('editor')
                }}
              />
            </div>

            {isExplorerOpen && (
              <div
                role="separator"
                tabIndex={0}
                aria-orientation="vertical"
                aria-label="Resize explorer panel"
                aria-valuenow={sidebarWidth}
                aria-valuemin={210}
                aria-valuemax={420}
                className="hidden lg:block w-1 bg-border hover:bg-primary focus-visible:bg-primary cursor-col-resize shrink-0 transition-colors"
                onMouseDown={() => {
                  isResizingSidebar.current = true
                  document.body.style.cursor = 'col-resize'
                }}
                onKeyDown={e => {
                  if (e.key === 'ArrowLeft') {
                    e.preventDefault()
                    setSidebarWidth(w => Math.max(210, w - 24))
                  } else if (e.key === 'ArrowRight') {
                    e.preventDefault()
                    setSidebarWidth(w => Math.min(420, w + 24))
                  }
                }}
              />
            )}

            {/* Pane 2: Non-Blocking Inspector & JSON Workbench */}
            <div
              className={cn(
                'min-h-0 shrink-0 w-full',
                isEditorExpanded ? 'lg:flex-1' : 'lg:w-[var(--editor-w)]',
                mobilePane === 'editor' ? 'flex' : 'hidden',
                isEditorOpen ? 'lg:flex' : 'lg:hidden'
              )}
            >
              <PropertyEditor
                isExpanded={isEditorExpanded}
                onToggleExpand={() => setIsEditorExpanded(v => !v)}
                onClose={() => {
                  setIsEditorExpanded(false)
                  setIsEditorOpen(false)
                }}
              />
            </div>

            {isEditorOpen && !isEditorExpanded && (
              <div
                role="separator"
                tabIndex={0}
                aria-orientation="vertical"
                aria-label="Resize editor panel"
                aria-valuenow={editorWidth}
                aria-valuemin={320}
                aria-valuemax={760}
                className="hidden lg:block w-1 bg-border hover:bg-primary focus-visible:bg-primary cursor-col-resize shrink-0 transition-colors"
                onMouseDown={() => {
                  isResizingEditor.current = true
                  document.body.style.cursor = 'col-resize'
                }}
                onKeyDown={e => {
                  if (e.key === 'ArrowLeft') {
                    e.preventDefault()
                    setEditorWidth(w => Math.max(320, w - 24))
                  } else if (e.key === 'ArrowRight') {
                    e.preventDefault()
                    setEditorWidth(w => Math.min(760, w + 24))
                  }
                }}
              />
            )}

            {/* Pane 3: Live Preview */}
            <div
              className={cn(
                'min-h-0 min-w-0 flex-1',
                mobilePane === 'preview' ? 'flex w-full' : 'hidden',
                !isEditorExpanded ? 'lg:flex' : 'lg:hidden'
              )}
            >
              <FormPreview
                isEditorOpen={isEditorOpen}
                onOpenEditor={() => setIsEditorOpen(true)}
              />
            </div>
          </div>
        </main>
      )}

      {isSettingsOpen && <SettingsDialog isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />}
      {isEngineManagerOpen && <EngineManagerDialog isOpen={isEngineManagerOpen} onClose={() => setIsEngineManagerOpen(false)} />}
      {isCompareOpen && <CompareDialog isOpen={isCompareOpen} onClose={() => setIsCompareOpen(false)} />}
      {isLoadAssignmentOpen && <LoadAssignmentDialog isOpen={isLoadAssignmentOpen} onClose={() => setIsLoadAssignmentOpen(false)} />}
      {isTemplateVersionOpen && <TemplateVersionDialog isOpen={isTemplateVersionOpen} onClose={() => setIsTemplateVersionOpen(false)} />}
    </div>
  )
}

export default App
