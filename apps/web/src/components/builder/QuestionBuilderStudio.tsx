import React, { useState, useEffect, useRef } from 'react'
import { ComponentPalette } from './ComponentPalette'
import { QuestionCanvas } from './QuestionCanvas'
import { ComponentPropertyEditor } from '../ComponentPropertyEditor'
import { useStore, type Component, type TestFunction } from '../../store/useStore'
import { getTypeMeta, ComponentType, PALETTE_ITEMS, PALETTE_GROUPS } from '../../lib/componentCatalog'
import { normalizeRows, countChildren } from '../../lib/templateTree'
import { stripHtml, cn } from '../../lib/utils'
import { RichLabel } from './RichLabel'
import {
  Settings2, Code, ShieldCheck, CloudUpload,
  Check, AlertCircle, Loader2, X, Plus, Trash2,
  Asterisk, Tag, HelpCircle, Copy, FileJson,
  ChevronDown, ArrowUp, ArrowDown, Sparkles,
  FileInput, CheckCircle2, RefreshCw, KeyRound,
  Braces, Text, Hash, FileCode, LayoutList
} from 'lucide-react'
import Editor from '@monaco-editor/react'

/**
 * Dedicated Full-Page Visual Question Builder Studio.
 * Clean 3-panel IDE layout:
 * [ Component Palette (Left) ] | [ Visual Canvas (Center) ] | [ Property Inspector (Right) ]
 */
export function QuestionBuilderStudio() {
  const selectedDataKey = useStore(s => s.selectedDataKey)
  const setSelectedDataKey = useStore(s => s.setSelectedDataKey)
  const componentMap = useStore(s => s.componentMap)
  const template = useStore(s => s.template)
  const validation = useStore(s => s.validation)
  const updateComponent = useStore(s => s.updateComponent)
  const updateValidation = useStore(s => s.updateValidation)
  const saveComponentToServer = useStore(s => s.saveComponentToServer)
  const duplicateComponent = useStore(s => s.duplicateComponent)
  const removeComponent = useStore(s => s.removeComponent)
  const bearerToken = useStore(s => s.bearerToken)

  const selectedComp = selectedDataKey ? componentMap[selectedDataKey] || null : null

  const rootComponents = normalizeRows(template?.components).flat()
  const sections = rootComponents.filter(c => c.type === ComponentType.Section)

  return (
    <div className="flex-1 flex min-w-0 h-full overflow-hidden bg-background">
      {/* 1. Left Panel: Component Toolbox */}
      <div className="w-64 shrink-0 h-full border-r bg-card flex flex-col">
        <ComponentPalette className="border-r-0" />
      </div>

      {/* 2. Center Panel: Visual Canvas Workspace */}
      <div className="flex-1 min-w-0 h-full flex flex-col bg-muted/10 overflow-hidden">
        <QuestionCanvas className="h-full border-0" />
      </div>

      {/* 3. Right Panel: Dedicated Docked Property Inspector */}
      <div className="w-96 xl:w-104 shrink-0 h-full border-l bg-card flex flex-col overflow-hidden shadow-xs">
        {selectedComp ? (
          <ComponentPropertyEditor onClose={() => setSelectedDataKey(null)} className="h-full border-0" />
        ) : (
          /* Empty Inspector State: Template Overview & Quick Section Navigator */
          <div className="flex-1 overflow-y-auto divide-y divide-border/60">
            {/* Header & Stats */}
            <div className="p-4 bg-muted/20 space-y-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/20">
                  <LayoutList className="w-4.5 h-4.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold text-foreground truncate">Ringkasan Instrumen</h4>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {template?.name || template?.title || 'Kuesioner FASIH'}
                  </p>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-2 pt-1 font-mono">
                <div className="p-2 rounded-md border border-border bg-card text-center">
                  <span className="block text-[11px] font-sans text-muted-foreground">Blok</span>
                  <span className="text-sm font-semibold text-foreground">{sections.length}</span>
                </div>
                <div className="p-2 rounded-md border border-border bg-card text-center">
                  <span className="block text-[11px] font-sans text-muted-foreground">Komponen</span>
                  <span className="text-sm font-semibold text-foreground">{Object.keys(componentMap).length}</span>
                </div>
                <div className="p-2 rounded-md border border-border bg-card text-center">
                  <span className="block text-[11px] font-sans text-muted-foreground">Validasi</span>
                  <span className="text-sm font-semibold text-foreground">{Object.keys(validation || {}).length}</span>
                </div>
              </div>
            </div>

            {/* Quick Section Jump Navigator */}
            <div className="p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-foreground uppercase tracking-wider">
                  Daftar Blok ({sections.length})
                </span>
                <span className="text-[10px] text-muted-foreground">Klik untuk loncat</span>
              </div>

              {sections.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground text-xs space-y-1">
                  <p className="font-medium text-foreground">Belum ada Blok di kanvas</p>
                  <p className="text-[11px]">Tarik komponen "Section / Blok" dari palet kiri untuk memulai.</p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  {sections.map((sec, idx) => {
                    const childrenCount = countChildren(sec)
                    return (
                      <button
                        key={sec.dataKey || idx}
                        type="button"
                        onClick={() => {
                          setSelectedDataKey(sec.dataKey)
                          document.getElementById(`card-${sec.dataKey}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' })
                        }}
                        className="w-full text-left p-2.5 rounded-xl border border-border/80 hover:border-indigo-500/50 bg-card hover:bg-indigo-500/5 transition flex items-center justify-between gap-2.5 group cursor-pointer shadow-2xs"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 px-1.5 py-0.2 rounded bg-indigo-500/10 tracking-wider border border-indigo-500/20">
                              BLOK {idx + 1}
                            </span>
                            <span className="text-[10px] font-mono text-muted-foreground truncate">
                              #{sec.dataKey}
                            </span>
                          </div>
                          <RichLabel
                            html={sec.label}
                            fallback={`Blok ${idx + 1}`}
                            clamp={1}
                            as="p"
                            className="text-xs font-semibold text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                          />
                        </div>
                        <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                          {childrenCount} item
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Guidance Footer */}
            <div className="p-4 bg-muted/10 text-muted-foreground flex items-start gap-2.5">
              <Settings2 className="w-4 h-4 shrink-0 text-muted-foreground/70 mt-0.5" />
              <p className="text-[11px] leading-relaxed">
                Pilih kartu pertanyaan di kanvas atau pilih salah satu blok di atas untuk mengonfigurasi properti, opsi pilihan, formula ekspresi, dan aturan validasi.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
