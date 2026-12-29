import React, { useEffect, useState, useMemo, useRef, useCallback } from 'react'
import { useStore, Component, TestFunction } from '../store/useStore'
import { Save, Maximize2, Minimize2, X, Plus, Trash2, AlertCircle } from 'lucide-react'
import { cn } from '../lib/utils'
import Editor from '@monaco-editor/react'

const JSON_FILES: Array<{
  id: 'template' | 'validation' | 'presets' | 'responses' | 'principals'
  label: string
}> = [
  { id: 'template', label: 'template.json' },
  { id: 'validation', label: 'validation.json' },
  { id: 'presets', label: 'preset.json' },
  { id: 'responses', label: 'response.json' },
  { id: 'principals', label: 'principals.json' },
]

const LOGIC_FIELDS: Array<{ key: string; label: string; multiline?: boolean }> = [
  { key: 'expression', label: 'Expression', multiline: true },
  { key: 'enableCondition', label: 'Enable Condition', multiline: true },
  { key: 'readonlyCondition', label: 'Read-Only Condition', multiline: true },
  { key: 'enable', label: 'Enable Flag' },
  { key: 'required', label: 'Required Flag' },
]

interface PropertyEditorProps {
  isExpanded?: boolean
  onToggleExpand?: () => void
  onClose?: () => void
}

export const PropertyEditor: React.FC<PropertyEditorProps> = ({
  isExpanded = false,
  onToggleExpand,
  onClose,
}) => {
  const template = useStore(s => s.template)
  const validation = useStore(s => s.validation)
  const preset = useStore(s => s.preset)
  const response = useStore(s => s.response)
  const principal = useStore(s => s.principal)
  const principalInput = useStore(s => s.principalInput)
  const selectedDataKey = useStore(s => s.selectedDataKey)
  const sidebarMode = useStore(s => s.sidebarMode)
  const setSidebarMode = useStore(s => s.setSidebarMode)
  const appTheme = useStore(s => s.theme)
  const updateComponent = useStore(s => s.updateComponent)
  const updateValidation = useStore(s => s.updateValidation)
  const setPreset = useStore(s => s.setPreset)
  const setResponse = useStore(s => s.setResponse)
  const setTemplate = useStore(s => s.setTemplate)
  const setValidation = useStore(s => s.setValidation)
  const setPrincipalInput = useStore(s => s.setPrincipalInput)
  const componentMap = useStore(s => s.componentMap)

  const [localComponent, setLocalComponent] = useState<Component | null>(null)
  const [localValidation, setLocalValidation] = useState<TestFunction | null>(null)
  const [inspectorSaved, setInspectorSaved] = useState(false)

  const [localJSON, setLocalJSON] = useState('')
  const [lastJsonMode, setLastJsonMode] = useState<'template' | 'validation' | 'presets' | 'responses' | 'principals'>('template')
  const [jsonError, setJsonError] = useState<string | null>(null)
  const [isDirty, setIsDirty] = useState(false)
  const [jsonSavedFlash, setJsonSavedFlash] = useState(false)
  const [principalsTab, setPrincipalsTab] = useState<'input' | 'captured'>('input')

  const editorRef = useRef<any>(null)
  const localJSONRef = useRef(localJSON)

  const isJsonMode = sidebarMode !== 'components'

  useEffect(() => {
    if (sidebarMode !== 'components') {
      setLastJsonMode(sidebarMode)
    }
  }, [sidebarMode])

  const selectedComponent = useMemo(() => {
    if (!selectedDataKey || !componentMap) return null
    return componentMap[selectedDataKey] || null
  }, [componentMap, selectedDataKey])

  const selectedValidation = useMemo(() => {
    if (!selectedDataKey) return null
    return (
      validation?.testFunctions?.find((tf: TestFunction) => tf.dataKey === selectedDataKey) || {
        dataKey: selectedDataKey,
        componentValidation: [selectedDataKey],
        validations: [],
      }
    )
  }, [validation, selectedDataKey])

  useEffect(() => {
    setLocalComponent(selectedComponent)
    setLocalValidation(selectedValidation)
  }, [selectedComponent, selectedValidation])

  // Cleanup Monaco model on unmount to prevent editor leak
  useEffect(() => {
    return () => {
      if (editorRef.current) {
        try {
          editorRef.current.getModel()?.dispose()
        } catch {}
        editorRef.current = null
      }
    }
  }, [])

  const currentModeData = useMemo(() => {
    if (sidebarMode === 'presets') return preset ?? { predata: [] }
    if (sidebarMode === 'responses') return response ?? { answers: [] }
    if (sidebarMode === 'template') return template ?? {}
    if (sidebarMode === 'validation') return validation ?? { testFunctions: [] }
    if (sidebarMode === 'principals') return principalInput || { principals: [] }
    return null
  }, [sidebarMode, preset, response, template, validation, principalInput])

  useEffect(() => {
    if (isDirty || sidebarMode === 'components' || currentModeData === null) return

    const newValue = JSON.stringify(currentModeData, null, 2)
    setLocalJSON(newValue)
    localJSONRef.current = newValue
    setJsonError(null)
    if (editorRef.current && editorRef.current.getValue() !== newValue) {
      editorRef.current.setValue(newValue)
    }
  }, [sidebarMode, currentModeData, isDirty])

  useEffect(() => {
    setIsDirty(false)
    setJsonError(null)
  }, [sidebarMode])

  const handleSaveJSON = useCallback(() => {
    try {
      const parsed = JSON.parse(localJSONRef.current)
      setJsonError(null)
      if (sidebarMode === 'presets') setPreset(parsed)
      else if (sidebarMode === 'responses') setResponse(parsed)
      else if (sidebarMode === 'template') setTemplate(parsed)
      else if (sidebarMode === 'validation') setValidation(parsed)
      else if (sidebarMode === 'principals') setPrincipalInput(parsed)
      setIsDirty(false)
      setJsonSavedFlash(true)
      setTimeout(() => setJsonSavedFlash(false), 1500)
    } catch (e: any) {
      setJsonError(e.message)
    }
  }, [sidebarMode, setPreset, setResponse, setTemplate, setValidation, setPrincipalInput])

  const handleFormatJSON = () => {
    try {
      const parsed = JSON.parse(localJSONRef.current)
      const formatted = JSON.stringify(parsed, null, 2)
      localJSONRef.current = formatted
      if (editorRef.current) {
        editorRef.current.setValue(formatted)
      }
      setJsonError(null)
    } catch (e: any) {
      setJsonError(`Cannot format: ${e.message}`)
    }
  }

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      handleSaveJSON()
    })
  }

  const handleJSONChange = (val: string | undefined) => {
    if (val === undefined) return
    localJSONRef.current = val
    if (!isDirty) setIsDirty(true)
  }

  const handleLocalComponentChange = (key: string, value: any) => {
    if (!localComponent) return
    setLocalComponent({ ...localComponent, [key]: value })
  }

  const commitComponentUpdate = () => {
    if (!localComponent || !selectedDataKey) return
    updateComponent(selectedDataKey, localComponent)
  }

  const handleLocalValidationChange = (index: number, key: string, value: any) => {
    if (!localValidation) return
    const updatedValidations = [...localValidation.validations]
    updatedValidations[index] = { ...updatedValidations[index], [key]: value }
    setLocalValidation({ ...localValidation, validations: updatedValidations })
  }

  const commitValidationUpdate = () => {
    if (!localValidation || !selectedDataKey) return
    updateValidation(selectedDataKey, localValidation)
  }

  const isInspectorDirty = useMemo(() => {
    if (!localComponent || !selectedComponent) return false
    return (
      JSON.stringify(localComponent) !== JSON.stringify(selectedComponent) ||
      JSON.stringify(localValidation) !== JSON.stringify(selectedValidation)
    )
  }, [localComponent, selectedComponent, localValidation, selectedValidation])

  const commitAllInspector = () => {
    commitComponentUpdate()
    commitValidationUpdate()
    setInspectorSaved(true)
    setTimeout(() => setInspectorSaved(false), 1400)
  }

  const addValidation = () => {
    if (!localValidation || !selectedDataKey) return
    const updated = {
      ...localValidation,
      validations: [...localValidation.validations, { test: '', message: '', type: 1 }],
    }
    setLocalValidation(updated)
    updateValidation(selectedDataKey, updated)
  }

  const removeValidation = (index: number) => {
    if (!localValidation || !selectedDataKey) return
    const updated = {
      ...localValidation,
      validations: localValidation.validations.filter((_, idx) => idx !== index),
    }
    setLocalValidation(updated)
    updateValidation(selectedDataKey, updated)
  }

  const capturedPrincipals = principal?.principals || []

  return (
    <section
      aria-label="Template Editor and Inspector"
      className="w-full h-full flex flex-col bg-surface border-r border-border overflow-hidden"
    >
      {/* Unified 44px Top Bar — 2 Clean Modes, Never Clips */}
      <div className="h-[44px] border-b border-border bg-surface px-3 flex items-center justify-between gap-2 shrink-0">
        <div role="tablist" aria-label="Editor views" className="flex items-center gap-1 h-full">
          <button
            type="button"
            role="tab"
            aria-selected={!isJsonMode}
            onClick={() => setSidebarMode('components')}
            className={cn(
              'h-full px-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap flex items-center',
              !isJsonMode
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            Inspector
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isJsonMode}
            onClick={() => setSidebarMode(lastJsonMode)}
            className={cn(
              'h-full px-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap flex items-center',
              isJsonMode
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            JSON Editor
          </button>
        </div>

        <div className="hidden lg:flex items-center gap-1 shrink-0">
          {onToggleExpand && (
            <button
              type="button"
              onClick={onToggleExpand}
              aria-label={isExpanded ? 'Restore split preview' : 'Expand editor width'}
              title={isExpanded ? 'Restore split preview' : 'Expand editor'}
              className="w-7 h-7 flex items-center justify-center rounded border border-transparent hover:border-border-control text-muted-foreground hover:text-foreground hover:bg-inset transition-colors"
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" /> : <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />}
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Collapse editor pane"
              title="Collapse editor pane"
              className="w-7 h-7 flex items-center justify-center rounded border border-transparent hover:border-border-control text-muted-foreground hover:text-foreground hover:bg-inset transition-colors"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Mode Content */}
      {isJsonMode ? (
        <div className="flex-1 min-h-0 flex flex-col bg-canvas">
          {/* File Selector & JSON Actions */}
          <div className="px-3 py-2 border-b border-border bg-surface/60 flex items-center justify-between gap-2 flex-wrap shrink-0">
            <div className="flex items-center gap-2 min-w-0 flex-wrap">
              <label htmlFor="json-file-select" className="sr-only">
                JSON document
              </label>
              <select
                id="json-file-select"
                value={sidebarMode}
                onChange={e => setSidebarMode(e.target.value as any)}
                className="min-h-[32px] px-2.5 py-1 bg-canvas border border-border-control rounded text-xs font-mono text-foreground"
              >
                {JSON_FILES.map(f => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>

              {sidebarMode === 'principals' && (
                <div className="flex bg-inset p-0.5 rounded border border-border text-xs">
                  <button
                    type="button"
                    onClick={() => setPrincipalsTab('input')}
                    className={cn(
                      'px-2 py-0.5 rounded-sm font-medium',
                      principalsTab === 'input' ? 'bg-surface text-primary' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    Input
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrincipalsTab('captured')}
                    className={cn(
                      'px-2 py-0.5 rounded-sm font-medium',
                      principalsTab === 'captured' ? 'bg-surface text-primary' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    Captured ({capturedPrincipals.length})
                  </button>
                </div>
              )}

              {!(sidebarMode === 'principals' && principalsTab === 'captured') && (
                <span
                  className={cn(
                    'text-xs font-medium px-2 py-0.5 rounded-sm border',
                    jsonError
                      ? 'bg-danger-bg text-danger border-danger/40'
                      : isDirty
                        ? 'bg-warning-bg text-warning border-warning/40'
                        : jsonSavedFlash
                          ? 'bg-success-bg text-success border-success/40'
                          : 'bg-inset text-muted-foreground border-border'
                  )}
                >
                  {jsonError ? 'Invalid JSON' : isDirty ? 'Unsaved' : jsonSavedFlash ? 'Saved' : 'Synced'}
                </span>
              )}
            </div>

            {!(sidebarMode === 'principals' && principalsTab === 'captured') && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleFormatJSON}
                  className="min-h-[32px] px-2.5 py-1 rounded border border-border-control bg-inset hover:bg-surface text-foreground text-xs font-medium"
                >
                  Format
                </button>
                <button
                  type="button"
                  onClick={handleSaveJSON}
                  className="min-h-[32px] px-3 py-1 rounded bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  Apply
                </button>
              </div>
            )}
          </div>

          {jsonError && (
            <div role="alert" className="px-3 py-2 bg-danger-bg border-b border-danger/40 text-danger text-xs font-mono flex items-center gap-2 shrink-0">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{jsonError}</span>
            </div>
          )}

          {sidebarMode === 'principals' && principalsTab === 'captured' ? (
            <div className="flex-1 overflow-auto custom-scrollbar p-3">
              {capturedPrincipals.length === 0 ? (
                <div className="p-6 text-center border border-dashed border-border rounded text-xs text-muted-foreground">
                  No captured principals emitted yet. Trigger Save in Live Preview to inspect emitted principals.
                </div>
              ) : (
                <div className="border border-border rounded overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-surface border-b border-border text-muted-foreground">
                        <th className="py-2 px-3 font-semibold">dataKey</th>
                        <th className="py-2 px-3 font-semibold">Column</th>
                        <th className="py-2 px-2 font-semibold text-center">Level</th>
                        <th className="py-2 px-3 font-semibold">Answer</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 font-mono">
                      {capturedPrincipals.map((p, idx) => (
                        <tr key={idx} className="hover:bg-inset/50">
                          <td className="py-2 px-3 text-foreground">{p.dataKey}</td>
                          <td className="py-2 px-3 text-muted-foreground">{p.columnName || '-'}</td>
                          <td className="py-2 px-2 text-center text-primary">{p.principal}</td>
                          <td className="py-2 px-3 text-foreground break-all">
                            {typeof p.answer === 'object' ? JSON.stringify(p.answer) : String(p.answer ?? '')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 min-h-0">
              <Editor
                height="100%"
                theme={appTheme === 'light' ? 'light' : 'vs-dark'}
                language="json"
                value={localJSON}
                onChange={handleJSONChange}
                onMount={handleEditorDidMount}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  wordWrap: 'on',
                  formatOnPaste: true,
                  padding: { top: 12, bottom: 16 },
                  scrollBeyondLastLine: false,
                }}
              />
            </div>
          )}
        </div>
      ) : !selectedDataKey || !localComponent ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-canvas/40">
          <p className="text-sm font-semibold text-foreground">No component selected</p>
          <p className="text-xs text-muted-foreground mt-1.5 max-w-xs leading-relaxed">
            Select a field or section in Explorer to inspect its label, JS conditions, and validation rules.
          </p>
          <div className="flex items-center gap-2 mt-4 flex-wrap justify-center">
            <button
              type="button"
              onClick={() => setSidebarMode('template')}
              className="min-h-[40px] px-3 py-1.5 rounded border border-border-control bg-inset hover:border-primary text-xs font-medium text-foreground"
            >
              Open template.json
            </button>
            <button
              type="button"
              onClick={() => setSidebarMode('validation')}
              className="min-h-[40px] px-3 py-1.5 rounded border border-border-control bg-inset hover:border-primary text-xs font-medium text-foreground"
            >
              Open validation.json
            </button>
          </div>
        </div>
      ) : (
        <div
          className="flex-1 overflow-y-auto custom-scrollbar bg-canvas/40"
          onKeyDown={e => {
            if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
              e.preventDefault()
              e.stopPropagation()
              commitAllInspector()
            }
          }}
        >
          <div className="px-4 py-2 border-b border-border bg-surface flex items-center justify-between gap-2 sticky top-0 z-10">
            <span className="text-xs font-mono font-medium text-foreground truncate">
              {localComponent.dataKey}
            </span>
            <button
              type="button"
              onClick={commitAllInspector}
              className={cn(
                'min-h-[30px] px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors border',
                inspectorSaved
                  ? 'bg-success-bg text-success border-success/50'
                  : isInspectorDirty
                    ? 'bg-primary text-primary-foreground border-primary hover:bg-primary-hover'
                    : 'bg-inset text-muted-foreground border-border hover:border-border-control hover:text-foreground'
              )}
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              {inspectorSaved ? 'Applied' : isInspectorDirty ? 'Apply Changes' : 'Synced'}
            </button>
          </div>

          <div className="p-4 space-y-5">
            {/* Basic Properties */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-foreground border-b border-border pb-1.5">
                Basic Properties
              </h3>
              <div className="space-y-3">
                <div className="space-y-1">
                  <label htmlFor="prop-label" className="flex items-center justify-between text-xs font-medium text-foreground">
                    <span>Label</span>
                    <span className="text-xs font-mono text-muted-foreground">label</span>
                  </label>
                  <textarea
                    id="prop-label"
                    rows={2}
                    className="w-full p-2 text-xs font-sans bg-canvas border border-border-control rounded text-foreground resize-y"
                    value={localComponent.label || ''}
                    onChange={(e) => handleLocalComponentChange('label', e.target.value)}
                    onBlur={commitComponentUpdate}
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="prop-datakey" className="flex items-center justify-between text-xs font-medium text-foreground">
                    <span>Data Key (Read-only)</span>
                    <span className="text-xs font-mono text-muted-foreground">dataKey</span>
                  </label>
                  <input
                    id="prop-datakey"
                    type="text"
                    className="w-full px-2.5 py-1.5 text-xs font-mono bg-inset border border-border rounded text-muted-foreground cursor-default"
                    value={localComponent.dataKey || ''}
                    readOnly
                  />
                </div>
              </div>
            </section>

            {/* JS Scripts */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-foreground border-b border-border pb-1.5">
                Logic & Conditions
              </h3>
              <div className="space-y-3">
                {LOGIC_FIELDS.map(({ key, label, multiline }) => {
                  const inputId = `prop-${key}`
                  const rawVal = localComponent?.[key]
                  const strVal = rawVal === undefined || rawVal === null ? '' : String(rawVal)
                  const isBooleanOrUnset = rawVal === undefined || rawVal === null || rawVal === '' || rawVal === true || rawVal === false || strVal === 'true' || strVal === 'false'

                  if (!multiline && isBooleanOrUnset) {
                    const currentChoice = rawVal === true || strVal === 'true' ? 'true' : rawVal === false || strVal === 'false' ? 'false' : 'unset'
                    const setFlag = (choice: 'unset' | 'true' | 'false') => {
                      const nextVal = choice === 'unset' ? undefined : choice === 'true'
                      const updated = { ...localComponent, [key]: nextVal }
                      if (choice === 'unset') delete updated[key]
                      setLocalComponent(updated)
                      if (selectedDataKey) updateComponent(selectedDataKey, updated)
                    }
                    return (
                      <div key={key} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-medium text-foreground">
                          <span>{label}</span>
                          <span className="text-xs font-mono text-muted-foreground">{key}</span>
                        </div>
                        <div role="group" aria-label={label} className="grid grid-cols-3 bg-canvas p-0.5 rounded border border-border-control">
                          {(['unset', 'true', 'false'] as const).map(choice => (
                            <button
                              key={choice}
                              type="button"
                              aria-pressed={currentChoice === choice}
                              onClick={() => setFlag(choice)}
                              className={cn(
                                'min-h-[30px] text-xs font-mono rounded-sm transition-colors',
                                currentChoice === choice
                                  ? 'bg-inset text-primary border border-primary/50 font-semibold'
                                  : 'text-muted-foreground hover:text-foreground border border-transparent'
                              )}
                            >
                              {choice === 'unset' ? 'Unset' : choice}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  }

                  return (
                    <div key={key} className="space-y-1">
                      <label htmlFor={inputId} className="flex items-center justify-between text-xs font-medium text-foreground">
                        <span>{label}</span>
                        <span className="text-xs font-mono text-muted-foreground">{key}</span>
                      </label>
                      {multiline ? (
                        <textarea
                          id={inputId}
                          rows={2}
                          className="w-full p-2 text-xs font-mono bg-canvas text-foreground placeholder:text-muted-foreground/70 border border-border-control rounded resize-y"
                          value={strVal}
                          placeholder={`Enter ${label.toLowerCase()}...`}
                          onChange={(e) => handleLocalComponentChange(key, e.target.value)}
                          onBlur={commitComponentUpdate}
                          spellCheck={false}
                        />
                      ) : (
                        <input
                          id={inputId}
                          type="text"
                          className="w-full px-2.5 py-1.5 text-xs font-mono bg-canvas text-foreground placeholder:text-muted-foreground/70 border border-border-control rounded"
                          value={strVal}
                          placeholder="true / false"
                          onChange={(e) => handleLocalComponentChange(key, e.target.value)}
                          onBlur={commitComponentUpdate}
                          spellCheck={false}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Validations */}
            <section className="space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-1.5">
                <h3 className="text-xs font-semibold text-foreground">
                  Validation Rules ({localValidation?.validations?.length || 0})
                </h3>
                <button
                  type="button"
                  onClick={addValidation}
                  className="min-h-[32px] px-2.5 py-1 rounded border border-border-control bg-inset hover:border-primary text-xs font-medium text-primary flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add Rule
                </button>
              </div>

              {(!localValidation?.validations || localValidation.validations.length === 0) ? (
                <p className="text-xs text-muted-foreground py-3 px-3 border border-dashed border-border rounded">
                  No validation rules defined for {localComponent.dataKey}.
                </p>
              ) : (
                <div className="space-y-3">
                  {localValidation.validations.map((rule: any, idx: number) => (
                    <div key={idx} className="p-3 bg-surface border border-border rounded space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-semibold text-muted-foreground">
                          Rule #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeValidation(idx)}
                          aria-label={`Remove validation rule ${idx + 1}`}
                          className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded text-muted-foreground hover:text-danger hover:bg-danger-bg"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor={`val-test-${idx}`} className="block text-xs font-medium text-muted-foreground">
                          Test Expression
                        </label>
                        <textarea
                          id={`val-test-${idx}`}
                          className="w-full min-h-[88px] p-2.5 text-xs font-mono bg-canvas text-foreground border border-border-control rounded resize-y"
                          value={rule.test}
                          onChange={(e) => handleLocalValidationChange(idx, 'test', e.target.value)}
                          onBlur={commitValidationUpdate}
                          spellCheck={false}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label htmlFor={`val-msg-${idx}`} className="block text-xs font-medium text-muted-foreground">
                            Message
                          </label>
                          <input
                            id={`val-msg-${idx}`}
                            type="text"
                            className="w-full px-2.5 py-2 text-xs bg-canvas border border-border-control rounded text-foreground"
                            value={rule.message}
                            onChange={(e) => handleLocalValidationChange(idx, 'message', e.target.value)}
                            onBlur={commitValidationUpdate}
                          />
                        </div>
                        <div className="space-y-1">
                          <label htmlFor={`val-type-${idx}`} className="block text-xs font-medium text-muted-foreground">
                            Severity
                          </label>
                          <select
                            id={`val-type-${idx}`}
                            className="w-full px-2.5 py-2 text-xs bg-canvas border border-border-control rounded text-foreground"
                            value={rule.type}
                            onChange={(e) => handleLocalValidationChange(idx, 'type', parseInt(e.target.value, 10))}
                            onBlur={commitValidationUpdate}
                          >
                            <option value={1}>Warning (1)</option>
                            <option value={2}>Error (2)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </section>
  )
}
