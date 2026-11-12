import React, { useEffect, useState, useCallback, useRef } from 'react'
import {
  RefreshCw, Trash2, CheckCircle2, PackageOpen, Loader2,
  AlertCircle, Check, HardDrive, CloudDownload, ChevronDown, FolderOpen
} from 'lucide-react'
import { useStore } from '../store/useStore'
import type { FormEngineVersion } from '../store/useStore'
import { cn } from '../lib/utils'
import { saveEngine } from '../lib/engineStorage'
import { Modal } from './Modal'

interface EngineManagerDialogProps {
  isOpen: boolean
  onClose: () => void
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

interface LocalVersionInfo {
  folderName: string
  label: string
  date: string
}

function formatLocalVersion(v: string): LocalVersionInfo {
  const parts = v.split('-')
  if (parts.length >= 6) {
    const folderName = parts[1]
    const date = `${parts[2]}/${parts[3]}/${parts[4]}`
    const time = parts[5]
    return {
      folderName,
      label: folderName,
      date: `Imported ${date} ${time}`,
    }
  }
  return {
    folderName: 'local',
    label: v.replace(/^local-/, ''),
    date: 'Imported from local folder',
  }
}

export const EngineManagerDialog: React.FC<EngineManagerDialogProps> = ({ isOpen, onClose }) => {
  const engineVersions = useStore(s => s.engineVersions)
  const selectedEngineVersion = useStore(s => s.selectedEngineVersion)
  const storedEngineVersions = useStore(s => s.storedEngineVersions)
  const isFetchingVersions = useStore(s => s.isFetchingVersions)
  const isDownloadingVersion = useStore(s => s.isDownloadingVersion)
  const downloadProgress = useStore(s => s.downloadProgress)
  const fetchEngineVersions = useStore(s => s.fetchEngineVersions)
  const setSelectedEngineVersion = useStore(s => s.setSelectedEngineVersion)
  const downloadEngineVersion = useStore(s => s.downloadEngineVersion)
  const deleteLocalEngineVersion = useStore(s => s.deleteLocalEngineVersion)
  const refreshStoredVersions = useStore(s => s.refreshStoredVersions)

  const [tab, setTab] = useState<'server' | 'local'>('server')
  const [downloadError, setDownloadError] = useState<string | null>(null)
  const [localError, setLocalError] = useState<string | null>(null)
  const [isProcessingLocal, setIsProcessingLocal] = useState(false)
  const [justDownloaded, setJustDownloaded] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      refreshStoredVersions()
      fetchEngineVersions()
      setDownloadError(null)
      setLocalError(null)
    }
  }, [isOpen, refreshStoredVersions, fetchEngineVersions])

  const handleDownload = useCallback(async (v: FormEngineVersion) => {
    setDownloadError(null)
    try {
      await downloadEngineVersion(v)
      setJustDownloaded(v.version)
      setTimeout(() => setJustDownloaded(null), 2500)
    } catch (e: any) {
      setDownloadError(`Failed to download v${v.version}: ${e.message}`)
    }
  }, [downloadEngineVersion])

  const handleDelete = useCallback(async (version: string) => {
    await deleteLocalEngineVersion(version)
  }, [deleteLocalEngineVersion])

  const handleSelect = useCallback((version: string | null) => {
    setSelectedEngineVersion(version)
    onClose()
  }, [setSelectedEngineVersion, onClose])

  const handleFolderUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    setIsProcessingLocal(true)
    setLocalError(null)

    try {
      const jsFile =
        files.find(f => f.name === 'fasih-form.iife.js') ||
        files.find(f => f.name === 'fasih-form.js') ||
        files.find(f => f.name === 'fasih-form.umd.js') ||
        files.find(f => f.name.endsWith('.js') && !f.name.endsWith('.d.ts') && !f.name.endsWith('.spec.js') && !f.name.endsWith('.test.js'))

      const cssFile =
        files.find(f => f.name === 'fasih-form.css') ||
        files.find(f => f.name === 'style.css') ||
        files.find(f => f.name.endsWith('.css'))

      if (!jsFile) {
        throw new Error('JavaScript file (fasih-form.iife.js or fasih-form.js) not found in the selected folder.')
      }
      if (!cssFile) {
        throw new Error('CSS file (fasih-form.css or style.css) not found in the selected folder.')
      }

      const jsContent = await jsFile.text()
      const cssContent = await cssFile.text()
      if (!jsContent.trim()) {
        throw new Error('Selected JavaScript file is empty.')
      }

      const relativePath = jsFile.webkitRelativePath || ''
      const folderName = relativePath.split('/')[0] || 'local'
      const now = new Date()
      const dateStr = now.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-')
      const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).replace(/\./g, ':')
      const version = `local-${folderName}-${dateStr}-${timeStr}`

      await saveEngine(version, jsContent, cssContent)
      await refreshStoredVersions()
      setSelectedEngineVersion(version)
      e.target.value = ''
      onClose()
    } catch (err: any) {
      console.error('[LocalEngine] Error loading folder:', err)
      setLocalError(err.message || 'Failed to read build folder.')
    } finally {
      setIsProcessingLocal(false)
    }
  }

  const builtInEngineVersion = useStore(s => s.builtInEngineVersion)
  const syncDefaultEngineFromServer = useStore(s => s.syncDefaultEngineFromServer)
  const [isSyncingDefault, setIsSyncingDefault] = useState(false)

  const visibleVersions = showAll ? engineVersions : engineVersions.slice(0, 10)
  const localStoredVersions = storedEngineVersions.filter(v => v.startsWith('local-'))

  const activeLabel = selectedEngineVersion
    ? selectedEngineVersion.startsWith('local-')
      ? `${formatLocalVersion(selectedEngineVersion).label} (local)`
      : `v${selectedEngineVersion} (cached)`
    : builtInEngineVersion
      ? `Default: v${builtInEngineVersion} (server latest)`
      : 'Default: /engine/fasih-form.js'

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Engine Version Manager"
      subtitle="Fasih Form Engine (formEngineId: 2)"
      size="md"
      footer={
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <HardDrive className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {tab === 'server'
                ? `${storedEngineVersions.filter(v => !v.startsWith('local-')).length} cached from server`
                : `${localStoredVersions.length} local builds stored`}
            </span>
          </div>
          {tab === 'server' && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  setIsSyncingDefault(true)
                  try {
                    await syncDefaultEngineFromServer()
                  } finally {
                    setIsSyncingDefault(false)
                  }
                }}
                disabled={isSyncingDefault || isFetchingVersions}
                title="Download latest server release to default public engine"
                className="min-h-[36px] px-3 py-1.5 rounded border border-border-control bg-inset hover:bg-surface text-foreground text-xs font-medium flex items-center gap-1.5 disabled:opacity-50"
              >
                <CloudDownload className={cn('w-3.5 h-3.5', isSyncingDefault && 'animate-spin')} aria-hidden="true" />
                <span>{isSyncingDefault ? 'Syncing...' : 'Sync Default Engine'}</span>
              </button>

              <button
                type="button"
                onClick={() => fetchEngineVersions(true)}
                disabled={isFetchingVersions}
                className="min-h-[36px] px-3 py-1.5 rounded border border-border-control bg-inset hover:bg-surface text-foreground text-xs font-medium flex items-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className={cn('w-3.5 h-3.5', isFetchingVersions && 'animate-spin')} aria-hidden="true" />
                {isFetchingVersions ? 'Refreshing...' : 'Refresh List'}
              </button>
            </div>
          )}
        </div>
      }
    >
      <div className="px-4 py-2.5 border-b border-border bg-inset/50 flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0 text-xs">
          <span className="text-muted-foreground mr-1.5">Active:</span>
          <span className="font-mono font-semibold text-foreground">{activeLabel}</span>
        </div>
        {selectedEngineVersion && (
          <button
            type="button"
            onClick={() => handleSelect(null)}
            className="text-xs font-medium text-primary hover:underline shrink-0"
          >
            Use default {builtInEngineVersion ? `(v${builtInEngineVersion})` : ''}
          </button>
        )}
      </div>

      <div role="tablist" aria-label="Engine source" className="flex border-b border-border px-4 shrink-0 bg-surface">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'server'}
          onClick={() => setTab('server')}
          className={cn(
            'flex-1 min-h-[42px] py-2 text-xs font-semibold border-b-2 transition-colors',
            tab === 'server'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          Server Releases
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'local'}
          onClick={() => setTab('local')}
          className={cn(
            'flex-1 min-h-[42px] py-2 text-xs font-semibold border-b-2 transition-colors',
            tab === 'local'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          Local Folder Build
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
        {tab === 'server' ? (
          <>
            {downloadError && (
              <div role="alert" className="p-3 bg-danger-bg border border-danger/40 rounded flex items-start gap-2 text-xs text-danger">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{downloadError}</span>
              </div>
            )}

            {isFetchingVersions && engineVersions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 gap-2.5 text-muted-foreground">
                <Loader2 className="w-6 h-6 animate-spin text-primary" aria-hidden="true" />
                <p className="text-xs">Loading releases from BPS server...</p>
              </div>
            ) : engineVersions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 gap-2 text-muted-foreground text-center">
                <PackageOpen className="w-8 h-8 opacity-50" aria-hidden="true" />
                <p className="text-sm font-medium text-foreground">No engine releases loaded</p>
                <p className="text-xs">Ensure your bearer token is configured in Settings, then click Refresh List.</p>
              </div>
            ) : (
              <div className="divide-y divide-border border border-border rounded">
                {visibleVersions.map(v => {
                  const isStored = storedEngineVersions.includes(v.version)
                  const isSelected = selectedEngineVersion === v.version
                  const isBeingDownloaded = isDownloadingVersion === v.version
                  const wasJustDownloaded = justDownloaded === v.version

                  return (
                    <div
                      key={v.id}
                      className={cn(
                        'flex items-center justify-between gap-3 p-3 transition-colors',
                        isSelected ? 'bg-inset' : 'bg-canvas/40 hover:bg-inset/50'
                      )}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-sm font-semibold text-foreground">v{v.version}</span>
                          {isSelected && (
                            <span className="text-xs font-medium px-1.5 py-0.5 rounded-sm bg-primary text-primary-foreground">
                              Active
                            </span>
                          )}
                          {isStored && !isSelected && (
                            <span className="text-xs font-medium px-1.5 py-0.5 rounded-sm bg-success-bg text-success border border-success/30">
                              Cached
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{formatDate(v.createdAt)}</p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {isBeingDownloaded ? (
                          <div className="flex items-center gap-2 min-w-[96px]">
                            <div className="flex-1 h-1.5 bg-inset rounded-sm overflow-hidden border border-border">
                              <div className="h-full bg-primary transition-all" style={{ width: `${downloadProgress}%` }} />
                            </div>
                            <span className="text-xs font-mono text-primary tabular-nums">{downloadProgress}%</span>
                          </div>
                        ) : wasJustDownloaded ? (
                          <span className="text-xs font-medium text-success flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Saved
                          </span>
                        ) : isStored ? (
                          <>
                            {!isSelected && (
                              <button
                                type="button"
                                onClick={() => handleSelect(v.version)}
                                className="min-h-[36px] px-3 py-1.5 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary-hover rounded"
                              >
                                Use
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDelete(v.version)}
                              aria-label={`Delete cached engine v${v.version}`}
                              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-muted-foreground hover:text-danger hover:bg-danger-bg rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleDownload(v)}
                            disabled={Boolean(isDownloadingVersion)}
                            className="min-h-[36px] flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border border-border-control bg-inset text-foreground hover:border-primary disabled:opacity-50"
                          >
                            <CloudDownload className="w-3.5 h-3.5" aria-hidden="true" />
                            Download
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {!showAll && engineVersions.length > 10 && (
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="w-full min-h-[38px] py-2 text-xs font-medium text-muted-foreground hover:text-foreground flex items-center justify-center gap-1.5 border border-border rounded hover:bg-inset"
              >
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                Show {engineVersions.length - 10} older releases
              </button>
            )}
          </>
        ) : (
          <div className="space-y-4">
            <div>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                {...({ webkitdirectory: '', directory: '', multiple: true } as any)}
                onChange={handleFolderUpload}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessingLocal}
                className="w-full border border-dashed border-border-control rounded p-6 flex flex-col items-center justify-center gap-2 bg-canvas/40 hover:bg-inset/70 hover:border-primary transition-colors disabled:opacity-50"
              >
                {isProcessingLocal ? (
                  <Loader2 className="w-6 h-6 animate-spin text-primary" aria-hidden="true" />
                ) : (
                  <FolderOpen className="w-6 h-6 text-primary" aria-hidden="true" />
                )}
                <span className="text-sm font-semibold text-foreground">
                  {isProcessingLocal ? 'Importing build folder...' : 'Select Build Folder'}
                </span>
                <span className="text-xs text-muted-foreground text-center max-w-sm">
                  Folder containing <code className="font-mono text-foreground">fasih-form.js</code> (or <code className="font-mono text-foreground">.iife.js</code>) and <code className="font-mono text-foreground">fasih-form.css</code>
                </span>
              </button>
            </div>

            {localError && (
              <div role="alert" className="p-3 bg-danger-bg border border-danger/40 rounded flex items-start gap-2 text-xs text-danger">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{localError}</span>
              </div>
            )}

            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-muted-foreground">Stored Local Builds</h3>
              {localStoredVersions.length === 0 ? (
                <p className="py-6 text-center text-xs text-muted-foreground border border-border rounded">
                  No local builds imported yet.
                </p>
              ) : (
                <div className="divide-y divide-border border border-border rounded">
                  {localStoredVersions.map(version => {
                    const info = formatLocalVersion(version)
                    const isSelected = selectedEngineVersion === version
                    return (
                      <div
                        key={version}
                        className={cn(
                          'flex items-center justify-between gap-3 p-3',
                          isSelected ? 'bg-inset' : 'bg-canvas/40 hover:bg-inset/50'
                        )}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-foreground truncate">{info.label}</span>
                            {isSelected && (
                              <span className="text-xs font-medium px-1.5 py-0.5 rounded-sm bg-primary text-primary-foreground flex items-center gap-1">
                                <Check className="w-3 h-3" aria-hidden="true" />
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">{info.date}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {!isSelected && (
                            <button
                              type="button"
                              onClick={() => handleSelect(version)}
                              className="min-h-[36px] px-3 py-1.5 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary-hover rounded"
                            >
                              Use
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDelete(version)}
                            aria-label={`Delete local build ${info.label}`}
                            className="min-w-[36px] min-h-[36px] flex items-center justify-center text-muted-foreground hover:text-danger hover:bg-danger-bg rounded"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}
