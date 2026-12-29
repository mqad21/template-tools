import React, { createContext, useContext, useEffect, useMemo, useRef, useState, useDeferredValue } from 'react'
import {
  GripVertical, ArrowUp, ArrowDown, Copy, Trash2, Check, X, ChevronRight, ChevronDown, Plus, Asterisk, LayoutTemplate,
  Loader2, RefreshCw, Sparkles, CloudUpload, AlertCircle, Search, ChevronsUpDown, CheckCircle2, Layers,
  Calendar, Clock, Image as ImageIcon, MapPin, PenLine, FileDigit, Info, Tag
} from 'lucide-react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { useStore, type Component } from '../../store/useStore'
import { ComponentType, createDefaultComponent, getTypeMeta, isContainerType, PALETTE_ITEMS } from '../../lib/componentCatalog'
import { collectDataKeys, countChildren, normalizeRows, type DropPosition } from '../../lib/templateTree'
import { addComponentOfType, moveNode, DND_NODE, DND_PALETTE } from './builderActions'
import { cn, stripHtml } from '../../lib/utils'
import { RichLabel } from './RichLabel'

type DropHint = { key: string; pos: DropPosition } | null
const HintContext = createContext<{ hint: DropHint; setHint: (h: DropHint) => void }>({ hint: null, setHint: () => {} })

const isDndEvent = (e: React.DragEvent) =>
  e.dataTransfer.types.includes(DND_PALETTE) || e.dataTransfer.types.includes(DND_NODE)

/** Tiny visual preview of what the question looks like to the respondent. */
function MiniPreview({ comp }: { comp: Component }) {
  const options: { label: string; value?: string }[] = Array.isArray(comp.options) ? comp.options : []
  
  switch (comp.type) {
    case ComponentType.Radio:
    case ComponentType.Checkbox:
    case ComponentType.MultiSelect:
      return (
        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
          {options.slice(0, 3).map((o, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted/60 text-[10px] text-muted-foreground border border-border/50 max-w-35 min-w-0"
            >
              <span className={cn('w-2 h-2 border shrink-0', comp.type === ComponentType.Radio ? 'rounded-full' : 'rounded-xs')} />
              <RichLabel
                html={o.label}
                fallback={`Pilihan ${i + 1}`}
                clamp={1}
                className="truncate text-[10px]"
              />
            </span>
          ))}
          {options.length > 3 && (
            <span className="text-[10px] font-mono font-medium text-muted-foreground/80 bg-muted/40 px-1.5 py-0.5 rounded border border-border/40">
              +{options.length - 3} lainnya
            </span>
          )}
          {options.length === 0 && (
            <span className="text-[10px] text-muted-foreground/60 italic">Belum ada pilihan jawaban</span>
          )}
        </div>
      )

    case ComponentType.Select:
    case ComponentType.ListSelectRepeat:
      return (
        <div className="inline-flex items-center gap-2 h-6 px-2.5 rounded-md border border-border/60 bg-muted/30 text-[10px] text-muted-foreground">
          <span>{options.length > 0 ? `${options.length} Pilihan Dropdown` : 'Pilih jawaban...'}</span>
          <ChevronDown className="w-3 h-3 opacity-60" />
        </div>
      )

    case ComponentType.Date:
    case ComponentType.DateTimeLocal:
    case ComponentType.Time:
    case ComponentType.Month:
    case ComponentType.Week:
    case ComponentType.Now:
      return (
        <div className="inline-flex items-center gap-1.5 h-6 px-2 rounded-md border border-rose-500/20 bg-rose-500/5 text-[10px] font-mono text-rose-600 dark:text-rose-400">
          <Calendar className="w-3 h-3" />
          <span>YYYY-MM-DD</span>
        </div>
      )

    case ComponentType.TextArea:
      return (
        <div className="inline-flex items-center h-6 px-2 rounded-md border border-border/60 bg-muted/20 text-[10px] text-muted-foreground italic">
          Teks jawaban multi-baris (uraian)...
        </div>
      )

    case ComponentType.Photo:
    case ComponentType.Signature:
      return (
        <div className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-md border border-dashed border-purple-500/30 bg-purple-500/5 text-[10px] font-medium text-purple-600 dark:text-purple-400">
          {comp.type === ComponentType.Photo ? <ImageIcon className="w-3 h-3" /> : <PenLine className="w-3 h-3" />}
          <span>{comp.type === ComponentType.Photo ? 'Foto / Unggah Dokumen' : 'Tanda Tangan Digital'}</span>
        </div>
      )

    case ComponentType.Gps:
      return (
        <div className="inline-flex items-center gap-1.5 h-6 px-2 rounded-md border border-purple-500/20 bg-purple-500/5 text-[10px] font-mono text-purple-600 dark:text-purple-400">
          <MapPin className="w-3 h-3" />
          <span>Lat: -6.1754, Long: 106.8272</span>
        </div>
      )

    case ComponentType.InnerHtml:
      return (
        <div className="text-[10px] text-muted-foreground italic bg-muted/20 px-2 py-1 rounded border border-border/40 max-w-full overflow-hidden">
          <RichLabel
            html={comp.label}
            fallback="Konten HTML statis"
            clamp={2}
            className="text-[10px] text-muted-foreground italic"
          />
        </div>
      )

    case ComponentType.Variable:
      return (
        <div className="inline-flex items-center gap-1.5 h-6 px-2 rounded-md border border-cyan-500/20 bg-cyan-500/5 text-[10px] font-mono text-cyan-700 dark:text-cyan-300">
          <FileDigit className="w-3 h-3" />
          <span className="truncate max-w-50">ƒ {String(comp.expression || 'rumus').split('\n')[0].slice(0, 30)}</span>
        </div>
      )

    case ComponentType.Number:
    case ComponentType.Decimal:
      return (
        <div className="inline-flex items-center h-6 px-2 rounded-md border border-emerald-500/20 bg-emerald-500/5 text-[10px] font-mono text-emerald-700 dark:text-emerald-400">
          [ 0 ]
        </div>
      )

    case ComponentType.Currency:
      return (
        <div className="inline-flex items-center gap-1.5 h-6 px-2 rounded-md border border-emerald-500/20 bg-emerald-500/5 text-[10px] font-mono font-semibold text-emerald-700 dark:text-emerald-400">
          <span>Rp</span> <span>0,-</span>
        </div>
      )

    default:
      if (comp.hint) {
        return (
          <div className="inline-flex items-center gap-1 text-[10px] text-muted-foreground/80 italic">
            <Info className="w-2.5 h-2.5 opacity-60" />
            <span className="truncate max-w-xs">{comp.hint}</span>
          </div>
        )
      }
      return null
  }
}

/** Dropdown to add a question type directly inside a container. */
function AddMenu({ parentKey, label, sectionsOnly }: { parentKey: string | null; label: string; sectionsOnly?: boolean }) {
  const [open, setOpen] = useState(false)
  const items = sectionsOnly ? PALETTE_ITEMS.filter(i => i.type === ComponentType.Section) : PALETTE_ITEMS.filter(i => i.type !== ComponentType.Section)
  const add = (type: number) => {
    addComponentOfType(type, parentKey, 'inside')
    setOpen(false)
  }
  if (sectionsOnly) {
    return (
      <button
        type="button"
        id="builder-add-block"
        onClick={() => add(ComponentType.Section)}
        className="flex items-center gap-1.5 h-8 px-3 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95 transition-all shadow-xs cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" /> <span>{label}</span>
      </button>
    )
  }
  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 h-7 px-2.5 text-[11px] font-semibold rounded-lg border border-dashed border-border hover:border-primary/60 text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all active:scale-95 shadow-2xs cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" /> <span>{label}</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-full mt-1.5 z-50 w-64 max-h-76 overflow-y-auto custom-scrollbar rounded-xl border bg-card shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-150">
            <div className="px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-muted-foreground/70">
              Pilih Tipe Komponen
            </div>
            {items.map(i => {
              const meta = getTypeMeta(i.type)
              const Icon = meta.icon
              const theme = meta.theme
              return (
                <button
                  key={i.type}
                  type="button"
                  onClick={() => add(i.type)}
                  className="w-full flex items-center justify-between px-2 py-1.5 text-xs rounded-lg hover:bg-muted text-left text-foreground transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={cn("w-5 h-5 rounded flex items-center justify-center shrink-0 border", theme.bg, theme.text, theme.border)}>
                      <Icon className="w-3 h-3" />
                    </div>
                    <span className="truncate font-medium">{i.name}</span>
                  </div>
                  <span className="text-[9px] font-mono text-muted-foreground/60 ml-1">#{i.type}</span>
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

type ExpandedContextType = {
  isExpanded: (key: string) => boolean
  toggleExpanded: (key: string) => void
}
const ExpandedContext = createContext<ExpandedContextType>({
  isExpanded: () => true,
  toggleExpanded: () => {},
})

/** Token-based ultra-fast search matcher */
function matchesTokens(comp: Component, tokens: string[]): boolean {
  if (tokens.length === 0) return true
  const meta = getTypeMeta(comp.type)
  const code = comp.code || comp.componentCode || ''
  const label = comp.label ? stripHtml(comp.label) : ''
  const hint = comp.hint || ''
  const dataKey = comp.dataKey || ''
  const typeName = meta.name || ''

  const haystack = `${dataKey} ${code} ${label} ${hint} ${typeName}`.toLowerCase()
  return tokens.every(t => haystack.includes(t))
}

/** Flattened virtual item representation for 60fps virtualization */
export interface FlatVirtualItem {
  key: string
  kind: 'section-header' | 'question' | 'section-footer' | 'empty-container'
  comp: Component
  depth: number
  parentKey: string | null
  index: number
  siblingKeys: string[]
  isSection?: boolean
  open?: boolean
  childCount?: number
  matchCount?: number
}

/** Section Header banner card */
function SectionHeaderCard({ item }: { item: FlatVirtualItem }) {
  const { comp, index, siblingKeys, childCount = 0, matchCount = 0, open = true } = item
  const isSelected = useStore(s => s.selectedDataKey === comp.dataKey)
  const setSelectedDataKey = useStore(s => s.setSelectedDataKey)
  const removeComponent = useStore(s => s.removeComponent)
  const duplicateComponent = useStore(s => s.duplicateComponent)
  const { hint, setHint } = useContext(HintContext)
  const { toggleExpanded } = useContext(ExpandedContext)

  const [confirming, setConfirming] = useState(false)
  const [copiedKey, setCopiedKey] = useState(false)
  const questionCode = comp.code || comp.componentCode
  const myHint = hint?.key === comp.dataKey ? hint.pos : null

  const onDragOver = (e: React.DragEvent) => {
    if (!isDndEvent(e)) return
    e.preventDefault()
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    const y = (e.clientY - rect.top) / rect.height
    let pos: DropPosition = y < 0.25 ? 'before' : y > 0.75 ? 'after' : 'inside'
    if (hint?.key !== comp.dataKey || hint.pos !== pos) setHint({ key: comp.dataKey, pos })
    e.dataTransfer.dropEffect = e.dataTransfer.types.includes(DND_PALETTE) ? 'copy' : 'move'
  }

  const onDrop = (e: React.DragEvent) => {
    if (!isDndEvent(e)) return
    e.preventDefault()
    e.stopPropagation()
    const pos = myHint ?? 'after'
    setHint(null)
    const palette = e.dataTransfer.getData(DND_PALETTE)
    const node = e.dataTransfer.getData(DND_NODE)
    if (palette) addComponentOfType(Number(palette), comp.dataKey, pos)
    else if (node) moveNode(node, comp.dataKey, pos)
    if (pos === 'inside' && !open) toggleExpanded(comp.dataKey)
  }

  const move = (dir: -1 | 1) => {
    const target = siblingKeys[index + dir]
    if (target) moveNode(comp.dataKey, target, dir < 0 ? 'before' : 'after')
  }

  const handleCopyKey = (e: React.MouseEvent) => {
    e.stopPropagation()
    navigator.clipboard.writeText(comp.dataKey)
    setCopiedKey(true)
    setTimeout(() => setCopiedKey(false), 1500)
  }

  return (
    <div
      id={`card-${comp.dataKey}`}
      onDragOver={onDragOver}
      onDragLeave={e => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHint(hint?.key === comp.dataKey ? null : hint)
      }}
      onDrop={onDrop}
      className={cn(
        'relative rounded-2xl border transition-all shadow-xs overflow-hidden bg-card',
        isSelected
          ? 'ring-2 ring-indigo-500 border-indigo-500 shadow-md'
          : 'border-border/80 hover:border-indigo-500/50',
        myHint === 'inside' && 'ring-2 ring-indigo-500/70 bg-indigo-500/5'
      )}
    >
      {myHint === 'before' && <div className="absolute -top-1.25 inset-x-1 h-1 rounded-full bg-indigo-500 z-10 animate-pulse" />}
      {myHint === 'after' && <div className="absolute -bottom-1.25 inset-x-1 h-1 rounded-full bg-indigo-500 z-10 animate-pulse" />}

      <div
        draggable
        onDragStart={e => {
          e.stopPropagation()
          e.dataTransfer.setData(DND_NODE, comp.dataKey)
          e.dataTransfer.effectAllowed = 'move'
        }}
        onDragEnd={() => setHint(null)}
        onClick={() => setSelectedDataKey(comp.dataKey)}
        className={cn(
          'group flex items-center justify-between gap-3 px-4 py-3 cursor-pointer transition-colors select-none',
          open
            ? 'bg-linear-to-r from-indigo-500/10 via-card to-card dark:from-indigo-950/40'
            : 'hover:bg-muted/40'
        )}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <GripVertical className="w-4 h-4 text-muted-foreground/40 group-hover:text-muted-foreground cursor-grab shrink-0 transition-colors" />

          {/* Expand / Collapse Button */}
          <button
            type="button"
            onClick={e => {
              e.stopPropagation()
              toggleExpanded(comp.dataKey)
            }}
            className="w-7 h-7 rounded-lg flex items-center justify-center bg-background border border-border/80 hover:bg-indigo-600 hover:text-white text-muted-foreground transition-all shrink-0 shadow-2xs cursor-pointer"
            title={open ? 'Tutup blok ini' : 'Buka isi blok ini'}
          >
            {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          {/* Section Index & Code Pill */}
          <span className="px-2.5 py-1 rounded-lg font-mono font-black text-xs bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 shrink-0 shadow-2xs">
            {questionCode || `BLOK ${index + 1}`}
          </span>

          {/* Section Title */}
          <div className="min-w-0 flex-1 flex items-center gap-2 flex-wrap">
            <div className="min-w-0 max-w-full">
              <RichLabel
                html={comp.label}
                fallback="Seksi Tanpa Judul"
                clamp={1}
                as="h3"
                className="text-xs font-black uppercase tracking-wide text-foreground"
              />
            </div>

            <button
              type="button"
              onClick={handleCopyKey}
              className="inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground font-mono bg-muted/60 hover:bg-muted px-1.5 py-0.5 rounded border border-border/40 transition-colors"
              title="Klik untuk salin dataKey"
            >
              <span>{comp.dataKey}</span>
              {copiedKey ? <Check className="w-2.5 h-2.5 text-emerald-500" /> : <Copy className="w-2.5 h-2.5 opacity-50" />}
            </button>

            <span className="text-[10px] font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded-full shrink-0">
              {childCount} pertanyaan
            </span>

            {matchCount > 0 && (
              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full shrink-0">
                {matchCount} cocok
              </span>
            )}

            {comp.id && (
              <span className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-600 text-[8px] font-mono font-semibold" title={`UUID Server: ${comp.id}`}>
                QD Server
              </span>
            )}
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex items-center gap-0.5 shrink-0" onClick={e => e.stopPropagation()}>
          {confirming ? (
            <div className="flex items-center gap-1.5 p-1 rounded-lg bg-destructive/10 border border-destructive/20 animate-in fade-in slide-in-from-right-1 duration-150">
              <span className="text-[10px] font-bold text-destructive pl-1">Hapus blok (+{childCount})?</span>
              <button
                type="button"
                onClick={() => removeComponent(comp.dataKey)}
                className="w-5.5 h-5.5 rounded flex items-center justify-center bg-destructive text-destructive-foreground hover:opacity-90 shadow-2xs cursor-pointer"
                title="Ya, hapus seluruh blok"
              >
                <Check className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="w-5.5 h-5.5 rounded flex items-center justify-center hover:bg-background text-muted-foreground cursor-pointer"
                title="Batal"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                disabled={index === 0}
                onClick={() => move(-1)}
                className="w-6.5 h-6.5 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-20 transition-colors cursor-pointer"
                title="Geser blok ke atas"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={index === siblingKeys.length - 1}
                onClick={() => move(1)}
                className="w-6.5 h-6.5 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-20 transition-colors cursor-pointer"
                title="Geser blok ke bawah"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => duplicateComponent(comp.dataKey)}
                className="w-6.5 h-6.5 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                title="Duplikat seluruh blok"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className="w-6.5 h-6.5 rounded-md flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                title="Hapus blok"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/** Individual Question / Container Card */
function QuestionCard({ item }: { item: FlatVirtualItem }) {
  const { comp, index, siblingKeys, depth = 0, open = true, childCount = 0 } = item
  const isSelected = useStore(s => s.selectedDataKey === comp.dataKey)
  const setSelectedDataKey = useStore(s => s.setSelectedDataKey)
  const removeComponent = useStore(s => s.removeComponent)
  const duplicateComponent = useStore(s => s.duplicateComponent)
  const { hint, setHint } = useContext(HintContext)
  const { toggleExpanded } = useContext(ExpandedContext)

  const meta = getTypeMeta(comp.type)
  const Icon = meta.icon
  const theme = meta.theme
  const container = isContainerType(comp.type)
  const [confirming, setConfirming] = useState(false)
  const [copiedKey, setCopiedKey] = useState(false)

  const questionCode = comp.code || comp.componentCode
  const myHint = hint?.key === comp.dataKey ? hint.pos : null

  const onDragOver = (e: React.DragEvent) => {
    if (!isDndEvent(e)) return
    e.preventDefault()
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    const y = (e.clientY - rect.top) / rect.height
    let pos: DropPosition
    if (container && !open) pos = y < 0.25 ? 'before' : y > 0.75 ? 'after' : 'inside'
    else if (container && open) pos = y < 0.2 ? 'before' : 'inside'
    else pos = y < 0.5 ? 'before' : 'after'
    if (hint?.key !== comp.dataKey || hint.pos !== pos) setHint({ key: comp.dataKey, pos })
    e.dataTransfer.dropEffect = e.dataTransfer.types.includes(DND_PALETTE) ? 'copy' : 'move'
  }

  const onDrop = (e: React.DragEvent) => {
    if (!isDndEvent(e)) return
    e.preventDefault()
    e.stopPropagation()
    const pos = myHint ?? 'after'
    setHint(null)
    const palette = e.dataTransfer.getData(DND_PALETTE)
    const node = e.dataTransfer.getData(DND_NODE)
    if (palette) addComponentOfType(Number(palette), comp.dataKey, pos)
    else if (node) moveNode(node, comp.dataKey, pos)
    if (pos === 'inside' && !open) toggleExpanded(comp.dataKey)
  }

  const move = (dir: -1 | 1) => {
    const target = siblingKeys[index + dir]
    if (target) moveNode(comp.dataKey, target, dir < 0 ? 'before' : 'after')
  }

  const handleCopyKey = (e: React.MouseEvent) => {
    e.stopPropagation()
    navigator.clipboard.writeText(comp.dataKey)
    setCopiedKey(true)
    setTimeout(() => setCopiedKey(false), 1500)
  }

  return (
    <div
      id={`card-${comp.dataKey}`}
      onDragOver={onDragOver}
      onDragLeave={e => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHint(hint?.key === comp.dataKey ? null : hint)
      }}
      onDrop={onDrop}
      style={{ marginLeft: `${Math.max(0, depth * 14)}px` }}
      className={cn(
        'relative rounded-xl border bg-card transition-all shadow-2xs border-l-4',
        theme.borderAccent,
        isSelected
          ? 'ring-2 ring-primary border-primary shadow-sm bg-primary/2'
          : 'border-border/80 hover:border-primary/40 hover:shadow-xs',
        myHint === 'inside' && 'ring-2 ring-primary/70 bg-primary/5'
      )}
    >
      {myHint === 'before' && <div className="absolute -top-1.25 inset-x-1 h-1 rounded-full bg-primary z-10 animate-pulse" />}
      {myHint === 'after' && <div className="absolute -bottom-1.25 inset-x-1 h-1 rounded-full bg-primary z-10 animate-pulse" />}

      <div
        draggable
        onDragStart={e => {
          e.stopPropagation()
          e.dataTransfer.setData(DND_NODE, comp.dataKey)
          e.dataTransfer.effectAllowed = 'move'
        }}
        onDragEnd={() => setHint(null)}
        onClick={() => setSelectedDataKey(comp.dataKey)}
        className="group flex items-start gap-2.5 p-3 cursor-pointer rounded-xl select-none"
      >
        <GripVertical className="w-4 h-4 mt-1 text-muted-foreground/40 group-hover:text-muted-foreground cursor-grab shrink-0 transition-colors" />

        {/* Question Index / Number Badge */}
        <span
          className="h-6 min-w-7 px-1.5 rounded-md flex items-center justify-center bg-muted/80 text-[11px] font-mono font-bold text-foreground shrink-0 select-none mt-0.5 border border-border/50"
          title={`No. Rincian / Urutan: ${questionCode || `#${index + 1}`}`}
        >
          {questionCode || `#${index + 1}`}
        </span>

        {container && (
          <button
            type="button"
            onClick={e => {
              e.stopPropagation()
              toggleExpanded(comp.dataKey)
            }}
            className="mt-1 p-0.5 rounded text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors shrink-0 cursor-pointer"
            aria-label={open ? 'Collapse container' : 'Expand container'}
          >
            {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        )}

        {/* Component Type Icon with Category Color */}
        <div className={cn(
          "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border transition-transform group-hover:scale-105",
          theme.bg,
          theme.text,
          theme.border
        )}>
          <Icon className="w-3.5 h-3.5" />
        </div>

        {/* Question Body */}
        <div className="flex-1 min-w-0 space-y-1.5">
          {/* Top Line: Label & Badges */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <RichLabel
                html={comp.label}
                fallback={<em className="text-muted-foreground font-normal">Pertanyaan tanpa label</em>}
                clamp={2}
                className="text-xs font-bold leading-snug text-foreground"
              />
            </div>
            <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
              {comp.required && (
                <span className="inline-flex items-center px-1.5 py-0.2 rounded bg-rose-500/10 text-rose-600 text-[9px] font-bold border border-rose-500/20" title="Wajib diisi">
                  <Asterisk className="w-2.5 h-2.5 mr-0.5" /> Wajib
                </span>
              )}
              {comp.id && (
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-600 text-[8px] font-mono font-semibold" title={`UUID Server: ${comp.id}`}>
                  QD
                </span>
              )}
            </div>
          </div>

          {/* Middle Line: Type & DataKey Badges */}
          <div className="flex items-center gap-2 flex-wrap text-[10px]">
            <span className={cn("px-2 py-0.5 rounded-md font-mono text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 border", theme.bg, theme.text, theme.border)}>
              {meta.name}
            </span>

            <button
              type="button"
              onClick={handleCopyKey}
              className="inline-flex items-center gap-1 font-mono text-[9px] text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted px-1.5 py-0.5 rounded border border-border/40 transition-colors"
              title="Klik untuk salin dataKey"
            >
              <span>{comp.dataKey}</span>
              {copiedKey ? <Check className="w-2.5 h-2.5 text-emerald-500" /> : <Copy className="w-2.5 h-2.5 opacity-50" />}
            </button>

            {container && (
              <span className="text-[10px] font-medium text-muted-foreground bg-muted/60 px-1.5 py-0.2 rounded">
                {childCount} item di dalam
              </span>
            )}
          </div>

          {/* Bottom Line: Clean Mini Preview */}
          {!container && <MiniPreview comp={comp} />}
        </div>

        {/* Action Toolbar */}
        <div className="flex items-center gap-0.5 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
          {confirming ? (
            <div className="flex items-center gap-1.5 p-1 rounded-lg bg-destructive/10 border border-destructive/20 animate-in fade-in slide-in-from-right-1 duration-150">
              <span className="text-[10px] font-bold text-destructive pl-1">Hapus?</span>
              <button
                type="button"
                onClick={() => removeComponent(comp.dataKey)}
                className="w-5.5 h-5.5 rounded flex items-center justify-center bg-destructive text-destructive-foreground hover:opacity-90 shadow-2xs cursor-pointer"
                title="Ya, hapus"
              >
                <Check className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="w-5.5 h-5.5 rounded flex items-center justify-center hover:bg-background text-muted-foreground cursor-pointer"
                title="Batal"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                disabled={index === 0}
                onClick={() => move(-1)}
                className="w-6.5 h-6.5 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-20 transition-colors cursor-pointer"
                title="Geser ke atas"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={index === siblingKeys.length - 1}
                onClick={() => move(1)}
                className="w-6.5 h-6.5 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-20 transition-colors cursor-pointer"
                title="Geser ke bawah"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => duplicateComponent(comp.dataKey)}
                className="w-6.5 h-6.5 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                title="Duplikat pertanyaan"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className="w-6.5 h-6.5 rounded-md flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                title="Hapus pertanyaan"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/** Visual hierarchical editor over template.components with High-Performance Virtual Scroll and Lightweight Search. */
export function QuestionCanvas({ className }: { className?: string }) {
  const template = useStore(s => s.template)
  const addComponent = useStore(s => s.addComponent)
  const selectedDataKey = useStore(s => s.selectedDataKey)
  const [hint, setHint] = useState<DropHint>(null)
  
  // Instant search input + deferred filtering for 0ms typing latency
  const [searchQuery, setSearchQuery] = useState('')
  const deferredQuery = useDeferredValue(searchQuery)

  const rows = useMemo(() => normalizeRows(template?.components), [template?.components])
  const total = useStore(s => Object.keys(s.componentMap).length)

  // Collect all container keys to power Expand All / Collapse All
  const containerKeys = useMemo(() => {
    const keys: string[] = []
    const walk = (comps: any) => {
      for (const r of normalizeRows(comps)) {
        for (const c of r) {
          if (isContainerType(c.type) && c.dataKey) {
            keys.push(c.dataKey)
          }
          if (c.components) walk(c.components)
        }
      }
    }
    if (template?.components) walk(template.components)
    return keys
  }, [template?.components])

  // Expanded keys set
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(() => new Set(containerKeys))

  // Synchronize when new containers are added
  useEffect(() => {
    setExpandedKeys(prev => {
      const next = new Set(prev)
      for (const k of containerKeys) {
        if (!prev.has(k)) next.add(k)
      }
      return next
    })
  }, [containerKeys])

  // Automatically expand parent containers when an item is selected
  useEffect(() => {
    if (!selectedDataKey) return
    const selectedPath = useStore.getState().selectedPath
    if (selectedPath.size > 0) {
      setExpandedKeys(prev => {
        let changed = false
        const next = new Set(prev)
        for (const k of selectedPath) {
          if (!next.has(k)) {
            next.add(k)
            changed = true
          }
        }
        return changed ? next : prev
      })
    }
  }, [selectedDataKey])

  const isExpanded = (key: string) => expandedKeys.has(key)
  const toggleExpanded = (key: string) => {
    setExpandedKeys(prev => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const allExpanded = containerKeys.length > 0 && containerKeys.every(k => expandedKeys.has(k))
  const toggleAllExpanded = () => {
    if (allExpanded) {
      setExpandedKeys(new Set())
    } else {
      setExpandedKeys(new Set(containerKeys))
    }
  }

  // Pre-calculate search matches and build high-performance flat list
  const { flatItems, matchingCount, isFiltering } = useMemo(() => {
    const result: FlatVirtualItem[] = []
    if (!template?.components) {
      return { flatItems: result, matchingCount: 0, isFiltering: false }
    }

    const q = deferredQuery.trim().toLowerCase()
    const tokens = q ? q.split(/\s+/).filter(Boolean) : []
    const filtering = tokens.length > 0

    // Fast indexed match lookup
    const matchingKeySet = new Set<string>()
    const sectionMatchCount = new Map<string, number>()

    if (filtering) {
      const checkMatch = (c: Component, currentSectionKey?: string) => {
        const isMatch = matchesTokens(c, tokens)
        if (isMatch) {
          matchingKeySet.add(c.dataKey)
          if (currentSectionKey) {
            sectionMatchCount.set(currentSectionKey, (sectionMatchCount.get(currentSectionKey) || 0) + 1)
          }
        }
        for (const row of normalizeRows(c.components)) {
          for (const child of row) {
            checkMatch(child, c.type === ComponentType.Section ? c.dataKey : currentSectionKey)
          }
        }
      }

      for (const row of rows) {
        for (const rootComp of row) {
          checkMatch(rootComp, rootComp.type === ComponentType.Section ? rootComp.dataKey : undefined)
        }
      }
    }

    const walkRows = (
      childRows: Component[][],
      parentKey: string | null,
      depth: number,
      sectionKey?: string
    ) => {
      const flat = childRows.flat()
      const siblingKeys = flat.map(c => c.dataKey)

      if (flat.length === 0 && parentKey) {
        result.push({
          key: `empty-${parentKey}`,
          kind: 'empty-container',
          comp: { dataKey: `empty-${parentKey}`, type: 0 } as any,
          depth,
          parentKey,
          index: 0,
          siblingKeys: [],
        })
        return
      }

      flat.forEach((comp, idx) => {
        const isSection = comp.type === ComponentType.Section
        const currentSectionKey = isSection ? comp.dataKey : sectionKey
        const isContainer = isContainerType(comp.type)
        const open = filtering || expandedKeys.has(comp.dataKey)
        const childCount = countChildren(comp)

        if (isSection) {
          const matchesSelf = filtering ? matchingKeySet.has(comp.dataKey) : true
          const matchCount = filtering ? (sectionMatchCount.get(comp.dataKey) || 0) : 0
          const shouldShowSection = !filtering || matchesSelf || matchCount > 0

          if (shouldShowSection) {
            result.push({
              key: `sec-head-${comp.dataKey}`,
              kind: 'section-header',
              comp,
              depth,
              parentKey,
              index: idx,
              siblingKeys,
              isSection: true,
              open,
              childCount,
              matchCount,
            })

            if (open) {
              const innerRows = normalizeRows(comp.components)
              walkRows(innerRows, comp.dataKey, depth + 1, comp.dataKey)

              if (!filtering) {
                result.push({
                  key: `sec-foot-${comp.dataKey}`,
                  kind: 'section-footer',
                  comp,
                  depth: depth + 1,
                  parentKey: comp.dataKey,
                  index: idx,
                  siblingKeys,
                })
              }
            }
          }
        } else {
          const isMatch = !filtering || matchingKeySet.has(comp.dataKey)
          if (isMatch) {
            result.push({
              key: `q-${comp.dataKey}`,
              kind: 'question',
              comp,
              depth,
              parentKey,
              index: idx,
              siblingKeys,
              isSection: false,
              open,
              childCount,
            })

            if (isContainer && open) {
              const innerRows = normalizeRows(comp.components)
              walkRows(innerRows, comp.dataKey, depth + 1, currentSectionKey)
            }
          }
        }
      })
    }

    walkRows(rows, null, 0)
    return {
      flatItems: result,
      matchingCount: matchingKeySet.size,
      isFiltering: filtering
    }
  }, [template?.components, rows, expandedKeys, deferredQuery])

  // TanStack Virtualizer for high-performance windowing
  const parentRef = useRef<HTMLDivElement>(null)
  const virtualizer = useVirtualizer({
    count: flatItems.length,
    getScrollElement: () => parentRef.current,
    estimateSize: (index) => {
      const item = flatItems[index]
      if (!item) return 72
      if (item.kind === 'section-header') return 56
      if (item.kind === 'section-footer') return 46
      if (item.kind === 'empty-container') return 40
      return 76
    },
    overscan: 8,
  })

  // Scroll into view on selection
  useEffect(() => {
    if (!selectedDataKey) return
    const idx = flatItems.findIndex(it => it.comp.dataKey === selectedDataKey)
    if (idx !== -1) {
      virtualizer.scrollToIndex(idx, { align: 'center', behavior: 'smooth' })
    }
  }, [selectedDataKey, flatItems, virtualizer])

  // Server actions
  const isCompiling = useStore(s => s.isCompiling)
  const compileTemplateOnServer = useStore(s => s.compileTemplateOnServer)
  const saveTemplateToServer = useStore(s => s.saveTemplateToServer)
  const currentTemplateId = useStore(s => s.currentTemplateId)
  const moveComponentSyncStatus = useStore(s => s.moveComponentSyncStatus)
  const syncComponentIdsFromQd = useStore(s => s.syncComponentIdsFromQd)
  const [isSyncingIds, setIsSyncingIds] = useState(false)
  const [compileStatus, setCompileStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [compileError, setCompileError] = useState('')
  const [isSavingTemplate, setIsSavingTemplate] = useState(false)
  const [saveTemplateStatus, setSaveTemplateStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [saveTemplateMsg, setSaveTemplateMsg] = useState('')

  const handleSaveTemplate = async () => {
    setIsSavingTemplate(true)
    setSaveTemplateStatus('idle')
    setSaveTemplateMsg('')
    try {
      await saveTemplateToServer()
      setSaveTemplateStatus('success')
      setSaveTemplateMsg('Template tersimpan di server!')
      setTimeout(() => setSaveTemplateStatus('idle'), 3500)
    } catch (err: any) {
      setSaveTemplateStatus('error')
      setSaveTemplateMsg(err?.message || 'Gagal menyimpan template')
      setTimeout(() => setSaveTemplateStatus('idle'), 5000)
    } finally {
      setIsSavingTemplate(false)
    }
  }

  const handleSyncIds = async () => {
    setIsSyncingIds(true)
    try {
      const count = await syncComponentIdsFromQd()
      alert(`Berhasil menghubungkan ${count} UUID komponen dari server FASIH QD! Sekarang urutan drag-drop langsung tersinkronkan ke server.`)
    } catch (err: any) {
      alert(`Gagal mengambil metadata ID: ${err?.message || 'Server error'}. Pastikan Token diatur di Settings (Ctrl+S) atau buka via fasih-survey.bps.go.id.`)
    } finally {
      setIsSyncingIds(false)
    }
  }

  const handleCompile = async () => {
    setCompileStatus('idle')
    setCompileError('')
    try {
      await compileTemplateOnServer()
      setCompileStatus('success')
      setTimeout(() => setCompileStatus('idle'), 3000)
    } catch (err: any) {
      setCompileStatus('error')
      setCompileError(err?.message || 'Compile failed')
      setTimeout(() => setCompileStatus('idle'), 5000)
    }
  }

  const onBackgroundDrop = (e: React.DragEvent) => {
    if (!isDndEvent(e)) return
    e.preventDefault()
    setHint(null)
    const palette = e.dataTransfer.getData(DND_PALETTE)
    const node = e.dataTransfer.getData(DND_NODE)
    const state = useStore.getState()
    if (palette && Number(palette) === ComponentType.Section) {
      addComponent(null, createDefaultComponent(ComponentType.Section, collectDataKeys(state.template?.components)))
    } else if (palette) {
      addComponentOfType(Number(palette), undefined)
    } else if (node) {
      state.moveComponent(node, null, 'inside')
    }
  }

  if (!template) {
    return (
      <div className={cn('flex items-center justify-center text-sm text-muted-foreground', className)}>
        Muat template terlebih dahulu untuk memakai Builder.
      </div>
    )
  }

  return (
    <HintContext.Provider value={{ hint, setHint }}>
      <ExpandedContext.Provider value={{ isExpanded, toggleExpanded }}>
        <div id="question-canvas" className={cn('flex flex-col h-full min-h-0 bg-muted/15', className)}>
          {/* Header Toolbar */}
          <div className="h-13 px-4 border-b bg-card shrink-0 gap-3 flex items-center justify-between select-none">
            {/* Title & Metadata */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                <LayoutTemplate className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-xs font-bold uppercase tracking-wider truncate text-foreground">
                    {template.title || 'Question Builder'}
                  </h2>
                  <span className="text-[10px] font-mono font-bold bg-primary/10 text-primary px-1.5 py-0.2 rounded shrink-0">
                    {total} item
                  </span>
                </div>
                {currentTemplateId && (
                  <span className="font-mono text-[9px] text-muted-foreground truncate block">
                    ID: {currentTemplateId}
                  </span>
                )}
              </div>
            </div>

            {/* Center Quick Search & Expand/Collapse Toggle */}
            <div className="flex items-center gap-2 max-w-md flex-1 px-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/80 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Cari pertanyaan cepat (label, dataKey, no)..."
                  className="w-full h-8 pl-8 pr-16 text-xs bg-muted/40 border border-border rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-muted-foreground/60 shadow-2xs text-foreground"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  {isFiltering && (
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-500/20">
                      {matchingCount}
                    </span>
                  )}
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-[11px] text-muted-foreground hover:text-foreground cursor-pointer p-0.5"
                      title="Hapus pencarian"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={toggleAllExpanded}
                className="flex items-center gap-1.5 h-8 px-2.5 text-xs font-semibold rounded-lg bg-card hover:bg-muted text-foreground border border-border transition-all shadow-2xs shrink-0 cursor-pointer"
                title={allExpanded ? 'Tutup semua blok (Tampilan ringkas)' : 'Buka semua blok (Tampilan detail)'}
              >
                <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
                <span>{allExpanded ? 'Tutup Semua' : 'Buka Semua'}</span>
              </button>
            </div>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Feedback badges */}
              {moveComponentSyncStatus.status === 'syncing' && (
                <span className="text-[10px] text-primary font-medium flex items-center gap-1.5 bg-primary/10 px-2 py-1 rounded-md">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span className="truncate max-w-40">{moveComponentSyncStatus.message}</span>
                </span>
              )}
              {moveComponentSyncStatus.status === 'success' && (
                <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-1.5 bg-emerald-500/10 px-2 py-1 rounded-md">
                  <Check className="w-3 h-3" />
                  <span>{moveComponentSyncStatus.message}</span>
                </span>
              )}
              {moveComponentSyncStatus.status === 'error' && (
                <span className="text-[10px] text-destructive font-medium flex items-center gap-1.5 bg-destructive/10 px-2 py-1 rounded-md max-w-40 truncate" title={moveComponentSyncStatus.message}>
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span className="truncate">{moveComponentSyncStatus.message}</span>
                </span>
              )}

              {compileStatus === 'error' && (
                <span className="text-[10px] text-destructive font-medium flex items-center gap-1 max-w-40 truncate" title={compileError}>
                  <AlertCircle className="w-3 h-3 shrink-0" /> {compileError}
                </span>
              )}
              {compileStatus === 'success' && (
                <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                  <Check className="w-3 h-3 shrink-0" /> Synced!
                </span>
              )}

              {saveTemplateStatus === 'error' && (
                <span className="text-[10px] text-destructive font-medium flex items-center gap-1 max-w-40 truncate" title={saveTemplateMsg}>
                  <AlertCircle className="w-3 h-3 shrink-0" /> {saveTemplateMsg}
                </span>
              )}
              {saveTemplateStatus === 'success' && (
                <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                  <Check className="w-3 h-3 shrink-0" /> {saveTemplateMsg}
                </span>
              )}

              {/* Utility Button Group */}
              <div className="flex items-center rounded-lg border border-border bg-card p-0.5 shadow-2xs">
                <button
                  type="button"
                  id="builder-save-template-button"
                  onClick={handleSaveTemplate}
                  disabled={isSavingTemplate}
                  className="flex items-center gap-1.5 h-7 px-2.5 text-xs font-semibold rounded-md hover:bg-muted text-foreground transition-all cursor-pointer disabled:opacity-50"
                  title="Simpan metadata & informasi template ini ke server FASIH QD"
                >
                  {isSavingTemplate ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-500" />
                  ) : (
                    <CloudUpload className="w-3.5 h-3.5 text-sky-500" />
                  )}
                  <span>Simpan</span>
                </button>

                <div className="w-px h-4 bg-border/60 mx-0.5" />

                <button
                  type="button"
                  id="builder-sync-ids-button"
                  onClick={handleSyncIds}
                  disabled={isSyncingIds}
                  className="flex items-center gap-1.5 h-7 px-2.5 text-xs font-semibold rounded-md hover:bg-muted text-foreground transition-all cursor-pointer disabled:opacity-50"
                  title="Ambil dan hubungkan database UUID komponen dari FASIH QD untuk sinkronisasi move / reorder"
                >
                  <RefreshCw className={cn("w-3.5 h-3.5 text-indigo-500", isSyncingIds && "animate-spin")} />
                  <span>{isSyncingIds ? 'Syncing...' : 'Sync IDs'}</span>
                </button>
              </div>

              {/* Compile & Preview Button */}
              <button
                type="button"
                id="builder-compile-button"
                onClick={handleCompile}
                disabled={isCompiling}
                className={cn(
                  "flex items-center gap-1.5 h-8 px-3 text-xs font-semibold rounded-lg transition-all shadow-xs cursor-pointer",
                  isCompiling
                    ? "bg-primary/20 text-primary cursor-wait"
                    : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 shadow-indigo-500/20 shadow-sm"
                )}
                title="Kompilasi kuesioner di server FASIH QD dan reload preview terbaru"
              >
                {isCompiling ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Compiling...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Compile & Preview</span>
                  </>
                )}
              </button>

              {/* + Blok Baru Button */}
              <AddMenu parentKey={null} label="Blok Baru" sectionsOnly />
            </div>
          </div>

          {/* Active Search Result Feedback Banner */}
          {isFiltering && (
            <div className="px-4 py-2 bg-indigo-500/10 border-b border-indigo-500/20 flex items-center justify-between text-xs animate-in fade-in duration-100">
              <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-medium">
                <Search className="w-3.5 h-3.5" />
                <span>
                  Menampilkan <strong>{matchingCount}</strong> pertanyaan cocok dengan kata kunci &quot;<strong>{deferredQuery.trim()}</strong>&quot;
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[11px] text-muted-foreground hover:text-foreground font-semibold hover:underline cursor-pointer"
              >
                Tampilkan Semua Pertanyaan
              </button>
            </div>
          )}

          {/* Canvas High-Performance Virtual Scroll Area */}
          <div
            ref={parentRef}
            className="flex-1 overflow-y-auto custom-scrollbar p-4"
            onDragOver={e => { if (isDndEvent(e)) e.preventDefault() }}
            onDrop={onBackgroundDrop}
          >
            {flatItems.length === 0 ? (
              <div className="py-16 text-center space-y-2">
                <p className="text-sm font-semibold text-foreground">
                  {isFiltering ? 'Tidak ada pertanyaan yang cocok' : 'Kanvas masih kosong'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isFiltering
                    ? `Tidak ditemukan hasil yang cocok dengan "${deferredQuery.trim()}".`
                    : 'Tarik tipe pertanyaan dari panel kiri atau buat Blok Baru.'}
                </p>
                {isFiltering && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-2 px-3 py-1.5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all cursor-pointer"
                  >
                    Hapus Pencarian
                  </button>
                )}
              </div>
            ) : (
              <div
                style={{
                  height: `${virtualizer.getTotalSize()}px`,
                  width: '100%',
                  position: 'relative',
                }}
              >
                {virtualizer.getVirtualItems().map(virtualRow => {
                  const item = flatItems[virtualRow.index]
                  if (!item) return null

                  return (
                    <div
                      key={item.key}
                      data-index={virtualRow.index}
                      ref={virtualizer.measureElement}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        transform: `translateY(${virtualRow.start}px)`,
                      }}
                      className="pb-2.5"
                    >
                      {item.kind === 'section-header' && (
                        <SectionHeaderCard item={item} />
                      )}

                      {item.kind === 'question' && (
                        <QuestionCard item={item} />
                      )}

                      {item.kind === 'empty-container' && (
                        <div
                          style={{ marginLeft: `${Math.max(0, item.depth * 14)}px` }}
                          className="text-[11px] text-muted-foreground/80 italic py-2 px-3 rounded-lg border border-dashed text-center bg-muted/10"
                        >
                          Container masih kosong — klik Tambah Komponen atau seret tipe dari palette.
                        </div>
                      )}

                      {item.kind === 'section-footer' && (
                        <div
                          style={{ marginLeft: `${Math.max(0, item.depth * 14)}px` }}
                          className="pt-1.5 pb-1 flex items-center justify-between border-t border-dashed border-border/60"
                        >
                          <span className="text-[10px] text-muted-foreground font-medium">
                            Selesai pertanyaan di {stripHtml(item.comp.label) || 'Blok ini'}
                          </span>
                          <AddMenu parentKey={item.parentKey} label="Tambah Pertanyaan ke Blok Ini" />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </ExpandedContext.Provider>
    </HintContext.Provider>
  )
}
