import React, { useState, useEffect } from 'react'
import { AlertCircle, Plus, Trash2, Check } from 'lucide-react'
import { cn } from '../lib/utils'
import Editor from '@monaco-editor/react'
import { Modal } from './Modal'
import { useStore } from '../store/useStore'

interface EngineConfigDialogProps {
  isOpen: boolean
  onClose: () => void
  config: {
    mode: string
    assignmentId: string
    locale: string
    formMode: string
    initialMode: string
    remarkJson: string
    principalsJson: string
    userJson: string
  }
  onSave: (newConfig: {
    mode: string
    assignmentId: string
    locale: string
    formMode: string
    initialMode: string
    remarkJson: string
    principalsJson: string
    userJson: string
  }) => void
}

export const EngineConfigDialog: React.FC<EngineConfigDialogProps> = ({
  isOpen,
  onClose,
  config,
  onSave,
}) => {
  const appTheme = useStore(s => s.theme)
  const [activeTab, setActiveTab] = useState<'params' | 'user' | 'remarks'>('params')

  const [mode, setMode] = useState(config.mode)
  const [assignmentId, setAssignmentId] = useState(config.assignmentId)
  const [locale, setLocale] = useState(config.locale)
  const [formMode, setFormMode] = useState(config.formMode)
  const [initialMode, setInitialMode] = useState(config.initialMode)
  const [remarkJson, setRemarkJson] = useState(config.remarkJson)
  const [principalsJson, setPrincipalsJson] = useState(config.principalsJson)
  const [userJson, setUserJson] = useState(config.userJson)

  const [userNameField, setUserNameField] = useState('')
  const [userUsernameField, setUserUsernameField] = useState('')
  const [userRoleField, setUserRoleField] = useState('')

  const [remarkError, setRemarkError] = useState<string | null>(null)
  const [principalsError, setPrincipalsError] = useState<string | null>(null)
  const [userError, setUserError] = useState<string | null>(null)
  const [isSaved, setIsSaved] = useState(false)
  const [principalsViewMode, setPrincipalsViewMode] = useState<'table' | 'json'>('table')

  useEffect(() => {
    if (!isOpen) return
    setMode(config.mode)
    setAssignmentId(config.assignmentId)
    setLocale(config.locale)
    setFormMode(config.formMode)
    setInitialMode(config.initialMode)
    setRemarkJson(config.remarkJson)
    setPrincipalsJson(config.principalsJson)
    setUserJson(config.userJson)

    try {
      const parsed = JSON.parse(config.userJson)
      setUserNameField(parsed.name || '')
      setUserUsernameField(parsed.username || '')
      setUserRoleField(parsed.role || '')
    } catch {
      setUserNameField('')
      setUserUsernameField('')
      setUserRoleField('')
    }

    setRemarkError(null)
    setPrincipalsError(null)
    setUserError(null)
    setIsSaved(false)
  }, [isOpen, config])

  let parsedPrincipals: any[] = []
  let isPrincipalsParsable = false
  try {
    const parsed = JSON.parse(principalsJson)
    if (Array.isArray(parsed)) {
      parsedPrincipals = parsed
      isPrincipalsParsable = true
    }
  } catch {
    // Handled via UI message when switching to table view
  }

  const parseValueInput = (raw: string) => {
    if (raw === 'true') return true
    if (raw === 'false') return false
    if (raw !== '' && !isNaN(Number(raw))) return Number(raw)
    if (raw.trim().startsWith('{') || raw.trim().startsWith('[')) {
      try {
        return JSON.parse(raw)
      } catch {
        return raw
      }
    }
    return raw
  }

  const handleTableChange = (index: number, field: string, val: any) => {
    const updated = parsedPrincipals.map((item, idx) =>
      idx === index ? { ...item, [field]: val } : item
    )
    setPrincipalsJson(JSON.stringify(updated, null, 2))
    setPrincipalsError(null)
  }

  const handleAddRow = () => {
    const newRow: Record<string, any> = { assignmentId: '' }
    for (let i = 1; i <= 10; i++) newRow[`data${i}`] = ''
    setPrincipalsJson(JSON.stringify([...parsedPrincipals, newRow], null, 2))
    setPrincipalsError(null)
  }

  const handleDeleteRow = (index: number) => {
    setPrincipalsJson(JSON.stringify(parsedPrincipals.filter((_, idx) => idx !== index), null, 2))
    setPrincipalsError(null)
  }

  const validateJson = (value: string, type: 'object' | 'array'): { isValid: boolean; error: string | null } => {
    try {
      const parsed = JSON.parse(value)
      if (type === 'object' && (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed))) {
        return { isValid: false, error: 'Must be a valid JSON object' }
      }
      if (type === 'array' && !Array.isArray(parsed)) {
        return { isValid: false, error: 'Must be a valid JSON array' }
      }
      return { isValid: true, error: null }
    } catch (e: any) {
      return { isValid: false, error: e.message }
    }
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    const userVal = validateJson(userJson, 'object')
    const remarkVal = validateJson(remarkJson, 'object')
    const principalsVal = validateJson(principalsJson, 'array')

    setUserError(userVal.error)
    setRemarkError(remarkVal.error)
    setPrincipalsError(principalsVal.error)

    if (!userVal.isValid) {
      setActiveTab('user')
      return
    }
    if (!remarkVal.isValid || !principalsVal.isValid) {
      setActiveTab('remarks')
      return
    }

    onSave({
      mode,
      assignmentId,
      locale,
      formMode,
      initialMode,
      remarkJson,
      principalsJson,
      userJson,
    })

    setIsSaved(true)
    setTimeout(() => {
      setIsSaved(false)
      onClose()
    }, 500)
  }

  const handleFormatJson = (
    value: string,
    setValue: (val: string) => void,
    setError: (err: string | null) => void,
    type: 'object' | 'array'
  ) => {
    try {
      const parsed = JSON.parse(value)
      if (type === 'object' && (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed))) {
        throw new Error('Must be a JSON object')
      }
      if (type === 'array' && !Array.isArray(parsed)) {
        throw new Error('Must be a JSON array')
      }
      setValue(JSON.stringify(parsed, null, 2))
      setError(null)
    } catch (e: any) {
      setError(e.message)
    }
  }

  const handleUserFieldChange = (fields: { name?: string; username?: string; role?: string }) => {
    const nextName = fields.name !== undefined ? fields.name : userNameField
    const nextUsername = fields.username !== undefined ? fields.username : userUsernameField
    const nextRole = fields.role !== undefined ? fields.role : userRoleField

    if (fields.name !== undefined) setUserNameField(fields.name)
    if (fields.username !== undefined) setUserUsernameField(fields.username)
    if (fields.role !== undefined) setUserRoleField(fields.role)

    let parsed: Record<string, any> = {}
    try {
      parsed = JSON.parse(userJson)
    } catch {
      // Ignore parse error while resetting fields
    }

    setUserJson(JSON.stringify({ ...parsed, name: nextName, username: nextUsername, role: nextRole }, null, 2))
    setUserError(null)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Engine Configuration"
      subtitle="Runtime options passed into FasihForm()"
      size="lg"
      footer={
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">
            Changes re-render the active preview
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-4 py-2 text-xs font-medium border border-border-control bg-inset text-foreground hover:bg-surface rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="engine-config-form"
              disabled={Boolean(userError || remarkError || principalsError)}
              className={cn(
                'min-h-[40px] px-4 py-2 text-xs font-semibold rounded flex items-center gap-1.5 disabled:bg-inset disabled:text-muted-foreground disabled:border disabled:border-border',
                isSaved
                  ? 'bg-success-bg text-success border border-success/40'
                  : 'bg-primary text-primary-foreground hover:bg-primary-hover'
              )}
            >
              {isSaved && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
              {isSaved ? 'Applied' : 'Apply Configuration'}
            </button>
          </div>
        </div>
      }
    >
      <div role="tablist" aria-label="Engine configuration sections" className="flex border-b border-border px-4 shrink-0 bg-surface">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'params'}
          onClick={() => setActiveTab('params')}
          className={cn(
            'min-h-[42px] px-3 py-2 text-xs font-semibold border-b-2 transition-colors',
            activeTab === 'params' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          Parameters
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'user'}
          onClick={() => setActiveTab('user')}
          className={cn(
            'min-h-[42px] px-3 py-2 text-xs font-semibold border-b-2 transition-colors flex items-center gap-1.5',
            activeTab === 'user' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          User Context
          {userError && <span className="text-danger text-xs font-mono">(!)</span>}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'remarks'}
          onClick={() => setActiveTab('remarks')}
          className={cn(
            'min-h-[42px] px-3 py-2 text-xs font-semibold border-b-2 transition-colors flex items-center gap-1.5',
            activeTab === 'remarks' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          Remarks & Principals
          {(remarkError || principalsError) && <span className="text-danger text-xs font-mono">(!)</span>}
        </button>
      </div>

      <form id="engine-config-form" onSubmit={handleSave} className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-5">
        {activeTab === 'params' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="cfg-mode" className="block text-xs font-semibold text-foreground">
                  Collection Mode (<code className="font-mono text-muted-foreground">mode</code>)
                </label>
                <input
                  id="cfg-mode"
                  data-autofocus
                  value={mode}
                  onChange={e => setMode(e.target.value)}
                  className="w-full text-xs font-mono rounded border border-border-control bg-canvas px-3 py-2 text-foreground"
                  placeholder="CAPI"
                />
                <div className="flex gap-1.5 pt-0.5">
                  {['CAPI', 'PAPI', 'CAWI'].map(item => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setMode(item)}
                      className={cn(
                        'px-2.5 py-1 rounded-sm text-xs font-mono border transition-colors',
                        mode === item
                          ? 'bg-primary text-primary-foreground border-primary font-semibold'
                          : 'bg-inset text-muted-foreground border-border hover:text-foreground'
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="cfg-assignment-id" className="block text-xs font-semibold text-foreground">
                  Assignment ID
                </label>
                <input
                  id="cfg-assignment-id"
                  value={assignmentId}
                  onChange={e => setAssignmentId(e.target.value)}
                  className="w-full text-xs font-mono rounded border border-border-control bg-canvas px-3 py-2 text-foreground"
                  placeholder="preview"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-border">
              <div className="space-y-1.5">
                <label htmlFor="cfg-locale" className="block text-xs font-semibold text-foreground">
                  Locale
                </label>
                <input
                  id="cfg-locale"
                  value={locale}
                  onChange={e => setLocale(e.target.value)}
                  className="w-full text-xs font-mono rounded border border-border-control bg-canvas px-3 py-2 text-foreground"
                  placeholder="id"
                />
                <div className="flex gap-1.5 pt-0.5">
                  {[['id', 'id'], ['en', 'en']].map(([code, label]) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLocale(code)}
                      className={cn(
                        'px-2.5 py-1 rounded-sm text-xs font-mono border transition-colors',
                        locale === code
                          ? 'bg-primary text-primary-foreground border-primary font-semibold'
                          : 'bg-inset text-muted-foreground border-border hover:text-foreground'
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="cfg-form-mode" className="block text-xs font-semibold text-foreground">
                  Form Mode
                </label>
                <select
                  id="cfg-form-mode"
                  value={formMode}
                  onChange={e => setFormMode(e.target.value)}
                  className="w-full text-xs rounded border border-border-control bg-canvas px-3 py-2 text-foreground"
                >
                  <option value="1">1 - OPEN</option>
                  <option value="2">2 - REVIEW</option>
                  <option value="3">3 - CLOSED</option>
                  <option value="4">4 - EDIT</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="cfg-initial-mode" className="block text-xs font-semibold text-foreground">
                  Initial Mode
                </label>
                <select
                  id="cfg-initial-mode"
                  value={initialMode}
                  onChange={e => setInitialMode(e.target.value)}
                  className="w-full text-xs rounded border border-border-control bg-canvas px-3 py-2 text-foreground"
                >
                  <option value="1">1 - New</option>
                  <option value="2">2 - Prelist</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'user' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="cfg-user-name" className="block text-xs font-semibold text-foreground">
                Full Name
              </label>
              <input
                id="cfg-user-name"
                value={userNameField}
                onChange={e => handleUserFieldChange({ name: e.target.value })}
                className="w-full text-xs rounded border border-border-control bg-canvas px-3 py-2 text-foreground"
                placeholder="Your full name"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cfg-user-username" className="block text-xs font-semibold text-foreground">
                Username
              </label>
              <input
                id="cfg-user-username"
                value={userUsernameField}
                onChange={e => handleUserFieldChange({ username: e.target.value })}
                className="w-full text-xs font-mono rounded border border-border-control bg-canvas px-3 py-2 text-foreground"
                placeholder="tester"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cfg-user-role" className="block text-xs font-semibold text-foreground">
                Role
              </label>
              <input
                id="cfg-user-role"
                value={userRoleField}
                onChange={e => handleUserFieldChange({ role: e.target.value })}
                className="w-full text-xs rounded border border-border-control bg-canvas px-3 py-2 text-foreground"
                placeholder="Developer"
              />
            </div>

            {userError && (
              <div role="alert" className="p-2.5 rounded bg-danger-bg border border-danger/40 text-danger text-xs">
                {userError}
              </div>
            )}
          </div>
        )}

        {activeTab === 'remarks' && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="cfg-remark-json" className="text-xs font-semibold text-foreground">
                  Remark JSON Object
                </label>
                <button
                  type="button"
                  onClick={() => handleFormatJson(remarkJson, setRemarkJson, setRemarkError, 'object')}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Format JSON
                </button>
              </div>
              <div id="cfg-remark-json" className="h-[160px] border border-border-control rounded overflow-hidden bg-canvas">
                <Editor
                  height="100%"
                  theme={appTheme === 'light' ? 'light' : 'vs-dark'}
                  language="json"
                  value={remarkJson}
                  onChange={val => {
                    if (val === undefined) return
                    setRemarkJson(val)
                    setRemarkError(validateJson(val, 'object').error)
                  }}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 12,
                    wordWrap: 'on',
                    scrollBeyondLastLine: false,
                  }}
                />
              </div>
              {remarkError && (
                <div role="alert" className="p-2 rounded bg-danger-bg border border-danger/40 text-danger text-xs flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-mono truncate">{remarkError}</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center gap-2">
                <span className="text-xs font-semibold text-foreground">Principals Array</span>
                <div className="flex items-center gap-2">
                  <div className="flex bg-inset p-0.5 rounded border border-border text-xs">
                    <button
                      type="button"
                      onClick={() => setPrincipalsViewMode('table')}
                      className={cn(
                        'px-2.5 py-1 rounded-sm font-medium',
                        principalsViewMode === 'table' ? 'bg-surface text-primary' : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      Table
                    </button>
                    <button
                      type="button"
                      onClick={() => setPrincipalsViewMode('json')}
                      className={cn(
                        'px-2.5 py-1 rounded-sm font-medium',
                        principalsViewMode === 'json' ? 'bg-surface text-primary' : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      JSON
                    </button>
                  </div>
                  {principalsViewMode === 'json' && (
                    <button
                      type="button"
                      onClick={() => handleFormatJson(principalsJson, setPrincipalsJson, setPrincipalsError, 'array')}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      Format
                    </button>
                  )}
                </div>
              </div>

              <div className="h-[260px] border border-border-control rounded overflow-hidden bg-canvas flex flex-col">
                {principalsViewMode === 'table' ? (
                  !isPrincipalsParsable ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
                      <AlertCircle className="w-6 h-6 text-danger mb-2" aria-hidden="true" />
                      <p className="text-xs font-semibold text-danger">Invalid Principals JSON</p>
                      <p className="text-xs text-muted-foreground mt-1">Switch to JSON mode to fix array syntax.</p>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 overflow-auto custom-scrollbar">
                        <table className="w-full text-left border-collapse text-xs min-w-[1100px]">
                          <thead>
                            <tr className="bg-surface border-b border-border text-muted-foreground sticky top-0 z-10">
                              <th className="py-2 px-2.5 font-semibold min-w-[140px]">Assignment ID</th>
                              {Array.from({ length: 10 }).map((_, i) => (
                                <th key={i} className="py-2 px-2 font-semibold min-w-[100px]">data{i + 1}</th>
                              ))}
                              <th className="py-2 px-2 text-center w-12 sticky right-0 bg-surface border-l border-border">Del</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border/60 font-mono">
                            {parsedPrincipals.map((p, idx) => (
                              <tr key={idx} className="hover:bg-inset/40">
                                <td className="p-1.5">
                                  <input
                                    type="text"
                                    aria-label={`Row ${idx + 1} assignmentId`}
                                    value={p.assignmentId !== undefined ? String(p.assignmentId) : ''}
                                    onChange={e => handleTableChange(idx, 'assignmentId', parseValueInput(e.target.value))}
                                    className="w-full bg-inset border border-border rounded px-2 py-1 text-xs text-foreground"
                                    placeholder="assignmentId"
                                  />
                                </td>
                                {Array.from({ length: 10 }).map((_, i) => {
                                  const fieldName = `data${i + 1}`
                                  return (
                                    <td key={i} className="p-1.5">
                                      <input
                                        type="text"
                                        aria-label={`Row ${idx + 1} ${fieldName}`}
                                        value={p[fieldName] !== undefined ? String(p[fieldName]) : ''}
                                        onChange={e => handleTableChange(idx, fieldName, parseValueInput(e.target.value))}
                                        className="w-full bg-inset border border-border rounded px-2 py-1 text-xs text-foreground"
                                        placeholder={fieldName}
                                      />
                                    </td>
                                  )
                                })}
                                <td className="p-1.5 text-center sticky right-0 bg-canvas border-l border-border">
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteRow(idx)}
                                    aria-label={`Delete principal row ${idx + 1}`}
                                    className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center text-muted-foreground hover:text-danger hover:bg-danger-bg rounded"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                            {parsedPrincipals.length === 0 && (
                              <tr>
                                <td colSpan={12} className="py-8 text-center font-sans text-xs text-muted-foreground">
                                  No principal entries yet. Add a row below.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                      <div className="px-3 py-2 border-t border-border bg-surface flex justify-end shrink-0">
                        <button
                          type="button"
                          onClick={handleAddRow}
                          className="min-h-[34px] flex items-center gap-1.5 px-3 py-1.5 bg-inset border border-border-control hover:border-primary text-foreground rounded text-xs font-medium"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          Add Row
                        </button>
                      </div>
                    </>
                  )
                ) : (
                  <Editor
                    height="100%"
                    theme={appTheme === 'light' ? 'light' : 'vs-dark'}
                    language="json"
                    value={principalsJson}
                    onChange={val => {
                      if (val === undefined) return
                      setPrincipalsJson(val)
                      setPrincipalsError(validateJson(val, 'array').error)
                    }}
                    options={{
                      minimap: { enabled: false },
                      fontSize: 12,
                      wordWrap: 'on',
                      scrollBeyondLastLine: false,
                    }}
                  />
                )}
              </div>
              {principalsError && (
                <div role="alert" className="p-2 rounded bg-danger-bg border border-danger/40 text-danger text-xs flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-mono truncate">{principalsError}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </form>
    </Modal>
  )
}
