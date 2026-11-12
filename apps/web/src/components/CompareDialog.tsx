import React, { useState, useMemo, useEffect, useRef } from 'react'
import { Upload, Search, AlertCircle, ArrowLeftRight } from 'lucide-react'
import { useStore, buildComponentMap } from '../store/useStore'
import { cn, stripHtml } from '../lib/utils'
import { Modal } from './Modal'

interface CompareDialogProps {
  isOpen: boolean
  onClose: () => void
}

interface PropertyDiff {
  propertyName: string
  valA: any
  valB: any
}

interface ComponentDiff {
  dataKey: string
  labelA?: string
  labelB?: string
  diffs: PropertyDiff[]
}

export const CompareDialog: React.FC<CompareDialogProps> = ({ isOpen, onClose }) => {
  const currentTemplateId = useStore(s => s.currentTemplateId)
  const availableTemplateIds = useStore(s => s.availableTemplateIds)
  const activeTemplate = useStore(s => s.template)
  const activeValidation = useStore(s => s.validation)

  const [templateAId, setTemplateAId] = useState<string>(currentTemplateId || '')
  const [templateBId, setTemplateBId] = useState<string>('')
  const [uploadedTemplateB, setUploadedTemplateB] = useState<any>(null)
  const [uploadedValidationB, setUploadedValidationB] = useState<any>(null)
  const [uploadedFileNameB, setUploadedFileNameB] = useState<string>('')
  const [uploadError, setUploadError] = useState<string | null>(null)

  const [activeTab, setActiveTab] = useState<'overview' | 'keys' | 'properties' | 'validations'>('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPropKey, setSelectedPropKey] = useState<string | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const valInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isOpen) return
    setTemplateAId(currentTemplateId || '')
    const otherId = availableTemplateIds.find(id => id !== currentTemplateId) || ''
    setTemplateBId(otherId)
    setUploadedTemplateB(null)
    setUploadedValidationB(null)
    setUploadedFileNameB('')
    setUploadError(null)
    setActiveTab('overview')
    setSearchQuery('')
    setSelectedPropKey(null)
  }, [isOpen, currentTemplateId, availableTemplateIds])

  const tplA = useMemo(() => {
    if (templateAId === currentTemplateId && activeTemplate) return activeTemplate
    if (!templateAId) return null
    try {
      const str = localStorage.getItem(`fasih_template_${templateAId}`)
      return str ? JSON.parse(str) : null
    } catch {
      return null
    }
  }, [templateAId, activeTemplate, currentTemplateId])

  const valA = useMemo(() => {
    if (templateAId === currentTemplateId && activeValidation) return activeValidation
    if (!templateAId) return null
    try {
      const str = localStorage.getItem(`fasih_validation_${templateAId}`)
      return str ? JSON.parse(str) : null
    } catch {
      return null
    }
  }, [templateAId, activeValidation, currentTemplateId])

  const tplB = useMemo(() => {
    if (uploadedTemplateB) return uploadedTemplateB
    if (!templateBId) return null
    try {
      const str = localStorage.getItem(`fasih_template_${templateBId}`)
      return str ? JSON.parse(str) : null
    } catch {
      return null
    }
  }, [templateBId, uploadedTemplateB])

  const valB = useMemo(() => {
    if (uploadedTemplateB) return uploadedValidationB
    if (!templateBId) return null
    try {
      const str = localStorage.getItem(`fasih_validation_${templateBId}`)
      return str ? JSON.parse(str) : null
    } catch {
      return null
    }
  }, [templateBId, uploadedValidationB, uploadedTemplateB])

  const mapA = useMemo(() => (tplA ? buildComponentMap(tplA.components) : {}), [tplA])
  const mapB = useMemo(() => (tplB ? buildComponentMap(tplB.components) : {}), [tplB])

  const keysOnlyInA = useMemo(() => Object.keys(mapA).filter(k => !mapB[k]).sort(), [mapA, mapB])
  const keysOnlyInB = useMemo(() => Object.keys(mapB).filter(k => !mapA[k]).sort(), [mapA, mapB])
  const matchingKeys = useMemo(() => Object.keys(mapA).filter(k => mapB[k]).sort(), [mapA, mapB])

  const componentDiffs = useMemo(() => {
    const priorityProps = [
      'label', 'type', 'expression', 'enableCondition', 'enable',
      'readonlyCondition', 'required', 'disabledInput', 'placeholder', 'options',
    ]
    const diffsList: ComponentDiff[] = []

    for (const key of matchingKeys) {
      const compA = mapA[key]
      const compB = mapB[key]
      if (!compA || !compB) continue

      const propDiffs: PropertyDiff[] = []
      for (const prop of priorityProps) {
        if (JSON.stringify(compA[prop]) !== JSON.stringify(compB[prop])) {
          propDiffs.push({ propertyName: prop, valA: compA[prop], valB: compB[prop] })
        }
      }

      const allKeys = Array.from(new Set([...Object.keys(compA), ...Object.keys(compB)]))
      for (const prop of allKeys) {
        if (priorityProps.includes(prop) || prop === 'components') continue
        if (JSON.stringify(compA[prop]) !== JSON.stringify(compB[prop])) {
          propDiffs.push({ propertyName: prop, valA: compA[prop], valB: compB[prop] })
        }
      }

      if (propDiffs.length > 0) {
        diffsList.push({
          dataKey: key,
          labelA: compA.label,
          labelB: compB.label,
          diffs: propDiffs,
        })
      }
    }
    return diffsList
  }, [matchingKeys, mapA, mapB])

  useEffect(() => {
    if (componentDiffs.length > 0 && !selectedPropKey) {
      setSelectedPropKey(componentDiffs[0].dataKey)
    }
  }, [componentDiffs, selectedPropKey])

  const valMapA = useMemo(
    () => (valA?.testFunctions ? Object.fromEntries(valA.testFunctions.map((tf: any) => [tf.dataKey, tf])) : {}),
    [valA]
  )
  const valMapB = useMemo(
    () => (valB?.testFunctions ? Object.fromEntries(valB.testFunctions.map((tf: any) => [tf.dataKey, tf])) : {}),
    [valB]
  )

  const valKeysOnlyInA = useMemo(() => Object.keys(valMapA).filter(k => !valMapB[k]).sort(), [valMapA, valMapB])
  const valKeysOnlyInB = useMemo(() => Object.keys(valMapB).filter(k => !valMapA[k]).sort(), [valMapA, valMapB])
  const valMatchingKeys = useMemo(() => Object.keys(valMapA).filter(k => valMapB[k]).sort(), [valMapA, valMapB])

  const validationDiffs = useMemo(() => {
    const list: { dataKey: string; rulesA: any[]; rulesB: any[] }[] = []
    for (const key of valMatchingKeys) {
      const tfA = valMapA[key]
      const tfB = valMapB[key]
      if (JSON.stringify(tfA.validations || []) !== JSON.stringify(tfB.validations || [])) {
        list.push({ dataKey: key, rulesA: tfA.validations || [], rulesB: tfB.validations || [] })
      }
    }
    return list
  }, [valMatchingKeys, valMapA, valMapB])

  const handleTemplateFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadError(null)
    const reader = new FileReader()
    reader.onload = event => {
      try {
        const parsed = JSON.parse(event.target?.result as string)
        setUploadedTemplateB(parsed)
        setUploadedFileNameB(file.name)
        setTemplateBId('')
      } catch (err: any) {
        setUploadError(`Failed to parse Template B JSON: ${err.message}`)
      }
    }
    reader.readAsText(file)
  }

  const handleValidationFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadError(null)
    const reader = new FileReader()
    reader.onload = event => {
      try {
        const parsed = JSON.parse(event.target?.result as string)
        setUploadedValidationB(parsed)
      } catch (err: any) {
        setUploadError(`Failed to parse Validation B JSON: ${err.message}`)
      }
    }
    reader.readAsText(file)
  }

  const handleResetUpload = () => {
    setUploadedTemplateB(null)
    setUploadedValidationB(null)
    setUploadedFileNameB('')
    setUploadError(null)
    setTemplateBId(availableTemplateIds.find(id => id !== templateAId) || '')
  }

  const totalKeysUnion = useMemo(
    () => Array.from(new Set([...Object.keys(mapA), ...Object.keys(mapB)])).length,
    [mapA, mapB]
  )

  const matchPercentage = useMemo(() => {
    if (totalKeysUnion === 0) return 0
    return Math.round((matchingKeys.length / totalKeysUnion) * 100)
  }, [matchingKeys, totalKeysUnion])

  const q = searchQuery.toLowerCase()
  const filteredKeysOnlyInA = useMemo(() => keysOnlyInA.filter(k => k.toLowerCase().includes(q)), [keysOnlyInA, q])
  const filteredKeysOnlyInB = useMemo(() => keysOnlyInB.filter(k => k.toLowerCase().includes(q)), [keysOnlyInB, q])
  const filteredComponentDiffs = useMemo(
    () =>
      componentDiffs.filter(
        d =>
          d.dataKey.toLowerCase().includes(q) ||
          (d.labelA && d.labelA.toLowerCase().includes(q)) ||
          (d.labelB && d.labelB.toLowerCase().includes(q))
      ),
    [componentDiffs, q]
  )
  const filteredValidationDiffs = useMemo(
    () => validationDiffs.filter(d => d.dataKey.toLowerCase().includes(q)),
    [validationDiffs, q]
  )

  const activeComponentDiff = useMemo(
    () => componentDiffs.find(d => d.dataKey === selectedPropKey),
    [componentDiffs, selectedPropKey]
  )

  const handleSwapTemplates = () => {
    if (uploadedTemplateB || !templateBId) return
    const prevA = templateAId
    setTemplateAId(templateBId)
    setTemplateBId(prevA)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Compare Templates"
      subtitle="Inspect structural, property, and validation differences between two templates"
      size="xl"
    >
      {/* Template Selectors */}
      <div className="p-3 sm:p-4 border-b border-border bg-inset/40 flex flex-col md:flex-row md:items-end gap-2.5 shrink-0">
        <div className="flex-1 min-w-0 space-y-1">
          <label htmlFor="compare-tpl-a" className="block text-xs font-semibold text-info">
            Template A (Reference)
          </label>
          <select
            id="compare-tpl-a"
            value={templateAId}
            onChange={e => setTemplateAId(e.target.value)}
            className="w-full text-xs font-mono bg-canvas border border-border-control rounded px-2.5 py-2 text-foreground"
          >
            <option value="" disabled>Select Template A...</option>
            {availableTemplateIds.map(id => (
              <option key={id} value={id}>
                {id} {id === currentTemplateId ? '(Active)' : ''}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleSwapTemplates}
          disabled={Boolean(uploadedTemplateB) || !templateBId}
          aria-label="Swap Template A and Template B"
          title="Swap A and B"
          className="hidden md:inline-flex min-w-[36px] min-h-[36px] items-center justify-center rounded border border-border-control bg-inset hover:border-primary text-muted-foreground hover:text-foreground disabled:opacity-40 shrink-0"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="compare-tpl-b" className="text-xs font-semibold text-primary">
              Template B (Comparison)
            </label>
            <div className="flex items-center gap-2">
              {uploadedTemplateB ? (
                <button
                  type="button"
                  onClick={handleResetUpload}
                  className="text-xs text-danger hover:underline"
                >
                  Reset file
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                >
                  <Upload className="w-3 h-3" aria-hidden="true" />
                  Upload JSON
                </button>
              )}
            </div>
          </div>

          {uploadedTemplateB ? (
            <div className="flex items-center justify-between gap-2 bg-canvas border border-primary/50 px-2.5 py-1.5 rounded text-xs">
              <span className="font-mono text-foreground truncate">{uploadedFileNameB}</span>
              <button
                type="button"
                onClick={() => valInputRef.current?.click()}
                className="px-2 py-1 rounded bg-inset border border-border-control text-xs font-medium text-foreground hover:border-primary shrink-0"
              >
                {uploadedValidationB ? 'Validation loaded' : '+ Validation JSON'}
              </button>
            </div>
          ) : (
            <select
              id="compare-tpl-b"
              value={templateBId}
              onChange={e => {
                setTemplateBId(e.target.value)
                setUploadedTemplateB(null)
              }}
              className="w-full text-xs font-mono bg-canvas border border-border-control rounded px-2.5 py-2 text-foreground"
            >
              <option value="" disabled>Select Template B...</option>
              {availableTemplateIds
                .filter(id => id !== templateAId)
                .map(id => (
                  <option key={id} value={id}>{id}</option>
                ))}
            </select>
          )}

          <input type="file" ref={fileInputRef} onChange={handleTemplateFileUpload} accept=".json" className="hidden" />
          <input type="file" ref={valInputRef} onChange={handleValidationFileUpload} accept=".json" className="hidden" />
        </div>
      </div>

      {uploadError && (
        <div role="alert" className="px-4 py-2 bg-danger-bg border-b border-danger/40 text-danger text-xs flex items-center gap-2 shrink-0">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{uploadError}</span>
        </div>
      )}

      {/* Tabs */}
      <div role="tablist" aria-label="Comparison sections" className="flex border-b border-border bg-surface px-4 overflow-x-auto shrink-0">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'keys', label: `Data Keys (${keysOnlyInA.length + keysOnlyInB.length})` },
          { id: 'properties', label: `Properties (${componentDiffs.length})` },
          { id: 'validations', label: `Validations (${valKeysOnlyInA.length + valKeysOnlyInB.length + validationDiffs.length})` },
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              'min-h-[40px] px-3 py-2 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap',
              activeTab === tab.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Compare Body */}
      <div className="flex-1 min-h-[340px] h-[60vh] overflow-hidden flex flex-col bg-canvas">
        {!tplA || !tplB ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-muted-foreground">
            <AlertCircle className="w-7 h-7 mb-2 text-warning" aria-hidden="true" />
            <p className="text-sm font-semibold text-foreground">Select two templates to compare</p>
            <p className="text-xs mt-1">Choose a second local template or upload a template JSON file above.</p>
          </div>
        ) : (
          <>
            {activeTab === 'overview' && (
              <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-5 space-y-5">
                <div className="grid grid-cols-2 lg:grid-cols-4 border border-border rounded divide-y sm:divide-y-0 sm:divide-x divide-border bg-surface">
                  <div className="p-3.5">
                    <span className="block text-xs text-muted-foreground">Key Match</span>
                    <span
                      className={cn(
                        'block text-xl font-semibold font-mono mt-1 tabular-nums',
                        matchPercentage >= 80
                          ? 'text-success'
                          : matchPercentage >= 40
                            ? 'text-warning'
                            : 'text-danger'
                      )}
                    >
                      {matchPercentage}%
                    </span>
                    <span className="block text-xs text-muted-foreground mt-0.5 tabular-nums">
                      {matchingKeys.length}/{totalKeysUnion} {totalKeysUnion === 1 ? 'key' : 'keys'}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <span className="block text-xs text-muted-foreground">Key Diffs</span>
                    <span className="block text-xl font-semibold font-mono text-warning mt-1 tabular-nums">
                      {keysOnlyInA.length + keysOnlyInB.length}
                    </span>
                    <span className="block text-xs text-muted-foreground mt-0.5 font-mono">
                      -{keysOnlyInA.length} / +{keysOnlyInB.length}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <span className="block text-xs text-muted-foreground">Property Diffs</span>
                    <span className="block text-xl font-semibold font-mono text-foreground mt-1 tabular-nums">
                      {componentDiffs.length}
                    </span>
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      {componentDiffs.length === 1 ? 'shared component' : 'shared components'}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <span className="block text-xs text-muted-foreground">Validation Diffs</span>
                    <span className="block text-xl font-semibold font-mono text-foreground mt-1 tabular-nums">
                      {valKeysOnlyInA.length + valKeysOnlyInB.length + validationDiffs.length}
                    </span>
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      {valKeysOnlyInA.length + valKeysOnlyInB.length + validationDiffs.length === 1
                        ? 'rule or key changed'
                        : 'rules or keys changed'}
                    </span>
                  </div>
                </div>

                <div className="border border-border rounded bg-surface p-4 space-y-2.5 text-xs text-foreground/90 leading-relaxed">
                  <h3 className="text-sm font-semibold text-foreground">Summary</h3>
                  <p className="text-muted-foreground">
                    Comparing <span className="font-mono text-info">{templateAId}</span> against{' '}
                    <span className="font-mono text-primary">{uploadedTemplateB ? uploadedFileNameB : templateBId}</span>:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>
                      <span className="font-mono font-semibold">{matchingKeys.length}</span> shared{' '}
                      {matchingKeys.length === 1 ? 'key' : 'keys'} out of{' '}
                      <span className="font-mono font-semibold">{totalKeysUnion}</span> total{' '}
                      {totalKeysUnion === 1 ? 'key' : 'keys'}.
                    </li>
                    <li>
                      <span className="font-mono font-semibold">{keysOnlyInA.length}</span>{' '}
                      {keysOnlyInA.length === 1 ? 'key' : 'keys'} present only in A (removed in B).{' '}
                      {keysOnlyInA.length > 0 && (
                        <button type="button" onClick={() => setActiveTab('keys')} className="text-primary hover:underline font-medium">
                          Inspect keys
                        </button>
                      )}
                    </li>
                    <li>
                      <span className="font-mono font-semibold">{keysOnlyInB.length}</span>{' '}
                      {keysOnlyInB.length === 1 ? 'key' : 'keys'} present only in B (added in B).
                    </li>
                    <li>
                      <span className="font-mono font-semibold">{componentDiffs.length}</span> shared{' '}
                      {componentDiffs.length === 1 ? 'component has' : 'components have'} modified properties or expressions.{' '}
                      {componentDiffs.length > 0 && (
                        <button type="button" onClick={() => setActiveTab('properties')} className="text-primary hover:underline font-medium">
                          Inspect properties
                        </button>
                      )}
                    </li>
                    <li>
                      <span className="font-mono font-semibold">{validationDiffs.length}</span> shared{' '}
                      {validationDiffs.length === 1 ? 'key has' : 'keys have'} modified validation rules
                      {valKeysOnlyInA.length + valKeysOnlyInB.length > 0 && (
                        <span className="text-muted-foreground">
                          {' '}({valKeysOnlyInA.length + valKeysOnlyInB.length} in added or removed keys)
                        </span>
                      )}
                      .{' '}
                      {valKeysOnlyInA.length + valKeysOnlyInB.length + validationDiffs.length > 0 && (
                        <button type="button" onClick={() => setActiveTab('validations')} className="text-primary hover:underline font-medium">
                          Inspect validations
                        </button>
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'keys' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                <div className="p-3 border-b border-border bg-surface/60 shrink-0">
                  <label htmlFor="compare-keys-search" className="sr-only">Filter dataKeys</label>
                  <div className="relative max-w-sm">
                    <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      id="compare-keys-search"
                      type="text"
                      placeholder="Filter dataKeys..."
                      className="w-full text-xs pl-8 pr-3 py-1.5 bg-canvas border border-border-control rounded text-foreground"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border overflow-hidden">
                  <div className="flex flex-col overflow-hidden">
                    <div className="px-3 py-2 border-b border-border bg-surface text-xs font-semibold text-warning shrink-0">
                      Only in A ({filteredKeysOnlyInA.length})
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-border/50">
                      {filteredKeysOnlyInA.length === 0 ? (
                        <p className="p-6 text-center text-xs text-muted-foreground">No unique keys in A.</p>
                      ) : (
                        filteredKeysOnlyInA.map(key => (
                          <div key={key} className="px-3 py-2">
                            <p className="text-xs font-medium text-foreground truncate">{stripHtml(mapA[key]?.label || 'Untitled')}</p>
                            <p className="text-xs font-mono text-muted-foreground select-all">{key}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <div className="px-3 py-2 border-b border-border bg-surface text-xs font-semibold text-success shrink-0">
                      Only in B ({filteredKeysOnlyInB.length})
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-border/50">
                      {filteredKeysOnlyInB.length === 0 ? (
                        <p className="p-6 text-center text-xs text-muted-foreground">No unique keys in B.</p>
                      ) : (
                        filteredKeysOnlyInB.map(key => (
                          <div key={key} className="px-3 py-2">
                            <p className="text-xs font-medium text-foreground truncate">{stripHtml(mapB[key]?.label || 'Untitled')}</p>
                            <p className="text-xs font-mono text-muted-foreground select-all">{key}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'properties' && (
              <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
                <div className="w-full md:w-72 border-b md:border-b-0 md:border-r border-border flex flex-col max-h-48 md:max-h-none shrink-0 overflow-hidden bg-surface/50">
                  <div className="p-2.5 border-b border-border shrink-0">
                    <label htmlFor="compare-props-search" className="sr-only">Filter components with property differences</label>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                      <input
                        id="compare-props-search"
                        type="text"
                        placeholder="Filter components..."
                        className="w-full text-xs pl-8 pr-2.5 py-1.5 bg-canvas border border-border-control rounded text-foreground"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-border/50">
                    {filteredComponentDiffs.length === 0 ? (
                      <p className="p-6 text-center text-xs text-muted-foreground">No property differences matched.</p>
                    ) : (
                      filteredComponentDiffs.map(d => (
                        <button
                          key={d.dataKey}
                          type="button"
                          onClick={() => setSelectedPropKey(d.dataKey)}
                          className={cn(
                            'w-full px-3 py-2 text-left flex items-center justify-between gap-2 transition-colors',
                            selectedPropKey === d.dataKey ? 'bg-inset text-primary' : 'hover:bg-inset/50 text-foreground'
                          )}
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block text-xs font-medium truncate">{stripHtml(d.labelA || d.labelB || 'Untitled')}</span>
                            <span className="block text-xs font-mono text-muted-foreground truncate">{d.dataKey}</span>
                          </span>
                          <span className="text-xs font-mono px-1.5 py-0.5 rounded-sm bg-canvas border border-border text-muted-foreground shrink-0">
                            {d.diffs.length}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
                  {!activeComponentDiff ? (
                    <p className="text-center text-xs text-muted-foreground py-12">
                      Select a component to inspect property differences.
                    </p>
                  ) : (
                    <>
                      <div className="border-b border-border pb-2">
                        <h3 className="text-sm font-semibold text-foreground">
                          {stripHtml(activeComponentDiff.labelA || activeComponentDiff.labelB || 'Untitled')}
                        </h3>
                        <p className="text-xs font-mono text-muted-foreground select-all">{activeComponentDiff.dataKey}</p>
                      </div>
                      {activeComponentDiff.diffs.map(diff => (
                        <div key={diff.propertyName} className="border border-border rounded overflow-hidden bg-surface">
                          <div className="px-3 py-1.5 border-b border-border bg-inset text-xs font-mono font-semibold text-foreground">
                            {diff.propertyName}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
                            <div className="p-3 space-y-1">
                              <span className="block text-xs font-semibold text-warning">Template A</span>
                              <pre className="text-xs font-mono text-foreground whitespace-pre-wrap break-words bg-canvas p-2 rounded border border-border max-h-48 overflow-auto custom-scrollbar">
                                {diff.valA === undefined ? 'undefined' : typeof diff.valA === 'string' ? diff.valA : JSON.stringify(diff.valA, null, 2)}
                              </pre>
                            </div>
                            <div className="p-3 space-y-1">
                              <span className="block text-xs font-semibold text-success">Template B</span>
                              <pre className="text-xs font-mono text-foreground whitespace-pre-wrap break-words bg-canvas p-2 rounded border border-border max-h-48 overflow-auto custom-scrollbar">
                                {diff.valB === undefined ? 'undefined' : typeof diff.valB === 'string' ? diff.valB : JSON.stringify(diff.valB, null, 2)}
                              </pre>
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'validations' && (
              <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="border border-border rounded bg-surface p-3 space-y-2">
                    <h3 className="text-xs font-semibold text-warning">Validation Keys Only in A ({valKeysOnlyInA.length})</h3>
                    {valKeysOnlyInA.length === 0 ? (
                      <p className="text-xs text-muted-foreground">None</p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto custom-scrollbar">
                        {valKeysOnlyInA.map(k => (
                          <span key={k} className="text-xs font-mono px-1.5 py-0.5 rounded-sm bg-warning-bg text-warning border border-warning/30">
                            {k}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="border border-border rounded bg-surface p-3 space-y-2">
                    <h3 className="text-xs font-semibold text-success">Validation Keys Only in B ({valKeysOnlyInB.length})</h3>
                    {valKeysOnlyInB.length === 0 ? (
                      <p className="text-xs text-muted-foreground">None</p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto custom-scrollbar">
                        {valKeysOnlyInB.map(k => (
                          <span key={k} className="text-xs font-mono px-1.5 py-0.5 rounded-sm bg-success-bg text-success border border-success/30">
                            {k}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="border border-border rounded bg-surface overflow-hidden">
                  <div className="p-3 border-b border-border flex items-center justify-between gap-3 flex-wrap">
                    <h3 className="text-xs font-semibold text-foreground">Modified Validation Rules ({filteredValidationDiffs.length})</h3>
                    <div className="relative w-full sm:w-60">
                      <label htmlFor="compare-val-search" className="sr-only">Filter modified validation keys</label>
                      <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                      <input
                        id="compare-val-search"
                        type="text"
                        placeholder="Filter dataKeys..."
                        className="w-full text-xs pl-8 pr-2.5 py-1.5 bg-canvas border border-border-control rounded text-foreground"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="divide-y divide-border">
                    {filteredValidationDiffs.length === 0 ? (
                      <p className="p-6 text-center text-xs text-muted-foreground">No modified validation rules found.</p>
                    ) : (
                      filteredValidationDiffs.map(diff => (
                        <div key={diff.dataKey} className="p-3 space-y-3">
                          <p className="text-xs font-mono font-semibold text-info select-all">{diff.dataKey}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="space-y-2">
                              <span className="block text-xs font-semibold text-warning">Template A ({diff.rulesA.length})</span>
                              {diff.rulesA.length === 0 ? (
                                <p className="text-xs text-muted-foreground">No rules</p>
                              ) : (
                                diff.rulesA.map((rule, idx) => (
                                  <div key={idx} className="p-2.5 bg-canvas border border-border rounded space-y-1.5">
                                    <span className="block text-xs font-mono text-muted-foreground">Rule #{idx + 1} · Type {rule.type}</span>
                                    <pre className="text-xs font-mono text-foreground whitespace-pre-wrap">{rule.test}</pre>
                                    <p className="text-xs text-muted-foreground">Message: {rule.message}</p>
                                  </div>
                                ))
                              )}
                            </div>
                            <div className="space-y-2">
                              <span className="block text-xs font-semibold text-success">Template B ({diff.rulesB.length})</span>
                              {diff.rulesB.length === 0 ? (
                                <p className="text-xs text-muted-foreground">No rules</p>
                              ) : (
                                diff.rulesB.map((rule, idx) => (
                                  <div key={idx} className="p-2.5 bg-canvas border border-border rounded space-y-1.5">
                                    <span className="block text-xs font-mono text-muted-foreground">Rule #{idx + 1} · Type {rule.type}</span>
                                    <pre className="text-xs font-mono text-foreground whitespace-pre-wrap">{rule.test}</pre>
                                    <p className="text-xs text-muted-foreground">Message: {rule.message}</p>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </Modal>
  )
}
