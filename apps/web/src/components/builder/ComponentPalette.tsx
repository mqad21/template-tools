import React, { useMemo, useState } from 'react'
import { Search, Layers, Sparkles, Plus } from 'lucide-react'
import { PALETTE_GROUPS, PALETTE_ITEMS, getTypeMeta } from '../../lib/componentCatalog'
import { addComponentOfType, DND_PALETTE } from './builderActions'
import { cn } from '../../lib/utils'

/** Toolbox of FASIH question types. Click = add at current selection, drag = drop on a canvas card. */
export function ComponentPalette({ className }: { className?: string }) {
  const [query, setQuery] = useState('')

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PALETTE_GROUPS.map(g => ({
      ...g,
      items: PALETTE_ITEMS.filter(
        i => i.group === g.id && (!q || i.name.toLowerCase().includes(q) || String(i.type) === q || i.description.toLowerCase().includes(q))
      ),
    })).filter(g => g.items.length > 0)
  }, [query])

  const totalMatching = useMemo(() => {
    return groups.reduce((acc, g) => acc + g.items.length, 0)
  }, [groups])

  return (
    <div id="builder-palette" className={cn('flex flex-col h-full bg-card border-r select-none', className)}>
      {/* Header aligned to h-13 */}
      <div className="h-13 px-3.5 border-b flex items-center justify-between shrink-0 bg-card gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/20">
            <Layers className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground truncate">Palet Komponen</h3>
            <p className="text-[10px] text-muted-foreground font-medium leading-none mt-0.5">FASIH Instrument Studio</p>
          </div>
        </div>
        <span className="text-[10px] font-mono font-bold text-muted-foreground bg-muted/80 px-2 py-0.5 rounded-full border border-border/60 shrink-0">
          {totalMatching}
        </span>
      </div>

      {/* Search Input Box */}
      <div className="p-2.5 border-b bg-muted/15 space-y-1.5 shrink-0">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none" />
          <input
            id="builder-palette-search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Cari tipe komponen (misal: Short Text, #25)..."
            className="w-full pl-8 pr-7 py-1.5 text-xs bg-background border border-border rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground transition-all placeholder:text-muted-foreground/60 shadow-2xs"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground hover:text-foreground w-4 h-4 rounded-full flex items-center justify-center hover:bg-muted"
              title="Hapus pencarian"
            >
              ✕
            </button>
          )}
        </div>
        <div className="flex items-center justify-between px-0.5 text-[10px] text-muted-foreground">
          <span>Klik tambah atau seret ke kanvas</span>
          <span className="opacity-70">drag & drop</span>
        </div>
      </div>

      {/* Component Type Group Sections */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-2.5 space-y-4">
        {groups.map(group => {
          const GroupIcon = group.icon
          return (
            <section key={group.id} className="space-y-1.5">
              <div className="flex items-center justify-between px-1 py-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className={cn("w-4 h-4 rounded flex items-center justify-center shrink-0", group.badgeClass)}>
                    <GroupIcon className="w-2.5 h-2.5" />
                  </div>
                  <h4 className="text-[11px] font-bold tracking-tight text-foreground/90 truncate">
                    {group.label}
                  </h4>
                </div>
                <span className="text-[9px] font-mono font-semibold px-1.5 py-0.2 rounded-full bg-muted text-muted-foreground shrink-0">
                  {group.items.length}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {group.items.map(item => {
                  const meta = getTypeMeta(item.type)
                  const Icon = meta.icon
                  const theme = meta.theme

                  return (
                    <button
                      key={item.type}
                      id={`palette-item-${item.type}`}
                      type="button"
                      draggable
                      onDragStart={e => {
                        e.dataTransfer.setData(DND_PALETTE, String(item.type))
                        e.dataTransfer.effectAllowed = 'copy'
                      }}
                      onClick={() => addComponentOfType(item.type)}
                      title={`${item.name} (${item.description}) • Tipe #${item.type}`}
                      className="group relative flex flex-col items-start gap-1.5 p-2 text-left rounded-xl border border-border/80 bg-card hover:border-primary/50 hover:bg-primary/5 active:scale-[0.97] transition-all cursor-grab active:cursor-grabbing shadow-2xs hover:shadow-xs"
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className={cn(
                          "w-6 h-6 rounded-lg flex items-center justify-center transition-all group-hover:scale-105 border",
                          theme.bg,
                          theme.text,
                          theme.border
                        )}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-muted/80 text-muted-foreground group-hover:text-primary transition-colors border border-border/40">
                          #{item.type}
                        </span>
                      </div>
                      <div className="w-full">
                        <span className="text-[11px] font-bold leading-tight text-foreground block truncate group-hover:text-primary transition-colors">
                          {item.name}
                        </span>
                        <span className="text-[9px] text-muted-foreground block truncate leading-tight mt-0.5 opacity-80 group-hover:opacity-100">
                          {item.description}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}

        {groups.length === 0 && (
          <div className="text-center py-8 px-4 space-y-2">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
              <Search className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-foreground">Tidak ada tipe cocok</p>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Coba kata kunci lain atau kosongkan kolom pencarian.
            </p>
            <button
              onClick={() => setQuery('')}
              className="text-xs text-primary font-semibold hover:underline cursor-pointer"
            >
              Reset pencarian
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

