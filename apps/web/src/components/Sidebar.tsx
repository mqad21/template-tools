import React, { useMemo, useState, useEffect, useRef } from 'react'
import { useStore, Component } from '../store/useStore'
import { Search, ChevronRight, ChevronDown, X } from 'lucide-react'
import { cn, stripHtml } from '../lib/utils'

const TYPE_TAGS: Record<number, string> = {
  1: 'SEC',
  2: 'NEST',
  3: 'HTML',
  4: 'VAR',
  5: 'CHILD',
  10: 'GRP',
  11: 'DATE',
  12: 'DTTM',
  13: 'TIME',
  14: 'MON',
  15: 'WK',
  16: 'CHK1',
  17: 'SW',
  18: 'RNG',
  19: 'URL',
  20: 'CUR',
  21: 'LTXT',
  22: 'LSEL',
  23: 'MSEL',
  24: 'MSK',
  25: 'TXT',
  26: 'RAD',
  27: 'SEL',
  28: 'NUM',
  29: 'CHK',
  30: 'AREA',
  31: 'MAIL',
  32: 'IMG',
  33: 'GPS',
  34: 'CSV',
  35: 'NOW',
  36: 'SIGN',
  37: 'UNIT',
  38: 'DEC',
  39: 'FILE',
  40: 'RATE',
}

interface SidebarProps {
  onSelectComponent?: () => void
}

const ComponentTreeItem = React.memo(({
  comp,
  depth = 0,
  onSelectComponent,
}: {
  comp: Component
  depth?: number
  onSelectComponent?: () => void
}) => {
  const isSelected = useStore(state => state.selectedDataKey === comp.dataKey)
  const containsSelected = useStore(state => state.selectedPath.has(comp.dataKey))
  const rowRef = useRef<HTMLDivElement>(null)

  const hasChildren = useMemo(
    () => Array.isArray(comp.components) && comp.components.length > 0,
    [comp.components]
  )

  const cleanLabel = useMemo(() => stripHtml(comp.label || 'Untitled component'), [comp.label])
  const isSection = comp.type === 1 || comp.type === 10 || comp.type === 2 || comp.type === 5
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (isSelected || containsSelected) {
      setIsOpen(true)
    }
  }, [isSelected, containsSelected])

  useEffect(() => {
    if (isSelected && rowRef.current) {
      rowRef.current.scrollIntoView({ behavior: 'auto', block: 'nearest' })
    }
  }, [isSelected])

  const handleSelect = () => {
    const state = useStore.getState()
    if (state.sidebarMode !== 'components') {
      state.setSidebarMode('components')
    }
    state.setSelectedDataKey(comp.dataKey)
    if (hasChildren) setIsOpen(true)
    onSelectComponent?.()
  }

  const typeTag = TYPE_TAGS[comp.type] || `T${comp.type}`

  return (
    <div className="flex flex-col">
      <div
        ref={rowRef}
        className={cn(
          'flex items-stretch border-l-2 transition-colors',
          isSelected
            ? 'border-primary bg-inset text-foreground'
            : 'border-transparent hover:bg-inset/50 text-foreground/90',
          isSection && depth === 0 && !isSelected && 'mt-1.5'
        )}
        style={{ paddingLeft: `${depth * 12 + 4}px` }}
      >
        {hasChildren ? (
          <button
            type="button"
            onClick={() => setIsOpen(v => !v)}
            aria-expanded={isOpen}
            aria-label={isOpen ? `Collapse ${cleanLabel}` : `Expand ${cleanLabel}`}
            className="w-7 min-h-[36px] flex items-center justify-center text-muted-foreground hover:text-foreground shrink-0 rounded"
          >
            {isOpen ? (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        ) : (
          <span className="w-7 shrink-0" aria-hidden="true" />
        )}

        <button
          type="button"
          onClick={handleSelect}
          className="flex-1 min-w-0 py-1.5 pr-2.5 text-left flex items-center justify-between gap-2 min-h-[36px] rounded"
        >
          <span className="min-w-0 flex-1">
            <span
              className={cn(
                'block truncate text-xs leading-snug',
                isSection ? 'font-semibold text-foreground' : 'font-medium text-foreground/90',
                isSelected && 'text-primary'
              )}
            >
              {cleanLabel}
            </span>
            <span
              className={cn(
                'block text-xs font-mono truncate leading-tight',
                isSelected ? 'text-foreground/85' : 'text-muted-foreground'
              )}
            >
              {comp.dataKey}
            </span>
          </span>
          <span
            className={cn(
              'text-[11px] font-mono px-1.5 py-0.5 rounded-sm shrink-0 border',
              isSelected
                ? 'bg-primary/15 text-primary border-primary/40'
                : 'bg-canvas text-muted-foreground border-border'
            )}
          >
            {typeTag}
          </span>
        </button>
      </div>

      {hasChildren && isOpen && (
        <div className="flex flex-col relative">
          <div
            className="absolute top-0 bottom-0 w-px bg-border pointer-events-none"
            style={{ left: `${depth * 12 + 17}px` }}
            aria-hidden="true"
          />
          {Array.isArray(comp.components) &&
            comp.components.map((group: any, gIdx: number) => {
              if (!group) return null
              const components = Array.isArray(group) ? group : [group]
              return (
                <React.Fragment key={gIdx}>
                  {components.map((child, cIdx) =>
                    child ? (
                      <ComponentTreeItem
                        key={child.dataKey || `${gIdx}-${cIdx}`}
                        comp={child}
                        depth={depth + 1}
                        onSelectComponent={onSelectComponent}
                      />
                    ) : null
                  )}
                </React.Fragment>
              )
            })}
        </div>
      )}
    </div>
  )
})

export const Sidebar: React.FC<SidebarProps> = ({ onSelectComponent }) => {
  const template = useStore(s => s.template)
  const componentMap = useStore(s => s.componentMap)
  const setSelectedDataKey = useStore(s => s.setSelectedDataKey)
  const setSidebarMode = useStore(s => s.setSidebarMode)
  const sidebarMode = useStore(s => s.sidebarMode)

  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearchTerm(searchTerm), 180)
    return () => clearTimeout(timer)
  }, [searchTerm])

  const searchResults = useMemo(() => {
    const q = debouncedSearchTerm.trim().toLowerCase()
    if (q.length < 2) return []
    return Object.values(componentMap)
      .filter(
        c =>
          (c.label && stripHtml(c.label).toLowerCase().includes(q)) ||
          (c.dataKey && c.dataKey.toLowerCase().includes(q))
      )
      .slice(0, 50)
  }, [debouncedSearchTerm, componentMap])

  useEffect(() => {
    if (!searchTerm) return
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchTerm('')
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchTerm('')
    }
    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [searchTerm])

  if (!template) return null

  const totalComponents = Object.keys(componentMap).length

  return (
    <aside aria-label="Component Explorer" className="w-full h-full bg-surface border-r border-border flex flex-col">
      <div className="h-[44px] px-3 border-b border-border flex items-center justify-between gap-2 shrink-0">
        <span className="text-xs font-semibold text-foreground">Explorer</span>
        <span className="text-xs font-mono text-muted-foreground tabular-nums">
          {totalComponents} items
        </span>
      </div>

      <div className="p-2.5 border-b border-border shrink-0">
        <div ref={searchRef} className="relative">
          <label htmlFor="component-explorer-search" className="sr-only">
            Search components by label or dataKey
          </label>
          <Search
            className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="component-explorer-search"
            type="text"
            placeholder="Filter by label or dataKey..."
            className="w-full pl-8 pr-8 py-2 text-xs bg-canvas border border-border-control rounded text-foreground placeholder:text-muted-foreground/70"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              aria-label="Clear filter"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[28px] min-h-[28px] flex items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-inset"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}

          {searchTerm.trim().length >= 2 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-border rounded shadow-[0_16px_40px_rgba(0,0,0,0.45)] z-50 max-h-80 overflow-y-auto custom-scrollbar divide-y divide-border/60">
              {searchResults.length === 0 && debouncedSearchTerm === searchTerm ? (
                <div className="p-4 text-center text-xs text-muted-foreground">
                  No components matched &ldquo;{searchTerm}&rdquo;
                </div>
              ) : (
                searchResults.map(result => (
                  <button
                    key={result.dataKey}
                    type="button"
                    className="w-full px-3 py-2 text-left hover:bg-inset transition-colors flex items-center justify-between gap-2"
                    onClick={() => {
                      if (sidebarMode !== 'components') {
                        setSidebarMode('components')
                      }
                      setSelectedDataKey(result.dataKey)
                      setSearchTerm('')
                      onSelectComponent?.()
                    }}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-foreground truncate">
                        {stripHtml(result.label || 'Untitled component')}
                      </span>
                      <span className="block text-xs font-mono text-muted-foreground truncate">
                        {result.dataKey}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-sm bg-canvas border border-border text-muted-foreground shrink-0">
                      {TYPE_TAGS[result.type] || `T${result.type}`}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar py-1.5">
        {Array.isArray(template.components) && template.components.length > 0 ? (
          template.components.map((group: any, idx: number) => {
            const components = Array.isArray(group) ? group : [group]
            return (
              <div
                key={idx}
                className={cn(idx > 0 && 'mt-2 pt-2 border-t border-border/60')}
              >
                {components.map((comp, cIdx) =>
                  comp ? (
                    <ComponentTreeItem
                      key={comp.dataKey || `${idx}-${cIdx}`}
                      comp={comp}
                      onSelectComponent={onSelectComponent}
                    />
                  ) : null
                )}
              </div>
            )
          })
        ) : (
          <div className="p-4 text-center text-xs text-muted-foreground">
            Template has no components array.
          </div>
        )}
      </div>
    </aside>
  )
}
