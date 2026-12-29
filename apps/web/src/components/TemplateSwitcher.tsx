import React, { useState, useRef, useEffect, useMemo } from 'react'
import { ChevronDown, Plus, Trash2, Check, FileText } from 'lucide-react'
import { useStore } from '../store/useStore'
import { cn } from '../lib/utils'

export const TemplateSwitcher: React.FC = () => {
  const currentTemplateId = useStore(s => s.currentTemplateId)
  const availableTemplateIds = useStore(s => s.availableTemplateIds)
  const templateMetaMap = useStore(s => s.templateMetaMap)
  const switchTemplate = useStore(s => s.switchTemplate)
  const addTemplate = useStore(s => s.addTemplate)
  const deleteTemplate = useStore(s => s.deleteTemplate)
  const template = useStore(s => s.template)

  const [isOpen, setIsOpen] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [newId, setNewId] = useState('')
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setIsAdding(false)
        setPendingDeleteId(null)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        setIsAdding(false)
        setPendingDeleteId(null)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = newId.trim()
    if (!trimmed) return
    addTemplate(trimmed)
    switchTemplate(trimmed)
    setNewId('')
    setIsAdding(false)
    setIsOpen(false)
  }

  const templateTitles = useMemo(() => {
    if (!isOpen) return {}
    const map: Record<string, string> = {}
    for (const id of availableTemplateIds) {
      if (id === currentTemplateId && template?.title) {
        map[id] = template.title
        continue
      }
      if (templateMetaMap[id]?.title) {
        map[id] = templateMetaMap[id].title
        continue
      }
      try {
        const raw = localStorage.getItem(`fasih_template_${id}`)
        if (raw) {
          const parsed = JSON.parse(raw)
          if (parsed?.title) {
            map[id] = parsed.title as string
            continue
          }
        }
      } catch {
        // Ignore malformed stored item
      }
      map[id] = id
    }
    return map
  }, [isOpen, availableTemplateIds, currentTemplateId, template?.title])

  const currentLabel = template?.title
    ? template.title
    : currentTemplateId
      ? `${currentTemplateId.slice(0, 8)}...`
      : 'Select template'

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={`Active template: ${currentLabel}. Open template switcher`}
        className={cn(
          'flex items-center gap-2 min-h-[40px] sm:min-h-[34px] px-2.5 py-1.5 rounded border bg-inset text-xs font-medium text-foreground transition-colors whitespace-nowrap',
          isOpen ? 'border-primary' : 'border-border-control hover:border-foreground/60'
        )}
      >
        <FileText className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
        <span className="max-w-[155px] sm:max-w-[210px] truncate">{currentLabel}</span>
        <ChevronDown
          className={cn('w-3.5 h-3.5 text-muted-foreground shrink-0 transition-transform', isOpen && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Local templates"
          className="fixed sm:absolute left-2 right-2 sm:left-0 sm:right-auto top-[54px] sm:top-full sm:mt-1.5 sm:w-80 bg-surface border border-border rounded-md shadow-[0_16px_40px_rgba(0,0,0,0.45)] z-[130] overflow-hidden"
        >
          <div className="px-3 py-2.5 border-b border-border flex items-center justify-between">
            <span className="text-xs font-semibold text-foreground">Local Templates</span>
            <span className="text-xs font-mono text-muted-foreground">{availableTemplateIds.length}</span>
          </div>

          <div className="max-h-72 overflow-y-auto custom-scrollbar divide-y divide-border/60">
            {availableTemplateIds.length === 0 ? (
              <div className="py-6 px-4 text-center text-xs text-muted-foreground">
                No local templates saved yet. Add a template ID below.
              </div>
            ) : (
              availableTemplateIds.map(id => {
                const isActive = currentTemplateId === id
                const isConfirming = pendingDeleteId === id
                const title = templateTitles[id] || id

                return (
                  <div key={id} className="p-2 hover:bg-inset/70 transition-colors">
                    {isConfirming ? (
                      <div className="flex items-center justify-between gap-2 px-1 py-1">
                        <span className="text-xs text-danger truncate">Remove local copy?</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(null)}
                            className="px-2.5 py-1.5 text-xs font-medium rounded border border-border-control bg-inset text-foreground hover:bg-surface"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteTemplate(id)
                              setPendingDeleteId(null)
                            }}
                            className="px-2.5 py-1.5 text-xs font-medium rounded bg-destructive text-destructive-foreground hover:opacity-90"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            switchTemplate(id)
                            setIsOpen(false)
                          }}
                          className={cn(
                            'flex-1 min-w-0 flex items-center gap-2.5 px-2 py-1.5 rounded text-left transition-colors min-h-[40px]',
                            isActive ? 'bg-inset text-primary' : 'text-foreground hover:bg-inset'
                          )}
                        >
                          <span className="w-4 h-4 flex items-center justify-center shrink-0">
                            {isActive && <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-xs font-medium truncate">{title}</span>
                            <span className="block text-xs font-mono text-muted-foreground truncate">
                              {id}
                            </span>
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(id)}
                          aria-label={`Delete local template ${title}`}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded text-muted-foreground hover:text-danger hover:bg-danger-bg transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>

          <div className="p-2.5 border-t border-border bg-canvas/40">
            {isAdding ? (
              <form onSubmit={handleAdd} className="space-y-2">
                <label htmlFor="add-template-id" className="block text-xs font-medium text-muted-foreground">
                  Template UUID
                </label>
                <input
                  id="add-template-id"
                  autoFocus
                  type="text"
                  placeholder="Paste template UUID..."
                  className="w-full px-2.5 py-2 bg-canvas border border-border-control rounded text-xs font-mono text-foreground placeholder:text-muted-foreground/70"
                  value={newId}
                  onChange={(e) => setNewId(e.target.value)}
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAdding(false)
                      setNewId('')
                    }}
                    className="flex-1 min-h-[36px] px-2.5 py-1.5 text-xs font-medium border border-border-control bg-inset text-foreground rounded hover:bg-surface"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!newId.trim()}
                    className="flex-1 min-h-[36px] px-2.5 py-1.5 text-xs font-semibold bg-primary text-primary-foreground rounded hover:bg-primary-hover disabled:bg-inset disabled:text-muted-foreground disabled:border disabled:border-border"
                  >
                    Add & Open
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setIsAdding(true)}
                className="w-full min-h-[38px] flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary border border-dashed border-border-control rounded hover:bg-inset transition-colors"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Add Template by ID
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
