import React, { useMemo, useState, useEffect } from 'react'
import { useStore, Component } from '../store/useStore'
import {
  Search, ChevronRight, ChevronDown, Layers,
  Layout, Type, CheckSquare, List, Hash,
  Calendar, Clock as ClockIcon, Image, File, MapPin,
  CheckCircle2, Radio as RadioIcon, ToggleLeft,
  Menu, FileDigit, Code2, PenLine, Star,
  Database, ClipboardList, FileJson, ShieldCheck, Fingerprint
} from 'lucide-react'
import { cn, stripHtml } from '../lib/utils'

const TYPE_ICONS: Record<number, any> = {
  // layout
  1: Layout,        // Section
  3: Code2,         // HTML
  10: Layout,       // Group
  
  // nested
  2: Layers,        // Nested
  5: Layers,        // NestedChild
  
  // misc
  4: FileDigit,     // Variable
  18: Menu,         // RangeSlider
  33: MapPin,       // GPS
  34: File,         // CSV
  35: ClockIcon,    // Now
  36: PenLine,      // Signature
  37: Menu,         // Unit
  
  // text input
  19: Type,         // URL
  20: Type,         // Currency
  24: Type,         // Masking
  25: Type,         // Text
  30: Type,         // TextArea
  31: Type,         // Email
  
  // number input
  28: Hash,         // Number
  38: Hash,         // Decimal
  
  // options - single options
  26: RadioIcon,    // Radio
  27: List,         // Select
  40: Star,         // Rating
  
  // options - multi options
  21: List,         // ListTextInputRepeat
  23: List,         // MultiSelect
  22: List,         // ListSelectInputRepeat
  29: CheckSquare,  // Checkbox
  
  // boolean
  16: CheckCircle2, // SingleCheck
  17: ToggleLeft,   // Switch
  
  // file
  32: Image,        // Photo
  39: File,         // File
  
  // time
  11: Calendar,     // Date
  12: Calendar,     // DateTime
  13: ClockIcon,    // Time
  14: Calendar,     // Month
  15: Calendar,     // Week
};

const ComponentTreeItem = React.memo(({ 
  comp, 
  depth = 0
}: { 
  comp: Component, 
  depth?: number
}) => {
  const isSelected = useStore(state => state.selectedDataKey === comp.dataKey)
  const selectedDataKey = useStore(state => state.selectedDataKey)
  const setSelectedDataKey = useStore(state => state.setSelectedDataKey)
  const itemRef = React.useRef<HTMLButtonElement>(null)
  
  const hasChildren = useMemo(() => {
    return Array.isArray(comp.components) && comp.components.length > 0;
  }, [comp.components]);
  
  const cleanLabel = useMemo(() => stripHtml(comp.label || 'No Label'), [comp.label])
  const isSection = comp.type === 1 || comp.type === 10 || comp.type === 2 || comp.type === 5

  const [isOpen, setIsOpen] = useState(depth < 1)
  
  const containsSelected = useStore(state => state.selectedPath.has(comp.dataKey))

  useEffect(() => {
    if (isSelected || containsSelected) {
      setIsOpen(true)
    }
  }, [isSelected, containsSelected])

  useEffect(() => {
    if (isSelected && itemRef.current) {
      itemRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center',
        inline: 'nearest' 
      })
    }
  }, [isSelected])

  const Icon = TYPE_ICONS[comp.type] || Layers;

  return (
    <div className="flex flex-col">
      <button
        ref={itemRef}
        onClick={() => {
          setSelectedDataKey(comp.dataKey)
          if (hasChildren) setIsOpen(!isOpen)
        }}
        onDoubleClick={() => {
          if (hasChildren) setIsOpen(!isOpen)
        }}
        className={cn(
          "group flex items-center gap-2 px-2 py-1.5 transition-all outline-none w-full relative",
          isSelected 
            ? "bg-primary/10 text-primary border-l-2 border-primary rounded-r-md" 
            : "hover:bg-muted/60 text-muted-foreground hover:text-foreground rounded-sm",
          isSection && depth === 0 && !isSelected ? "text-primary font-bold bg-primary/[0.03] mt-2 mb-1" : "",
          isSelected && "animate-in fade-in zoom-in-95 duration-300"
        )}
        style={{ paddingLeft: `${(depth * 16) + 12}px` }}
      >
        {isSelected && (
          <div className="absolute inset-0 bg-primary/5 pointer-events-none rounded-r-md animate-pulse" />
        )}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="w-4 h-4 flex items-center justify-center shrink-0">
            {hasChildren ? (
              <div 
                className={cn(
                  "p-0.5 rounded-sm hover:bg-muted-foreground/20 transition-colors",
                  isOpen ? "text-primary" : "text-muted-foreground"
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(!isOpen);
                }}
              >
                {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </div>
            ) : (
              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />
            )}
          </div>
          
          <Icon className={cn(
            "shrink-0 transition-colors", 
            isSection ? "w-4 h-4" : "w-3.5 h-3.5",
            isSelected ? "text-primary" : (hasChildren ? "text-primary/70" : "text-muted-foreground/60")
          )} />
          
          <div className="flex flex-col min-w-0 flex-1 text-left">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className={cn(
                "truncate leading-tight",
                isSection ? "text-[11px] uppercase tracking-wide font-bold" : "text-[11px] font-medium",
                isSelected ? "text-primary" : (hasChildren ? "text-foreground" : "text-muted-foreground")
              )}>
                {cleanLabel}
              </span>
              {comp.type === 2 && (
                <span className="text-[8px] bg-primary/10 text-primary px-1 rounded-sm font-bold shrink-0">NESTED</span>
              )}
            </div>
            <span className={cn(
              "text-[9px] font-mono truncate leading-none mt-0.5 opacity-60",
              isSelected ? "text-primary/80" : ""
            )}>
              {comp.dataKey}
            </span>
          </div>
        </div>
      </button>

      {hasChildren && isOpen && (
        <div className="flex flex-col relative">
          <div 
            className="absolute left-0 top-0 bottom-0 w-px bg-border/40 group-hover:bg-primary/20 transition-colors" 
            style={{ left: `${(depth * 16) + 20}px`, zIndex: 1 }} 
          />
          
          <div className="flex flex-col">
            {Array.isArray(comp.components) && comp.components.map((group: any, gIdx: number) => {
              if (!group) return null;
              const components = Array.isArray(group) ? group : [group];
              return (
                <React.Fragment key={gIdx}>
                  {components.map((child, cIdx) => (
                    child && (
                      <ComponentTreeItem 
                        key={child.dataKey || `${gIdx}-${cIdx}`} 
                        comp={child} 
                        depth={depth + 1} 
                      />
                    )
                  ))}
                </React.Fragment>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
})

export const Sidebar = () => {
  // Granular selectors — each only re-renders Sidebar when its specific slice changes
  const template = useStore(s => s.template)
  const preset = useStore(s => s.preset)
  const response = useStore(s => s.response)
  const principal = useStore(s => s.principal)
  const sidebarMode = useStore(s => s.sidebarMode)
  const setSidebarMode = useStore(s => s.setSidebarMode)
  const setIsPrincipalsEditorOpen = useStore(s => s.setIsPrincipalsEditorOpen)
  const setSelectedDataKey = useStore(s => s.setSelectedDataKey)
  const componentMap = useStore(s => s.componentMap)
  const setTemplate = useStore(s => s.setTemplate)
  const setValidation = useStore(s => s.setValidation)
  const setPreset = useStore(s => s.setPreset)
  const setResponse = useStore(s => s.setResponse)
  
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 200)
    return () => clearTimeout(timer)
  }, [searchTerm])
  const searchRef = React.useRef<HTMLDivElement>(null)

  const dataList = useMemo(() => {
    if (sidebarMode === 'presets') return preset?.predata || []
    if (sidebarMode === 'responses') return response?.answers || []
    return []
  }, [sidebarMode, preset, response])

  const searchResults = useMemo(() => {
    if (sidebarMode !== 'components' || debouncedSearchTerm.length < 2) return []
    const lowerSearch = debouncedSearchTerm.toLowerCase()
    return Object.values(componentMap)
      .filter(c => 
        (c.label && c.label.toLowerCase().includes(lowerSearch)) || 
        (c.dataKey && c.dataKey.toLowerCase().includes(lowerSearch))
      )
      .slice(0, 50)
  }, [debouncedSearchTerm, componentMap, sidebarMode])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchTerm('')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchTerm('')
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  if (!template) return null

  return (
    <div className="w-full border-r bg-card flex flex-col h-full shrink-0">
      <div className="grid grid-cols-3 border-b bg-muted/30 divide-x divide-y divide-border/30">
        {[
          { id: 'components', icon: Layers, label: 'Tree' },
          { id: 'template', icon: FileJson, label: 'Template' },
          { id: 'validation', icon: ShieldCheck, label: 'Validation' },
          { id: 'presets', icon: Database, label: 'Presets' },
          { id: 'responses', icon: ClipboardList, label: 'Response' },
          { id: 'principals', icon: Fingerprint, label: 'Principals' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSidebarMode(tab.id as any)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-2.5 text-[9px] font-black uppercase tracking-widest transition-all relative",
              sidebarMode === tab.id 
                ? "bg-background text-primary font-bold shadow-[inset_0_-2px_0_0_currentColor]" 
                : "text-muted-foreground/60 hover:text-muted-foreground hover:bg-muted/50"
            )}
          >
            <tab.icon className={cn("w-3.5 h-3.5", sidebarMode === tab.id ? "animate-in zoom-in duration-300 text-primary" : "")} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-4 border-b space-y-4">
        <div ref={searchRef} className="relative group/search">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={sidebarMode === 'components' ? "Search components..." : "Search data keys..."}
            className="w-full pl-9 pr-3 py-2 text-xs bg-background border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 top-2.5 text-muted-foreground hover:text-foreground text-[10px] font-bold"
            >
              ESC
            </button>
          )}

          {sidebarMode === 'components' && searchTerm.length >= 2 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-card border rounded-md shadow-xl z-50 max-h-[400px] overflow-y-auto custom-scrollbar animate-in slide-in-from-top-2 duration-200">
              <div className="p-1">
                {searchResults.length === 0 && debouncedSearchTerm === searchTerm ? (
                  <div className="p-4 text-center text-xs text-muted-foreground">No components found</div>
                ) : searchResults.map((result) => (
                    <button
                      key={result.dataKey}
                      className="w-full flex flex-col items-start px-3 py-2 hover:bg-primary/5 rounded-sm transition-colors text-left border-b border-border/20 last:border-0 group/item"
                      onClick={() => {
                        setSelectedDataKey(result.dataKey)
                        setSearchTerm('')
                      }}
                    >
                      <div className="flex items-center gap-2 w-full">
                        <div className="w-4 h-4 rounded-sm bg-muted flex items-center justify-center shrink-0">
                          {React.createElement(TYPE_ICONS[result.type] || Layers, { className: "w-3 h-3 text-muted-foreground group-hover/item:text-primary transition-colors" })}
                        </div>
                        <span className="text-xs font-semibold text-foreground truncate flex-1">
                          {stripHtml(result.label || 'No Label')}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-muted-foreground pl-6 truncate w-full">
                        {result.dataKey}
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="p-2 space-y-px">
          {sidebarMode === 'components' ? (
            Array.isArray(template.components) && template.components.map((group: any, idx: number) => {
              const components = Array.isArray(group) ? group : [group];
              return (
                <div key={idx} className={cn("space-y-px", idx > 0 && "mt-4 pt-4 border-t border-dashed")}>
                  {components.map((comp, cIdx) => (
                    comp && (
                      <ComponentTreeItem
                        key={comp.dataKey || `${idx}-${cIdx}`}
                        comp={comp}
                      />
                    )
                  ))}
                </div>
              )
            })
          ) : sidebarMode === 'principals' ? (
            <div className="p-2 space-y-4 animate-in fade-in duration-300">
              <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl space-y-3 relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-primary/5 rounded-full blur-xl animate-pulse" />
                <div className="flex items-center gap-2">
                  <Fingerprint className="w-4 h-4 text-primary shrink-0" />
                  <h3 className="text-xs font-black uppercase tracking-wider text-foreground">Principals Configuration</h3>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Principals define authorization roles and metadata passed to the rendering engine.
                </p>
                <button 
                  onClick={() => setIsPrincipalsEditorOpen(true)}
                  className="w-full py-2.5 bg-primary text-primary-foreground hover:bg-primary/95 rounded-xl text-[10px] font-extrabold transition-all active:scale-95 shadow-md"
                >
                  EDIT JSON CONFIG
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground/80">Active Principals Table</span>
                  <span className="text-[9px] font-semibold text-muted-foreground/60 font-mono">
                    {(principal?.principals?.length || 0)} entries
                  </span>
                </div>
                
                {(!principal || !principal.principals || principal.principals.length === 0) ? (
                  <div className="p-8 text-center border border-dashed border-border/60 rounded-xl text-[10px] text-muted-foreground">
                    No active principals found.
                  </div>
                ) : (
                  <div className="border border-border/50 rounded-xl overflow-hidden bg-card/30 shadow-inner">
                    <div className="max-h-[360px] overflow-y-auto overflow-x-auto custom-scrollbar">
                      <table className="w-full text-left border-collapse text-[10px]">
                        <thead>
                          <tr className="bg-muted/30 border-b border-border/40 text-muted-foreground font-black uppercase tracking-widest text-[8px]">
                            <th className="py-2 px-3">Key / Column</th>
                            <th className="py-2 px-2 text-center">Lvl</th>
                            <th className="py-2 px-3">Value</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/20 font-mono text-[9px]">
                          {principal.principals.map((p, idx) => (
                            <tr key={idx} className="hover:bg-muted/20 transition-colors">
                              <td className="py-2 px-3 font-semibold text-foreground/80 max-w-[90px] truncate">
                                <div className="truncate font-sans font-bold text-foreground text-[10px]" title={p.dataKey}>{p.dataKey}</div>
                                <div className="text-[8px] text-muted-foreground truncate" title={p.columnName}>{p.columnName || '-'}</div>
                              </td>
                              <td className="py-2 px-2 text-center">
                                <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded text-[8px] font-bold">{p.principal}</span>
                              </td>
                              <td className="py-2 px-3 text-foreground truncate max-w-[100px]" title={typeof p.answer === 'object' ? JSON.stringify(p.answer) : String(p.answer)}>
                                {typeof p.answer === 'object' ? JSON.stringify(p.answer) : String(p.answer ?? '')}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-2 space-y-4">
              <div className="p-6 bg-primary/5 border border-primary/10 rounded-[2rem] space-y-4 relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
                
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
                  {sidebarMode === 'template' ? <FileJson className="w-6 h-6" /> : sidebarMode === 'validation' ? <ShieldCheck className="w-6 h-6" /> : sidebarMode === 'presets' ? <Database className="w-6 h-6" /> : <ClipboardList className="w-6 h-6" />}
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-sm font-black capitalize tracking-tight">{sidebarMode} Configuration</h3>
                  <p className="text-[10px] text-muted-foreground leading-relaxed">
                    {sidebarMode === 'template' 
                      ? "Directly edit the JSON structure of your form. This includes all components, labels, and root settings."
                      : sidebarMode === 'validation'
                      ? "Define logic-based validation rules. You can use JavaScript expressions to validate user input."
                      : `Manage the ${sidebarMode} data. This JSON object is passed directly to the Fasih Engine.`
                    }
                  </p>
                </div>

                <div className="pt-2 space-y-2">
                  <div className="flex items-center gap-2 px-3 py-2 bg-background/50 rounded-xl border border-border/50 text-[9px] text-muted-foreground font-mono">
                    <div className="w-1 h-1 bg-green-500 rounded-full animate-ping" />
                    FULL EDITOR ACTIVE
                  </div>
                  
                  <p className="text-[9px] text-muted-foreground italic px-1">
                    * Changes are saved automatically to your browser's local storage.
                  </p>
                </div>
              </div>
              
              <div className="px-2">
                <button 
                  onClick={() => {
                    // Just to ensure it's "open" if they closed the modal somehow
                    setSidebarMode(sidebarMode)
                  }}
                  className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-[10px] font-bold transition-all active:scale-95 shadow-lg border border-zinc-800"
                >
                  FOCUS EDITOR
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
