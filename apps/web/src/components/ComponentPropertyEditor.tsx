import React, { useState, useEffect, useMemo, useRef } from 'react'
import { useStore, type Component, type TestFunction } from '../store/useStore'
import { getTypeMeta, ComponentType, PALETTE_ITEMS, PALETTE_GROUPS } from '../lib/componentCatalog'
import { cn } from '../lib/utils'
import {
  Settings2, Code, ShieldCheck, Database, Copy, Check, Plus, Trash2,
  ChevronDown, ArrowUp, ArrowDown, Layers, Type, Hash, Calendar,
  FileText, Sparkles, AlertCircle, HelpCircle, Asterisk,
  FileJson, SlidersHorizontal, DollarSign, X, ExternalLink,
  Table, RefreshCw, KeyRound, CheckCircle2, FileCode, Clock,
  UploadCloud, MapPin, PenTool, ToggleLeft, AlignLeft, Info
} from 'lucide-react'
import Editor from '@monaco-editor/react'

type TabId = 'general' | 'settings' | 'logic' | 'validation' | 'data' | 'raw'

interface ComponentPropertyEditorProps {
  onClose?: () => void
  className?: string
}

export const ComponentPropertyEditor: React.FC<ComponentPropertyEditorProps> = ({
  onClose,
  className
}) => {
  const selectedDataKey = useStore(s => s.selectedDataKey)
  const setSelectedDataKey = useStore(s => s.setSelectedDataKey)
  const componentMap = useStore(s => s.componentMap)
  const validation = useStore(s => s.validation)
  const updateComponent = useStore(s => s.updateComponent)
  const updateValidation = useStore(s => s.updateValidation)
  const bearerToken = useStore(s => s.bearerToken)
  const saveComponentToServer = useStore(s => s.saveComponentToServer)

  const selectedComp = useMemo(() => {
    if (!selectedDataKey || !componentMap) return null
    return componentMap[selectedDataKey] || null
  }, [componentMap, selectedDataKey])

  // Active Tab
  const [activeTab, setActiveTab] = useState<TabId>('general')
  const [copiedKey, setCopiedKey] = useState(false)
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false)
  const [isBulkOptionsOpen, setIsBulkOptionsOpen] = useState(false)
  const [bulkOptionsText, setBulkOptionsText] = useState('')
  const [isSavingServer, setIsSavingServer] = useState(false)
  const [serverMsg, setServerMsg] = useState<{ text: string; ok: boolean } | null>(null)

  // Local draft for raw JSON Monaco tab
  const [rawJsonDraft, setRawJsonDraft] = useState('')
  const [rawJsonError, setRawJsonError] = useState<string | null>(null)
  const [isJsonDirty, setIsJsonDirty] = useState(false)

  // Validation rules for current component
  const currentTestFunction = useMemo(() => {
    if (!validation || !selectedDataKey) return null
    return (
      validation.testFunctions?.find((tf: TestFunction) => tf.dataKey === selectedDataKey) || {
        dataKey: selectedDataKey,
        componentValidation: [selectedDataKey],
        validations: []
      }
    )
  }, [validation, selectedDataKey])

  // Keep Raw JSON in sync when selectedComp changes externally
  useEffect(() => {
    if (selectedComp) {
      setRawJsonDraft(JSON.stringify(selectedComp, null, 2))
      setRawJsonError(null)
      setIsJsonDirty(false)
    }
  }, [selectedComp?.dataKey])

  if (!selectedDataKey || !selectedComp) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-8 bg-muted/10 h-full">
        <Settings2 className="w-12 h-12 mb-4 opacity-20" />
        <p className="font-semibold text-sm">Tidak ada komponen yang dipilih</p>
        <p className="text-xs text-muted-foreground/70 mt-1">Pilih pertanyaan di kanvas atau formulir untuk mengedit properti</p>
      </div>
    )
  }

  const meta = getTypeMeta(selectedComp.type)
  const CompIcon = meta?.icon || Settings2

  // Universal field updater
  const handleFieldChange = (field: string, value: any) => {
    if (!selectedDataKey) return
    updateComponent(selectedDataKey, { [field]: value })
  }

  // Switch component type
  const handleChangeType = (newType: number) => {
    if (!selectedDataKey || !selectedComp) return
    const isNewTypeChoice = [
      ComponentType.Radio, ComponentType.Select, ComponentType.Checkbox, ComponentType.MultiSelect
    ].includes(newType as any)

    const updates: Partial<Component> = {
      type: newType,
      questionTypeId: newType,
    }

    if (isNewTypeChoice && (!Array.isArray(selectedComp.options) || selectedComp.options.length === 0)) {
      updates.options = [
        { label: 'Ya', value: '1', description: '', open: false },
        { label: 'Tidak', value: '2', description: '', open: false },
      ]
      updates.typeOption = 1
    }

    updateComponent(selectedDataKey, updates)
    setIsTypeDropdownOpen(false)
  }

  // Copy DataKey helper
  const handleCopyDataKey = () => {
    navigator.clipboard.writeText(selectedComp.dataKey)
    setCopiedKey(true)
    setTimeout(() => setCopiedKey(false), 2000)
  }

  // Sanitize answer & defaultValue display to prevent [object Object]
  const getDisplayAnswer = (val: any): string => {
    if (val === undefined || val === null) return ''
    if (typeof val === 'string') return val
    if (typeof val === 'number' || typeof val === 'boolean') return String(val)
    if (Array.isArray(val)) {
      return val
        .map(item => (typeof item === 'object' && item !== null ? item.value ?? item.label ?? '' : String(item)))
        .filter(Boolean)
        .join(', ')
    }
    if (typeof val === 'object') {
      return String(val.value ?? val.label ?? '')
    }
    return String(val)
  }

  // Options Handlers
  const currentOptions = Array.isArray(selectedComp.options) ? selectedComp.options : []

  const handleUpdateOption = (index: number, patch: Record<string, any>) => {
    const next = [...currentOptions]
    next[index] = { ...next[index], ...patch }
    handleFieldChange('options', next)
  }

  const handleAddOption = () => {
    const nextVal = String(currentOptions.length + 1)
    const next = [
      ...currentOptions,
      { label: `Pilihan ${nextVal}`, value: nextVal, open: false, disable: false }
    ]
    handleFieldChange('options', next)
  }

  const handleDeleteOption = (index: number) => {
    const next = currentOptions.filter((_, i) => i !== index)
    handleFieldChange('options', next)
  }

  const handleMoveOption = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1
    if (targetIdx < 0 || targetIdx >= currentOptions.length) return
    const next = [...currentOptions]
    const temp = next[index]
    next[index] = next[targetIdx]
    next[targetIdx] = temp
    handleFieldChange('options', next)
  }

  const handleApplyPresetOptions = (preset: 'yesno' | 'gender' | 'likert5' | 'education') => {
    let opts: any[] = []
    if (preset === 'yesno') {
      opts = [
        { label: '1. Ya', value: '1', open: false },
        { label: '2. Tidak', value: '2', open: false }
      ]
    } else if (preset === 'gender') {
      opts = [
        { label: '1. Laki-laki', value: '1', open: false },
        { label: '2. Perempuan', value: '2', open: false }
      ]
    } else if (preset === 'likert5') {
      opts = [
        { label: '1. Sangat Tidak Setuju', value: '1', open: false },
        { label: '2. Tidak Setuju', value: '2', open: false },
        { label: '3. Netral / Cukup', value: '3', open: false },
        { label: '4. Setuju', value: '4', open: false },
        { label: '5. Sangat Setuju', value: '5', open: false }
      ]
    } else if (preset === 'education') {
      opts = [
        { label: '1. Tidak/Belum Sekolah', value: '1', open: false },
        { label: '2. SD / Sederajat', value: '2', open: false },
        { label: '3. SMP / Sederajat', value: '3', open: false },
        { label: '4. SMA / Sederajat', value: '4', open: false },
        { label: '5. Perguruan Tinggi', value: '5', open: false }
      ]
    }
    handleFieldChange('options', opts)
  }

  const handleApplyBulkOptions = () => {
    const lines = bulkOptionsText.split('\n').map(l => l.trim()).filter(Boolean)
    const parsed = lines.map((line, idx) => {
      const match = line.match(/^(\d+|[a-zA-Z]+)[\s:.\-]+(.*)$/)
      if (match) {
        return { value: match[1].trim(), label: match[2].trim(), open: false }
      }
      return { value: String(idx + 1), label: line, open: false }
    })
    if (parsed.length > 0) {
      handleFieldChange('options', parsed)
      setIsBulkOptionsOpen(false)
      setBulkOptionsText('')
    }
  }

  // Validation Handlers
  const handleAddValidationRule = (presetType?: string) => {
    let initialTest = ''
    let initialMsg = 'Data tidak valid'
    let initialType = 2

    if (presetType === 'required') {
      initialTest = `answer !== '' && answer !== null && answer !== undefined`
      initialMsg = `${selectedComp.label || 'Pertanyaan'} wajib diisi`
    } else if (presetType === 'positive') {
      initialTest = `Number(answer) > 0`
      initialMsg = 'Nilai harus lebih besar dari 0'
    } else if (presetType === 'email') {
      initialTest = `/^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$/.test(String(answer))`
      initialMsg = 'Format email tidak valid'
    } else {
      initialTest = `// Masukkan kondisi validasi (return true jika lolos)\nBoolean(answer)`
    }

    const currentRules = currentTestFunction?.validations || []
    const updatedRules = [
      ...currentRules,
      { test: initialTest, message: initialMsg, type: initialType }
    ]

    const updatedTF: TestFunction = {
      dataKey: selectedDataKey,
      componentValidation: [selectedDataKey],
      validations: updatedRules
    }

    updateValidation(selectedDataKey, updatedTF)
    handleFieldChange('validations', updatedRules)
  }

  const handleUpdateValidationRule = (index: number, patch: Record<string, any>) => {
    if (!currentTestFunction) return
    const updatedRules = [...(currentTestFunction.validations || [])]
    updatedRules[index] = { ...updatedRules[index], ...patch }

    const updatedTF: TestFunction = {
      ...currentTestFunction,
      validations: updatedRules
    }

    updateValidation(selectedDataKey, updatedTF)
    handleFieldChange('validations', updatedRules)
  }

  const handleDeleteValidationRule = (index: number) => {
    if (!currentTestFunction) return
    const updatedRules = (currentTestFunction.validations || []).filter((_: any, i: number) => i !== index)
    const updatedTF: TestFunction = {
      ...currentTestFunction,
      validations: updatedRules
    }
    updateValidation(selectedDataKey, updatedTF)
    handleFieldChange('validations', updatedRules)
  }

  // Save to Server Handler
  const handleSaveToServer = async () => {
    if (!selectedDataKey || !bearerToken) return
    setIsSavingServer(true)
    setServerMsg(null)
    try {
      await saveComponentToServer(selectedDataKey)
      setServerMsg({ text: 'Tersimpan ke FASIH QD Server', ok: true })
    } catch (err: any) {
      setServerMsg({ text: err.message || 'Gagal menyimpan ke server', ok: false })
    } finally {
      setIsSavingServer(false)
      setTimeout(() => setServerMsg(null), 4000)
    }
  }

  // Raw JSON Save Handler
  const handleApplyRawJson = () => {
    try {
      const parsed = JSON.parse(rawJsonDraft)
      setRawJsonError(null)
      updateComponent(selectedDataKey, parsed)
      setIsJsonDirty(false)
    } catch (e: any) {
      setRawJsonError(e.message)
    }
  }

  // Check category of component
  const isChoice = [
    ComponentType.Radio, ComponentType.Select, ComponentType.Checkbox, ComponentType.MultiSelect,
    ComponentType.ListSelectRepeat, ComponentType.SingleCheck, ComponentType.Toggle, 40
  ].includes(selectedComp.type as any)

  const isText = [
    ComponentType.Text, ComponentType.TextArea, ComponentType.Email, ComponentType.Url,
    ComponentType.Masking, 19, 24, 25, 30, 31
  ].includes(selectedComp.type as any)

  const isNumeric = [
    ComponentType.Number, ComponentType.Decimal, ComponentType.Currency, ComponentType.RangeSlider,
    ComponentType.Unit, 18, 20, 28, 37, 38
  ].includes(selectedComp.type as any)

  const isDateTime = [
    ComponentType.Date, ComponentType.DateTimeLocal, ComponentType.Time, ComponentType.Month,
    ComponentType.Week, ComponentType.Now, 10, 11, 12, 13, 14, 15, 35
  ].includes(selectedComp.type as any)

  const isMedia = [
    ComponentType.Photo, ComponentType.Signature, 32, 36, 39
  ].includes(selectedComp.type as any)

  const isCalculated = [
    ComponentType.Variable, ComponentType.Action, 4, 6
  ].includes(selectedComp.type as any)

  const isContainer = [
    ComponentType.Section, ComponentType.Group, ComponentType.Nested, ComponentType.NestedChild,
    1, 2, 3, 5, 7, 10
  ].includes(selectedComp.type as any)

  const validationCount = currentTestFunction?.validations?.length || 0

  return (
    <div className={cn("flex flex-col h-full bg-card text-foreground overflow-hidden select-text", className)}>
      {/* 1. Header Toolbar */}
      <div className={cn(
        "border-b bg-card px-4 py-3 shrink-0 flex items-center justify-between gap-3 border-l-4 transition-colors select-none",
        meta?.theme?.borderAccent || "border-l-primary"
      )}>
        <div className="flex items-center gap-2.5 min-w-0">
          <div className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-transform shadow-2xs",
            meta?.theme?.bg,
            meta?.theme?.text,
            meta?.theme?.border
          )}>
            <CompIcon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xs truncate text-foreground">{meta?.name || `Komponen #${selectedComp.type}`}</span>
              <span className={cn(
                "text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border",
                meta?.theme?.badge || "bg-muted text-muted-foreground border-border/60"
              )}>
                #{selectedComp.type}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <button
                type="button"
                onClick={handleCopyDataKey}
                className="text-[10px] font-mono text-muted-foreground hover:text-foreground flex items-center gap-1 group transition-colors cursor-pointer"
                title="Klik untuk salin DataKey"
              >
                <span className="font-semibold text-primary/90 group-hover:text-primary">{selectedComp.dataKey}</span>
                {copiedKey ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-2.5 h-2.5 opacity-50" />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {bearerToken && (
            <button
              type="button"
              onClick={handleSaveToServer}
              disabled={isSavingServer}
              className="h-7 px-2.5 rounded-md text-[11px] font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all flex items-center gap-1 shadow-xs disabled:opacity-50 cursor-pointer"
              title="Simpan komponen langsung ke server FASIH QD"
            >
              {isSavingServer ? (
                <RefreshCw className="w-3 h-3 animate-spin" />
              ) : (
                <UploadCloud className="w-3 h-3" />
              )}
              <span className="hidden sm:inline">Simpan Server</span>
            </button>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              title="Tutup Panel Inspector"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {serverMsg && (
        <div className={cn(
          "px-4 py-1.5 text-xs font-medium flex items-center gap-2 border-b animate-in fade-in duration-150",
          serverMsg.ok ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-destructive/10 text-destructive border-destructive/20"
        )}>
          {serverMsg.ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
          <span>{serverMsg.text}</span>
        </div>
      )}

      {/* 2. Navigation Pill Tabs */}
      <div className="flex border-b bg-muted/20 px-2 py-1.5 gap-1 shrink-0 overflow-x-auto custom-scrollbar select-none">
        {[
          { id: 'general', label: 'Umum', icon: Settings2 },
          { id: 'settings', label: 'Pengaturan', icon: SlidersHorizontal, badge: meta?.name },
          { id: 'logic', label: 'Logika & JS', icon: Code },
          { id: 'validation', label: 'Validasi', icon: ShieldCheck, count: validationCount },
          { id: 'data', label: 'Data & DB', icon: Database },
          { id: 'raw', label: 'Raw JSON', icon: FileJson },
        ].map(t => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id as TabId)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer select-none",
              activeTab === t.id
                ? "bg-card text-foreground shadow-xs ring-1 ring-border font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            )}
          >
            <t.icon className="w-3.5 h-3.5" />
            <span>{t.label}</span>
            {t.count !== undefined && t.count > 0 && (
              <span className="text-[9px] font-mono px-1 py-0.2 rounded-full bg-primary/20 text-primary font-bold">
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* 3. Tab Contents */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">

        {/* ===================== TAB 1: UMUM (GENERAL) ===================== */}
        {activeTab === 'general' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            {/* Tipe Komponen Selector */}
            <div className="p-3 rounded-xl border border-border/80 bg-muted/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Tipe Komponen FASIH</span>
                <span className={cn("text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border", meta?.theme?.badge)}>
                  Tipe #{selectedComp.type}
                </span>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsTypeDropdownOpen(!isTypeDropdownOpen)}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg bg-card border border-border/80 hover:border-primary/50 text-left transition-all shadow-2xs cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={cn("w-7 h-7 rounded-md flex items-center justify-center shrink-0 border", meta?.theme?.bg, meta?.theme?.text, meta?.theme?.border)}>
                      <CompIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate text-foreground">{meta?.name}</div>
                      <div className="text-[10px] text-muted-foreground truncate">
                        {PALETTE_ITEMS.find(p => p.type === selectedComp.type)?.description || 'Komponen formulir FASIH'}
                      </div>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 ml-2" />
                </button>

                {isTypeDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsTypeDropdownOpen(false)} />
                    <div className="absolute left-0 top-full mt-1.5 z-50 w-full max-h-80 overflow-y-auto custom-scrollbar rounded-xl border bg-card shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-150">
                      {PALETTE_GROUPS.map(grp => {
                        const items = PALETTE_ITEMS.filter(i => i.group === grp.id)
                        if (items.length === 0) return null
                        return (
                          <div key={grp.id} className="mb-2 last:mb-0">
                            <div className="px-2 py-1 text-[9px] font-black uppercase tracking-wider text-muted-foreground/70">
                              {grp.label}
                            </div>
                            <div className="space-y-0.5">
                              {items.map(item => {
                                const ItemMeta = getTypeMeta(item.type)
                                const ItemIcon = ItemMeta.icon
                                const isCurrent = selectedComp.type === item.type
                                return (
                                  <button
                                    key={item.type}
                                    type="button"
                                    onClick={() => handleChangeType(item.type)}
                                    className={cn(
                                      "w-full flex items-center justify-between p-2 rounded-lg text-left text-xs transition-colors cursor-pointer",
                                      isCurrent
                                        ? "bg-primary text-primary-foreground font-bold"
                                        : "hover:bg-muted text-foreground"
                                    )}
                                  >
                                    <div className="flex items-center gap-2 min-w-0">
                                      <ItemIcon className="w-3.5 h-3.5 shrink-0" />
                                      <span className="truncate">{item.name}</span>
                                    </div>
                                    <span className="text-[9px] font-mono opacity-60 ml-2">#{item.type}</span>
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Identitas: Data Key & Kode Rincian */}
            <div className="p-3 rounded-xl border border-border/80 bg-card space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                Identitas & Kode Pertanyaan
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Data Key (ID Unik)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={selectedComp.dataKey || ''}
                      onChange={e => handleFieldChange('dataKey', e.target.value)}
                      className="w-full h-8 pl-2 pr-7 text-xs font-mono font-semibold bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleCopyDataKey}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                      title="Salin dataKey"
                    >
                      {copiedKey ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3 opacity-60" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Kode Rincian / Label No.
                  </label>
                  <input
                    type="text"
                    value={selectedComp.code || selectedComp.componentCode || ''}
                    onChange={e => {
                      handleFieldChange('code', e.target.value)
                      handleFieldChange('componentCode', e.target.value)
                    }}
                    placeholder="Contoh: 101 / B1.R1"
                    className="w-full h-8 px-2.5 text-xs bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Label Pertanyaan */}
            <div className="p-3 rounded-xl border border-border/80 bg-card space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                  <span>Label / Pertanyaan</span>
                  <span className="text-[8px] text-muted-foreground font-mono">(HTML supported)</span>
                </label>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleFieldChange('label', `${selectedComp.label || ''}<b>tebal</b>`)}
                    className="h-5 px-1.5 text-[9px] font-mono font-bold bg-muted hover:bg-muted/80 rounded border border-border/60 transition-colors cursor-pointer"
                    title="Sisipkan tag tebal"
                  >
                    &lt;b&gt;
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFieldChange('label', `${selectedComp.label || ''}<i>miring</i>`)}
                    className="h-5 px-1.5 text-[9px] font-mono font-bold bg-muted hover:bg-muted/80 rounded border border-border/60 transition-colors cursor-pointer"
                    title="Sisipkan tag miring"
                  >
                    &lt;i&gt;
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFieldChange('label', `${selectedComp.label || ''}<br/>`)}
                    className="h-5 px-1.5 text-[9px] font-mono font-bold bg-muted hover:bg-muted/80 rounded border border-border/60 transition-colors cursor-pointer"
                    title="Sisipkan baris baru"
                  >
                    &lt;br&gt;
                  </button>
                </div>
              </div>
              <textarea
                rows={3}
                value={selectedComp.label || ''}
                onChange={e => handleFieldChange('label', e.target.value)}
                placeholder="Tuliskan teks pertanyaan atau label komponen..."
                className="w-full p-2.5 text-xs bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-y leading-relaxed"
              />
            </div>

            {/* Status Wajib & Perilaku Input */}
            <div className="p-3 rounded-xl border border-border/80 bg-card space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                Status Wajib & Akses
              </span>
              <div className="grid grid-cols-2 gap-2">
                <label className={cn(
                  "flex items-center justify-between p-2 rounded-lg border transition-all cursor-pointer",
                  selectedComp.required
                    ? "bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300"
                    : "bg-background border-border hover:bg-muted/40"
                )}>
                  <div className="flex items-center gap-1.5">
                    <Asterisk className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span className="text-xs font-semibold">Wajib Diisi</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={!!selectedComp.required}
                    onChange={e => handleFieldChange('required', e.target.checked)}
                    className="w-4 h-4 accent-rose-600 rounded cursor-pointer"
                  />
                </label>

                <label className={cn(
                  "flex items-center justify-between p-2 rounded-lg border transition-all cursor-pointer",
                  selectedComp.disableInput
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300"
                    : "bg-background border-border hover:bg-muted/40"
                )}>
                  <span className="text-xs font-semibold">Hanya Baca (Read Only)</span>
                  <input
                    type="checkbox"
                    checked={!!selectedComp.disableInput}
                    onChange={e => handleFieldChange('disableInput', e.target.checked)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                </label>
              </div>
            </div>

            {/* Deskripsi & Hint */}
            <div className="p-3 rounded-xl border border-border/80 bg-card space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                Petunjuk & Tata Letak
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                    <HelpCircle className="w-3 h-3 text-muted-foreground" />
                    <span>Petunjuk (Hint)</span>
                  </label>
                  <input
                    type="text"
                    value={selectedComp.hint || ''}
                    onChange={e => handleFieldChange('hint', e.target.value)}
                    placeholder="Placeholder / Petunjuk..."
                    className="w-full h-8 px-2.5 text-xs bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Posisi Label
                  </label>
                  <select
                    value={selectedComp.labelPosition || 'top'}
                    onChange={e => handleFieldChange('labelPosition', e.target.value)}
                    className="w-full h-8 px-2 text-xs bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none cursor-pointer"
                  >
                    <option value="top">Atas (Top)</option>
                    <option value="left">Kiri (Left)</option>
                  </select>
                </div>
              </div>

              {/* Description (Detail Helper Text) */}
              <div className="space-y-1 pt-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  Deskripsi Tambahan / Definisi Operasional
                </label>
                <textarea
                  rows={2}
                  value={selectedComp.description || ''}
                  onChange={e => handleFieldChange('description', e.target.value)}
                  placeholder="Penjelasan rinci atau panduan untuk pencacah lapangan..."
                  className="w-full p-2.5 text-xs bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-y"
                />
              </div>
            </div>

            {/* Level & Nilai Awal (SANITIZED - NO [object Object]) */}
            <div className="p-3 rounded-xl border border-border/80 bg-card space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                Hierarki & Nilai Awal
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Level Hierarki (Nesting)
                  </label>
                  <input
                    type="number"
                    value={selectedComp.level ?? 1}
                    onChange={e => handleFieldChange('level', Number(e.target.value))}
                    className="w-full h-8 px-2.5 text-xs bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Nilai Awal (Default Answer)
                  </label>
                  <input
                    type="text"
                    value={getDisplayAnswer(selectedComp.answer ?? selectedComp.defaultValue)}
                    onChange={e => {
                      const nextVal = e.target.value
                      if (typeof selectedComp.answer === 'object' && selectedComp.answer !== null && !Array.isArray(selectedComp.answer)) {
                        handleFieldChange('answer', { ...selectedComp.answer, value: nextVal })
                      } else {
                        handleFieldChange('answer', nextVal)
                      }
                      handleFieldChange('defaultValue', nextVal)
                    }}
                    placeholder="Jawaban default..."
                    className="w-full h-8 px-2.5 text-xs bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================== TAB 2: PENGATURAN SPESIFIK ===================== */}
        {activeTab === 'settings' && (
          <div className="space-y-5 animate-in fade-in duration-150">
            {/* 1. Tipe Pilihan (Choice / Options) */}
            {isChoice && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider">Daftar Pilihan Jawaban</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
                      {currentOptions.length} Opsi
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsBulkOptionsOpen(true)}
                      className="px-2.5 py-1 text-[11px] font-semibold bg-muted hover:bg-muted/80 rounded-md border transition-colors flex items-center gap-1"
                    >
                      <FileCode className="w-3 h-3" />
                      <span>Bulk Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleAddOption}
                      className="px-2.5 py-1 text-[11px] font-semibold bg-primary text-primary-foreground hover:opacity-90 rounded-md transition-colors flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      <span>+ Opsi</span>
                    </button>
                  </div>
                </div>

                {/* Preset Options Buttons */}
                <div className="p-2.5 rounded-xl border bg-muted/20 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Preset Cepat:</span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleApplyPresetOptions('yesno')}
                      className="px-2 py-1 text-[10px] font-medium bg-background border rounded hover:border-primary transition-colors"
                    >
                      Ya / Tidak
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyPresetOptions('gender')}
                      className="px-2 py-1 text-[10px] font-medium bg-background border rounded hover:border-primary transition-colors"
                    >
                      Laki-laki / Perempuan
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyPresetOptions('likert5')}
                      className="px-2 py-1 text-[10px] font-medium bg-background border rounded hover:border-primary transition-colors"
                    >
                      Skala Likert (1 - 5)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyPresetOptions('education')}
                      className="px-2 py-1 text-[10px] font-medium bg-background border rounded hover:border-primary transition-colors"
                    >
                      Jenjang Pendidikan
                    </button>
                  </div>
                </div>

                {/* List of Options */}
                <div className="space-y-2">
                  {currentOptions.map((opt: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border bg-background hover:border-primary/40 transition-all space-y-2 group shadow-2xs"
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex flex-col gap-0.5 text-muted-foreground">
                          <button
                            type="button"
                            onClick={() => handleMoveOption(idx, 'up')}
                            disabled={idx === 0}
                            className="p-0.5 hover:text-foreground disabled:opacity-20"
                            title="Pindah ke atas"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveOption(idx, 'down')}
                            disabled={idx === currentOptions.length - 1}
                            className="p-0.5 hover:text-foreground disabled:opacity-20"
                            title="Pindah ke bawah"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="w-16 shrink-0">
                          <input
                            type="text"
                            value={opt.value ?? ''}
                            onChange={e => handleUpdateOption(idx, { value: e.target.value })}
                            placeholder="Nilai"
                            className="w-full h-7 px-2 text-xs font-mono bg-muted/40 border rounded focus:ring-1 focus:ring-primary outline-none"
                            title="Nilai/Kode opsi"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <input
                            type="text"
                            value={opt.label ?? ''}
                            onChange={e => handleUpdateOption(idx, { label: e.target.value })}
                            placeholder="Label Teks Opsi..."
                            className="w-full h-7 px-2 text-xs bg-muted/20 border rounded focus:ring-1 focus:ring-primary outline-none"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteOption(idx)}
                          className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-colors"
                          title="Hapus opsi ini"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Option sub-toggles (open: Jawaban Terbuka, disable) */}
                      <div className="flex items-center justify-between text-[10px] pt-1 border-t border-border/40 pl-6">
                        <label className="flex items-center gap-1.5 cursor-pointer text-muted-foreground hover:text-foreground">
                          <input
                            type="checkbox"
                            checked={!!opt.open}
                            onChange={e => handleUpdateOption(idx, { open: e.target.checked })}
                            className="w-3.5 h-3.5 accent-primary rounded cursor-pointer"
                          />
                          <span>Jawaban Terbuka (Open text / Sebutkan...)</span>
                        </label>

                        <label className="flex items-center gap-1.5 cursor-pointer text-muted-foreground hover:text-foreground">
                          <input
                            type="checkbox"
                            checked={!!opt.disable}
                            onChange={e => handleUpdateOption(idx, { disable: e.target.checked })}
                            className="w-3.5 h-3.5 accent-primary rounded cursor-pointer"
                          />
                          <span>Nonaktifkan Opsi</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Option Layout: Cols & Source */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Jumlah Kolom Opsi (cols)
                    </label>
                    <select
                      value={selectedComp.cols || 1}
                      onChange={e => handleFieldChange('cols', Number(e.target.value))}
                      className="w-full h-8 px-2 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    >
                      <option value={1}>1 Kolom (Vertikal)</option>
                      <option value={2}>2 Kolom</option>
                      <option value={3}>3 Kolom</option>
                      <option value={4}>4 Kolom</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Tipe Sumber Opsi (typeOption)
                    </label>
                    <select
                      value={selectedComp.typeOption || 1}
                      onChange={e => handleFieldChange('typeOption', Number(e.target.value))}
                      className="w-full h-8 px-2 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    >
                      <option value={1}>1 - Statis / Manual</option>
                      <option value={2}>2 - Master Lookup API</option>
                      <option value={3}>3 - Formula Dinamis / Cascade</option>
                    </select>
                  </div>
                </div>

                {/* Dynamic Source Option / Select */}
                {selectedComp.typeOption !== 1 && (
                  <div className="grid grid-cols-2 gap-3 p-3 rounded-xl border bg-muted/20">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                        Sumber Lookup (sourceSelect)
                      </label>
                      <input
                        type="text"
                        value={selectedComp.sourceSelect || ''}
                        onChange={e => handleFieldChange('sourceSelect', e.target.value)}
                        placeholder="Key master / API..."
                        className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                        Endpoint Opsi (sourceOption)
                      </label>
                      <input
                        type="text"
                        value={selectedComp.sourceOption || ''}
                        onChange={e => handleFieldChange('sourceOption', e.target.value)}
                        placeholder="/api/master/..."
                        className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. Tipe Teks, Textarea & Masking */}
            {isText && (
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider">Konfigurasi Format Teks</span>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Input Mode Keyboard (inputMode)
                    </label>
                    <select
                      value={selectedComp.inputMode || 'text'}
                      onChange={e => handleFieldChange('inputMode', e.target.value)}
                      className="w-full h-8 px-2 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    >
                      <option value="text">text (Standar)</option>
                      <option value="numeric">numeric (Angka)</option>
                      <option value="decimal">decimal (Desimal)</option>
                      <option value="tel">tel (Telepon)</option>
                      <option value="email">email (Email)</option>
                      <option value="url">url (Web URL)</option>
                      <option value="search">search (Pencarian)</option>
                      <option value="none">none (Virtual Keyboard Off)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Batas Maksimal Karakter (maxLength)
                    </label>
                    <input
                      type="number"
                      value={selectedComp.maxLength ?? ''}
                      onChange={e => handleFieldChange('maxLength', e.target.value ? Number(e.target.value) : undefined)}
                      placeholder="Contoh: 100"
                      className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                </div>

                {/* Rows for TextArea */}
                {selectedComp.type === ComponentType.TextArea && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Jumlah Baris Area Teks (rows)
                    </label>
                    <input
                      type="number"
                      value={selectedComp.rows ?? 3}
                      onChange={e => handleFieldChange('rows', Number(e.target.value))}
                      className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                )}

                {/* Prefix & Suffix */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Awalan Teks (prefix)
                    </label>
                    <input
                      type="text"
                      value={selectedComp.prefix || ''}
                      onChange={e => handleFieldChange('prefix', e.target.value)}
                      placeholder="Contoh: No. / ID-"
                      className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Akhiran Teks (suffix)
                    </label>
                    <input
                      type="text"
                      value={selectedComp.suffix || ''}
                      onChange={e => handleFieldChange('suffix', e.target.value)}
                      placeholder="Contoh: Orang / Hari"
                      className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                </div>

                {/* Masking Format */}
                {(selectedComp.type === ComponentType.Masking || selectedComp.maskingFormat !== undefined) && (
                  <div className="p-3 rounded-xl border bg-muted/20 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                        Format Masking (maskingFormat)
                      </label>
                      <span className="text-[9px] font-mono text-muted-foreground"># = Angka, L = Huruf</span>
                    </div>
                    <input
                      type="text"
                      value={selectedComp.maskingFormat || ''}
                      onChange={e => handleFieldChange('maskingFormat', e.target.value)}
                      placeholder="Contoh: ##.###.###-#-###.###"
                      className="w-full h-8 px-2.5 text-xs font-mono bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    />
                    <div className="flex flex-wrap gap-1 pt-1">
                      <button
                        type="button"
                        onClick={() => handleFieldChange('maskingFormat', '##.###.###-#-###.###')}
                        className="px-2 py-0.5 text-[9px] font-mono bg-background border rounded hover:border-primary"
                      >
                        NPWP
                      </button>
                      <button
                        type="button"
                        onClick={() => handleFieldChange('maskingFormat', '################')}
                        className="px-2 py-0.5 text-[9px] font-mono bg-background border rounded hover:border-primary"
                      >
                        NIK (16 Digit)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleFieldChange('maskingFormat', '+62 ###-####-####')}
                        className="px-2 py-0.5 text-[9px] font-mono bg-background border rounded hover:border-primary"
                      >
                        Telepon
                      </button>
                      <button
                        type="button"
                        onClick={() => handleFieldChange('maskingFormat', '##:##')}
                        className="px-2 py-0.5 text-[9px] font-mono bg-background border rounded hover:border-primary"
                      >
                        Waktu (HH:MM)
                      </button>
                    </div>
                  </div>
                )}

                {/* Switches: disablePaste, isCapital */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <label className="flex items-center justify-between p-2.5 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold">Kunci Tempel (disablePaste)</span>
                      <p className="text-[9px] text-muted-foreground">Cegah copy-paste oleh pengguna</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={!!selectedComp.disablePaste}
                      onChange={e => handleFieldChange('disablePaste', e.target.checked)}
                      className="w-4 h-4 accent-primary rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold">Huruf Kapital (isCapital)</span>
                      <p className="text-[9px] text-muted-foreground">Otomatis uppercase (A-Z)</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={!!selectedComp.isCapital || !!selectedComp.capital}
                      onChange={e => {
                        handleFieldChange('isCapital', e.target.checked)
                        handleFieldChange('capital', e.target.checked)
                      }}
                      className="w-4 h-4 accent-primary rounded cursor-pointer"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* 3. Tipe Angka, Desimal & Mata Uang */}
            {isNumeric && (
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider">Rentang Angka & Satuan</span>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Nilai Minimal (min)
                    </label>
                    <input
                      type="number"
                      value={selectedComp.rangeInput?.min ?? selectedComp.min ?? ''}
                      onChange={e => {
                        const val = e.target.value ? Number(e.target.value) : undefined
                        handleFieldChange('min', val)
                        handleFieldChange('rangeInput', { ...(selectedComp.rangeInput || {}), min: val })
                      }}
                      className="w-full h-8 px-2.5 text-xs font-mono bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Nilai Maksimal (max)
                    </label>
                    <input
                      type="number"
                      value={selectedComp.rangeInput?.max ?? selectedComp.max ?? ''}
                      onChange={e => {
                        const val = e.target.value ? Number(e.target.value) : undefined
                        handleFieldChange('max', val)
                        handleFieldChange('rangeInput', { ...(selectedComp.rangeInput || {}), max: val })
                      }}
                      className="w-full h-8 px-2.5 text-xs font-mono bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Kenaikan Langkah (step)
                    </label>
                    <input
                      type="number"
                      value={selectedComp.rangeInput?.step ?? 1}
                      onChange={e => {
                        const val = e.target.value ? Number(e.target.value) : 1
                        handleFieldChange('rangeInput', { ...(selectedComp.rangeInput || {}), step: val })
                      }}
                      className="w-full h-8 px-2.5 text-xs font-mono bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Digit Desimal (decimalLength)
                    </label>
                    <input
                      type="number"
                      value={selectedComp.decimalLength ?? (selectedComp.type === ComponentType.Decimal ? 2 : 0)}
                      onChange={e => handleFieldChange('decimalLength', Number(e.target.value))}
                      className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Mata Uang (currency)
                    </label>
                    <input
                      type="text"
                      value={selectedComp.currency || (selectedComp.type === ComponentType.Currency ? 'IDR' : '')}
                      onChange={e => handleFieldChange('currency', e.target.value)}
                      placeholder="Contoh: IDR / USD"
                      className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Format Pemisah (separatorFormat)
                    </label>
                    <select
                      value={selectedComp.separatorFormat || 'id-ID'}
                      onChange={e => handleFieldChange('separatorFormat', e.target.value)}
                      className="w-full h-8 px-2 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    >
                      <option value="id-ID">id-ID (1.000.000,00 - Titik Ribuan)</option>
                      <option value="en-US">en-US (1,000,000.00 - Koma Ribuan)</option>
                    </select>
                  </div>

                  <label className="flex items-center justify-between p-2.5 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer self-end h-8">
                    <span className="text-xs font-semibold">Mode Desimal (isDecimal)</span>
                    <input
                      type="checkbox"
                      checked={!!selectedComp.isDecimal || !!selectedComp.decimal}
                      onChange={e => {
                        handleFieldChange('isDecimal', e.target.checked)
                        handleFieldChange('decimal', e.target.checked)
                      }}
                      className="w-4 h-4 accent-primary rounded cursor-pointer"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* 4. Tipe Waktu & Tanggal */}
            {isDateTime && (
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider">Batasan Tanggal & Waktu</span>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Tanggal / Waktu Min (min)
                    </label>
                    <input
                      type="text"
                      value={selectedComp.min || ''}
                      onChange={e => handleFieldChange('min', e.target.value)}
                      placeholder="YYYY-MM-DD / HH:MM"
                      className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Tanggal / Waktu Max (max)
                    </label>
                    <input
                      type="text"
                      value={selectedComp.max || ''}
                      onChange={e => handleFieldChange('max', e.target.value)}
                      placeholder="YYYY-MM-DD / HH:MM"
                      className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 5. Tipe Media / Foto & File */}
            {isMedia && (
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider">Pengaturan Berkas & Media</span>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Ekstensi / Format Berkas (accept)
                    </label>
                    <input
                      type="text"
                      value={selectedComp.accept || 'image/*,.pdf'}
                      onChange={e => handleFieldChange('accept', e.target.value)}
                      placeholder=".jpg,.png,.pdf"
                      className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Maksimal Jumlah File (maxFiles)
                    </label>
                    <input
                      type="number"
                      value={selectedComp.maxFiles ?? 1}
                      onChange={e => handleFieldChange('maxFiles', Number(e.target.value))}
                      className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 6. Tipe GPS & Lokasi */}
            {selectedComp.type === ComponentType.Gps && (
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider">Pengaturan Geotagging GPS</span>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Akurasi Minimal dalam Meter (minAccuracy)
                  </label>
                  <input
                    type="number"
                    value={selectedComp.minAccuracy ?? 10}
                    onChange={e => handleFieldChange('minAccuracy', Number(e.target.value))}
                    placeholder="Contoh: 10 (meter)"
                    className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none font-mono"
                  />
                  <p className="text-[10px] text-muted-foreground">
                    Aplikasi akan menunggu GPS mengunci hingga akurasi lebih baik dari angka ini.
                  </p>
                </div>
              </div>
            )}

            {/* 7. Tipe Variabel & Perhitungan */}
            {isCalculated && (
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider">Rumus Variabel & Tampilan</span>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Formula / Ekspresi JS (expression)
                  </label>
                  <textarea
                    rows={4}
                    value={selectedComp.expression || ''}
                    onChange={e => handleFieldChange('expression', e.target.value)}
                    placeholder="Contoh: (Number(data.B1_R1) || 0) + (Number(data.B1_R2) || 0)"
                    className="w-full p-2.5 text-xs font-mono bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-lg focus:ring-1 focus:ring-primary outline-none resize-y"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center justify-between p-2.5 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold">Tampilkan di Form (render)</span>
                      <p className="text-[9px] text-muted-foreground">Tampilkan hasil perhitungan</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={!!selectedComp.render}
                      onChange={e => handleFieldChange('render', e.target.checked)}
                      className="w-4 h-4 accent-primary rounded cursor-pointer"
                    />
                  </label>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Tipe Tampilan (renderType)
                    </label>
                    <select
                      value={selectedComp.renderType || 1}
                      onChange={e => handleFieldChange('renderType', Number(e.target.value))}
                      className="w-full h-8 px-2 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                    >
                      <option value={1}>1 - Teks Biasa</option>
                      <option value={2}>2 - Badge Sorotan</option>
                      <option value={3}>3 - Tersembunyi (Hidden)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* 8. Tipe Container, Roster & Nested */}
            {isContainer && (
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider">Pengaturan Roster & Looping</span>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Pertanyaan Acuan Jumlah Baris (sourceQuestion)
                  </label>
                  <input
                    type="text"
                    value={selectedComp.sourceQuestion || ''}
                    onChange={e => handleFieldChange('sourceQuestion', e.target.value)}
                    placeholder="Contoh: jml_anggota_keluarga"
                    className="w-full h-8 px-2.5 text-xs font-mono bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center justify-between p-2.5 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold">Izinkan Edit Baris (isEditableList)</span>
                      <p className="text-[9px] text-muted-foreground">Enumerator bisa tambah/hapus baris</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={selectedComp.isEditableList !== false}
                      onChange={e => handleFieldChange('isEditableList', e.target.checked)}
                      className="w-4 h-4 accent-primary rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold">Tampilan Tabular (tabular)</span>
                      <p className="text-[9px] text-muted-foreground">Mode tabel berpetak</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={!!selectedComp.tabular}
                      onChange={e => handleFieldChange('tabular', e.target.checked)}
                      className="w-4 h-4 accent-primary rounded cursor-pointer"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===================== TAB 3: LOGIKA & JS ===================== */}
        {activeTab === 'logic' && (
          <div className="space-y-5 animate-in fade-in duration-150">
            {/* Quick Behavior Switches */}
            <div className="p-3.5 rounded-xl border bg-muted/20 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Status & Hak Akses Input</span>
              
              <div className="grid grid-cols-2 gap-2.5">
                <label className="flex items-center justify-between p-2 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                  <div className="flex items-center gap-1.5">
                    <Asterisk className="w-3.5 h-3.5 text-destructive" />
                    <span className="text-xs font-semibold">Wajib Diisi (required)</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={!!selectedComp.required}
                    onChange={e => handleFieldChange('required', e.target.checked)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between p-2 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                  <span className="text-xs font-semibold">Aktif Default (enable)</span>
                  <input
                    type="checkbox"
                    checked={selectedComp.enable !== false}
                    onChange={e => handleFieldChange('enable', e.target.checked)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between p-2 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                  <span className="text-xs font-semibold">Kunci Masukan (disableInput)</span>
                  <input
                    type="checkbox"
                    checked={!!selectedComp.disableInput}
                    onChange={e => handleFieldChange('disableInput', e.target.checked)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between p-2 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                  <span className="text-xs font-semibold">Kunci Awal (disableInitial)</span>
                  <input
                    type="checkbox"
                    checked={!!selectedComp.disableInitial}
                    onChange={e => handleFieldChange('disableInitial', e.target.checked)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between p-2 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                  <span className="text-xs font-semibold">Dapat Diedit (isEditable)</span>
                  <input
                    type="checkbox"
                    checked={selectedComp.isEditable !== false}
                    onChange={e => handleFieldChange('isEditable', e.target.checked)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between p-2 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                  <span className="text-xs font-semibold">Ambil Master (presetMaster)</span>
                  <input
                    type="checkbox"
                    checked={!!selectedComp.presetMaster}
                    onChange={e => handleFieldChange('presetMaster', e.target.checked)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                </label>
              </div>
            </div>

            {/* JS Logic Conditions */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider">Ekspresi JS & Kondisi Dinamis</span>

              {/* enableCondition */}
              <div className="space-y-1.5 border-l-2 border-sky-500/40 pl-3.5 py-1">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-2">
                    <span>Kondisi Aktif / Tampil (enableCondition)</span>
                    <span className="text-[8px] bg-muted px-1 rounded font-mono opacity-60">return boolean</span>
                  </label>
                </div>
                <textarea
                  rows={3}
                  value={selectedComp.enableCondition || ''}
                  onChange={e => handleFieldChange('enableCondition', e.target.value)}
                  placeholder="// Pertanyaan tampil/aktif jika kondisi ini bernilai true&#10;data.B1_R1 === '1'"
                  className="w-full p-2.5 text-xs font-mono bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-lg focus:ring-1 focus:ring-primary outline-none resize-y"
                />
              </div>

              {/* readOnlyCondition */}
              <div className="space-y-1.5 border-l-2 border-amber-500/40 pl-3.5 py-1">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-2">
                    <span>Kondisi Hanya Baca (readOnlyCondition)</span>
                    <span className="text-[8px] bg-muted px-1 rounded font-mono opacity-60">return boolean</span>
                  </label>
                </div>
                <textarea
                  rows={3}
                  value={selectedComp.readOnlyCondition || ''}
                  onChange={e => handleFieldChange('readOnlyCondition', e.target.value)}
                  placeholder="// Pertanyaan terkunci readonly jika kondisi ini bernilai true&#10;data.status_isian === 'FINAL'"
                  className="w-full p-2.5 text-xs font-mono bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-lg focus:ring-1 focus:ring-primary outline-none resize-y"
                />
              </div>

              {/* expression (General / Calculation) */}
              <div className="space-y-1.5 border-l-2 border-primary/40 pl-3.5 py-1">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-2">
                    <span>Ekspresi Perhitungan Nilai (expression)</span>
                  </label>
                </div>
                <textarea
                  rows={3}
                  value={selectedComp.expression || ''}
                  onChange={e => handleFieldChange('expression', e.target.value)}
                  placeholder="// Formula pengisian otomatis nilai pertanyaan...&#10;Number(data.B1_R1 || 0) * 1000"
                  className="w-full p-2.5 text-xs font-mono bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-lg focus:ring-1 focus:ring-primary outline-none resize-y"
                />
              </div>
            </div>
          </div>
        )}

        {/* ===================== TAB 4: VALIDASI (RULES) ===================== */}
        {activeTab === 'validation' && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <div className="flex items-center justify-between border-b pb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider">Aturan Validasi Kuesioner</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
                  {validationCount} Aturan
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleAddValidationRule('required')}
                  className="px-2 py-1 text-[10px] font-semibold bg-muted hover:bg-muted/80 rounded border"
                  title="Tambah aturan wajib isi"
                >
                  + Wajib Isi
                </button>
                <button
                  type="button"
                  onClick={() => handleAddValidationRule('positive')}
                  className="px-2 py-1 text-[10px] font-semibold bg-muted hover:bg-muted/80 rounded border"
                  title="Tambah aturan nilai > 0"
                >
                  + Angka &gt; 0
                </button>
                <button
                  type="button"
                  onClick={() => handleAddValidationRule()}
                  className="px-2.5 py-1 text-[11px] font-semibold bg-primary text-primary-foreground hover:opacity-90 rounded-md shadow-xs flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>+ Aturan</span>
                </button>
              </div>
            </div>

            {/* Validation Rules List */}
            {validationCount === 0 ? (
              <div className="p-8 text-center border-2 border-dashed rounded-xl space-y-2 text-muted-foreground">
                <ShieldCheck className="w-8 h-8 mx-auto opacity-30" />
                <p className="text-xs font-medium">Belum ada aturan validasi untuk pertanyaan ini</p>
                <button
                  type="button"
                  onClick={() => handleAddValidationRule()}
                  className="px-3 py-1.5 text-xs font-bold text-primary hover:underline"
                >
                  + Tambah Aturan Validasi Pertama
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {(currentTestFunction?.validations || []).map((rule: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border bg-background hover:border-primary/40 transition-all space-y-3 relative group shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">
                          {idx + 1}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Aturan Validasi #{idx + 1}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteValidationRule(idx)}
                        className="p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-colors"
                        title="Hapus aturan ini"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Script Test */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                          Skrip Pengujian (test - harus return true jika valid)
                        </label>
                      </div>
                      <textarea
                        rows={3}
                        value={rule.test || ''}
                        onChange={e => handleUpdateValidationRule(idx, { test: e.target.value })}
                        placeholder="// Contoh: answer !== '' && answer !== null"
                        className="w-full p-2.5 text-xs font-mono bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-lg focus:ring-1 focus:ring-primary outline-none resize-y"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {/* Pesan Kesalahan */}
                      <div className="col-span-2 space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                          Pesan Kesalahan (message)
                        </label>
                        <input
                          type="text"
                          value={rule.message || ''}
                          onChange={e => handleUpdateValidationRule(idx, { message: e.target.value })}
                          placeholder="Pesan yang tampil jika tidak lolos validasi..."
                          className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>

                      {/* Severity / Tipe */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                          Tingkat Severity (type)
                        </label>
                        <select
                          value={rule.type || 2}
                          onChange={e => handleUpdateValidationRule(idx, { type: Number(e.target.value) })}
                          className="w-full h-8 px-2 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                        >
                          <option value={1}>Peringatan / Warning (1)</option>
                          <option value={2}>Kesalahan / Error (2)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===================== TAB 5: DATA & DATABASE ===================== */}
        {activeTab === 'data' && (
          <div className="space-y-5 animate-in fade-in duration-150">
            {/* Database & Export Mapping */}
            <div className="p-3.5 rounded-xl border bg-muted/20 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Database & Export Mapping</span>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Nama Kolom DB / Export (columnName)
                  </label>
                  <input
                    type="text"
                    value={selectedComp.columnName || ''}
                    onChange={e => handleFieldChange('columnName', e.target.value)}
                    placeholder="Contoh: b1_r1_jumlah"
                    className="w-full h-8 px-2.5 text-xs font-mono bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                  />
                  <p className="text-[9px] text-muted-foreground">Nama kolom saat disimpan ke StarRocks / basis data.</p>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Tingkat Keamanan / Principal (principal)
                  </label>
                  <input
                    type="number"
                    value={selectedComp.principal ?? 1}
                    onChange={e => handleFieldChange('principal', Number(e.target.value))}
                    className="w-full h-8 px-2.5 text-xs font-mono bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                  />
                  <p className="text-[9px] text-muted-foreground">Tingkat otoritas akses responden / petugas.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <label className="flex items-center justify-between p-2.5 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                  <div className="space-y-0.5">
                    <span className="text-xs font-semibold">Enkripsi Data (encrypted)</span>
                    <p className="text-[9px] text-muted-foreground">Enkripsi nilai di database</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={!!selectedComp.encrypted}
                    onChange={e => handleFieldChange('encrypted', e.target.checked)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-lg border bg-background hover:bg-muted/30 cursor-pointer">
                  <div className="space-y-0.5">
                    <span className="text-xs font-semibold">Tabel Ekspor (tabular)</span>
                    <p className="text-[9px] text-muted-foreground">Sertakan dalam ekspor tabel</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={!!selectedComp.tabular}
                    onChange={e => handleFieldChange('tabular', e.target.checked)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                </label>
              </div>
            </div>

            {/* Remarks / Catatan Lapangan */}
            <div className="p-3.5 rounded-xl border bg-muted/20 space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold uppercase tracking-wider">Catatan Lapangan (Remarks)</span>
                  <p className="text-[10px] text-muted-foreground">Izinkan petugas menambahkan catatan verifikasi untuk rincian ini</p>
                </div>
                <input
                  type="checkbox"
                  checked={!!selectedComp.enableRemark}
                  onChange={e => handleFieldChange('enableRemark', e.target.checked)}
                  className="w-4 h-4 accent-primary rounded cursor-pointer"
                />
              </div>
            </div>

            {/* Modal Konfirmasi & Notifikasi */}
            <div className="p-3.5 rounded-xl border bg-muted/20 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Pesan & Modal Konfirmasi</span>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Judul Konfirmasi (titleModalConfirmation)
                  </label>
                  <input
                    type="text"
                    value={selectedComp.titleModalConfirmation || ''}
                    onChange={e => handleFieldChange('titleModalConfirmation', e.target.value)}
                    placeholder="Konfirmasi perubahan..."
                    className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Konten Konfirmasi (contentModalConfirmation)
                  </label>
                  <input
                    type="text"
                    value={selectedComp.contentModalConfirmation || ''}
                    onChange={e => handleFieldChange('contentModalConfirmation', e.target.value)}
                    placeholder="Apakah Anda yakin...?"
                    className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Pesan Berhasil (successMessage)
                  </label>
                  <input
                    type="text"
                    value={selectedComp.successMessage || ''}
                    onChange={e => handleFieldChange('successMessage', e.target.value)}
                    placeholder="Data tersimpan..."
                    className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Pesan Gagal (errorMessage)
                  </label>
                  <input
                    type="text"
                    value={selectedComp.errorMessage || ''}
                    onChange={e => handleFieldChange('errorMessage', e.target.value)}
                    placeholder="Gagal memproses..."
                    className="w-full h-8 px-2.5 text-xs bg-background border rounded-lg focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================== TAB 6: RAW JSON ===================== */}
        {activeTab === 'raw' && (
          <div className="h-[460px] flex flex-col space-y-2 animate-in fade-in duration-150">
            <div className="flex items-center justify-between px-1 shrink-0">
              <span className="text-[10px] font-mono font-bold text-muted-foreground uppercase">
                Direct Schema JSON Editor
              </span>
              <div className="flex items-center gap-2">
                {isJsonDirty && (
                  <span className="text-[10px] font-bold text-amber-500 animate-pulse">
                    Perubahan Belum Diterapkan
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleApplyRawJson}
                  className="px-3 py-1 text-xs font-bold bg-primary text-primary-foreground rounded-lg shadow-xs hover:opacity-90 transition-all flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Terapkan JSON</span>
                </button>
              </div>
            </div>

            {rawJsonError && (
              <div className="p-2 text-xs font-mono bg-destructive/15 text-destructive rounded-lg border border-destructive/30 shrink-0">
                JSON Error: {rawJsonError}
              </div>
            )}

            <div className="flex-1 rounded-xl border overflow-hidden bg-zinc-950">
              <Editor
                height="100%"
                theme="vs-dark"
                language="json"
                value={rawJsonDraft}
                onChange={val => {
                  setRawJsonDraft(val || '')
                  setIsJsonDirty(true)
                }}
                options={{
                  minimap: { enabled: false },
                  fontSize: 12,
                  wordWrap: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* 4. Bulk Edit Options Modal */}
      {isBulkOptionsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-lg bg-card border rounded-2xl shadow-2xl p-5 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="text-sm font-bold">Import / Edit Massal Pilihan</h3>
                <p className="text-[10px] text-muted-foreground">Format: "1: Pilihan Satu" atau "1. Pilihan Satu" per baris</p>
              </div>
              <button
                type="button"
                onClick={() => setIsBulkOptionsOpen(false)}
                className="p-1 rounded-md hover:bg-muted text-muted-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <textarea
              rows={8}
              value={bulkOptionsText}
              onChange={e => setBulkOptionsText(e.target.value)}
              placeholder="1: Ya&#10;2: Tidak&#10;3: Tidak Tahu"
              className="w-full p-3 text-xs font-mono bg-background border rounded-xl focus:ring-1 focus:ring-primary outline-none"
            />

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsBulkOptionsOpen(false)}
                className="px-3 py-1.5 text-xs font-semibold bg-muted hover:bg-muted/80 rounded-lg"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleApplyBulkOptions}
                className="px-3.5 py-1.5 text-xs font-bold bg-primary text-primary-foreground rounded-lg hover:opacity-90"
              >
                Terapkan Pilihan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
