import { create } from 'zustand'
import { Component, TestFunction, buildComponentMap } from '@fasih-form-studio/shared'
import { saveEngine, deleteEngine, getStoredVersions } from '../lib/engineStorage'
export type { Component, TestFunction } from '@fasih-form-studio/shared'
export { buildComponentMap } from '@fasih-form-studio/shared'

export interface FormEngineVersion {
  id: string
  formEngineId: number
  version: string
  basePath: string
  createdAt: string
  modifiedAt: string
  modifiedBy: string
  linkDownload: string
  message: string
  isDefault: boolean
  isForce: boolean
}

export type PrincipalContent = {
  dataKey: string;
  answer: any;
  principal: number;
  columnName: string;
};

export type Principal = {
  principals: PrincipalContent[];
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
  templateDataKey: string;
  templateVersion: string;
  validationVersion?: string;
};

export interface EngineConfig {
  mode: string
  formMode: string
  initialMode: string
  locale: string
  remarkJson: string
  principalsJson: string
  userJson: string
}

interface State {
  sidebarMode: 'components' | 'presets' | 'responses' | 'template' | 'validation' | 'principals'
  isPrincipalsEditorOpen: boolean
  template: any | null
  validation: any | null
  preset: any | null
  response: any | null
  externalResponseVersion: number
  principal: Principal | null
  principalInput: Principal | null
  selectedDataKey: string | null
  componentMap: Record<string, Component>

  // Settings & Multi-template
  theme: 'dark' | 'light'
  bearerToken: string
  tokenSource: 'manual' | 'env' | 'sso' | ''
  useProxy: boolean
  currentTemplateId: string
  availableTemplateIds: string[]
  templateMetaMap: Record<string, { title: string; version: string; updatedAt: string }>
  isLoading: boolean
  parentMap: Record<string, string | null>
  selectedPath: Set<string>
  previewWidth: number
  previewMode: 'mobile' | 'desktop'
  assignmentId: string
  lastAssignmentRaw: any | null  // raw server response from last fetchAssignmentData
  assignmentMeta: { listing: boolean; mode: string } | null  // extracted meta from assignment response

  // Engine Configuration & Runtime Persistence
  engineConfig: EngineConfig
  setEngineConfig: (updates: Partial<EngineConfig>) => void

  // Engine Version Management
  engineVersions: FormEngineVersion[]
  selectedEngineVersion: string | null  // null = use static /engine/fasih-form.js
  builtInEngineVersion: string | null   // version loaded from /engine/version.json
  storedEngineVersions: string[]        // versions already downloaded to IndexedDB
  isFetchingVersions: boolean
  isDownloadingVersion: string | null   // version string being downloaded, or null
  lastVersionFetch: number | null       // timestamp of last successful API fetch
  downloadProgress: number              // 0-100

  // Actions
  setTheme: (theme: 'dark' | 'light') => void
  toggleTheme: () => void
  setSidebarMode: (mode: 'components' | 'presets' | 'responses' | 'template' | 'validation' | 'principals') => void
  setIsPrincipalsEditorOpen: (open: boolean) => void
  setUseProxy: (useProxy: boolean) => void
  setPreviewWidth: (width: number) => void
  setPreviewMode: (mode: 'mobile' | 'desktop') => void
  setAssignmentId: (id: string) => void
  setTemplate: (template: any) => void
  setValidation: (validation: any) => void
  setPreset: (preset: any) => void
  setResponse: (response: any, source?: 'internal' | 'external') => void
  setPrincipal: (principal: Principal | null) => void
  setPrincipalInput: (principalInput: Principal | null) => void
  setSelectedDataKey: (dataKey: string | null) => void
  updateComponent: (dataKey: string, updates: Partial<Component>) => void
  updateValidation: (dataKey: string, updates: Partial<TestFunction>) => void
  updatePresetEntry: (dataKey: string, answer: any) => void
  updateResponseEntry: (dataKey: string, answer: any) => void

  // Storage actions
  loadCurrentTemplate: () => Promise<void>
  saveToLocalStorage: () => void
  fetchLocalTemplates: () => Promise<void>
  syncFromServer: (options?: { templateVersion?: string, validationVersion?: string }) => Promise<void>
  setGlobalSettings: (token: string, source?: 'manual' | 'env' | 'sso') => void
  loadTokenFromDesktopEnv: (force?: boolean) => Promise<{ ok: boolean; source?: string; updated?: boolean; error?: string }>
  addTemplate: (templateId: string) => void
  switchTemplate: (templateId: string) => Promise<void>
  deleteTemplate: (templateId: string) => void

  // Engine version actions
  loadBuiltInEngineVersion: () => Promise<string | null>
  syncDefaultEngineFromServer: () => Promise<void>
  fetchEngineVersions: (force?: boolean) => Promise<void>
  setSelectedEngineVersion: (version: string | null) => void
  downloadEngineVersion: (version: FormEngineVersion) => Promise<void>
  deleteLocalEngineVersion: (version: string) => Promise<void>
  refreshStoredVersions: () => Promise<void>
  fetchAssignmentData: (assignmentId: string, options?: { withDetail?: boolean }) => Promise<void>
  downloadAssignmentJson: () => void
}

const STORAGE_KEYS = {
  THEME: 'fasih_theme',
  TOKEN: 'fasih_bearer_token',
  TOKEN_SOURCE: 'fasih_token_source',
  USE_PROXY: 'fasih_use_proxy',
  CURRENT_ID: 'fasih_current_template_id',
  ID_LIST: 'fasih_template_ids',
  TEMPLATE: (id: string) => `fasih_template_${id}`,
  VALIDATION: (id: string) => `fasih_validation_${id}`,
  PRESET: (id: string) => `fasih_preset_${id}`,
  RESPONSE: (id: string) => `fasih_response_${id}`,
  PRINCIPAL: (id: string) => `fasih_principal_${id}`,
  PRINCIPAL_INPUT: (id: string) => `fasih_principal_input_${id}`,
  PREVIEW_WIDTH: 'fasih_preview_width',
  PREVIEW_MODE: 'fasih_preview_mode',
  ENGINE_VERSIONS: 'fasih_engine_versions',
  ENGINE_VERSIONS_TS: 'fasih_engine_versions_ts',
  SELECTED_ENGINE: 'fasih_selected_engine',
  ASSIGNMENT_ID: 'fasih_assignment_id',
}

// Cache TTL: 30 minutes
const VERSION_CACHE_TTL_MS = 30 * 60 * 1000

const DEFAULT_ENGINE_CONFIG: EngineConfig = {
  mode: 'CAPI',
  formMode: '1',
  initialMode: '2',
  locale: 'id',
  remarkJson: '{}',
  principalsJson: '[]',
  userJson: JSON.stringify({ username: 'tester', role: 'Developer' }, null, 2),
}

function loadStoredEngineConfig(templateId?: string): EngineConfig {
  if (typeof window === 'undefined') return DEFAULT_ENGINE_CONFIG
  try {
    const key = templateId ? `fasih_engine_cfg_${templateId}` : 'fasih_engine_cfg_default'
    const raw = localStorage.getItem(key) || localStorage.getItem('fasih_engine_cfg_default')
    if (raw) {
      return { ...DEFAULT_ENGINE_CONFIG, ...JSON.parse(raw) }
    }
  } catch { }
  return DEFAULT_ENGINE_CONFIG
}

function persistEngineConfig(config: EngineConfig, templateId?: string) {
  if (typeof window === 'undefined') return
  try {
    const json = JSON.stringify(config)
    localStorage.setItem('fasih_engine_cfg_default', json)
    if (templateId) {
      localStorage.setItem(`fasih_engine_cfg_${templateId}`, json)
    }
  } catch { }
}

function applyThemeToDocument(theme: 'dark' | 'light') {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.classList.toggle('light', theme === 'light')
  root.classList.toggle('dark', theme === 'dark')
}

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark'
  const saved = localStorage.getItem(STORAGE_KEYS.THEME)
  const theme: 'dark' | 'light' = saved === 'light' ? 'light' : 'dark'
  applyThemeToDocument(theme)
  return theme
}

let saveDebounceTimer: any = null;
let previewWidthDebounceTimer: any = null;

export const useStore = create<State>((set, get) => ({
  theme: getInitialTheme(),
  sidebarMode: 'components',
  isPrincipalsEditorOpen: false,
  template: null,
  validation: null,
  preset: null,
  response: null,
  externalResponseVersion: 0,
  principal: null,
  principalInput: null,
  selectedDataKey: null,
  componentMap: {},
  isLoading: true,

  bearerToken: typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.TOKEN) || '' : '',
  tokenSource: typeof window !== 'undefined' ? (localStorage.getItem(STORAGE_KEYS.TOKEN_SOURCE) as 'manual' | 'env' | 'sso' | '') || '' : '',
  useProxy: typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.USE_PROXY) !== 'false' : true,
  currentTemplateId: typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.CURRENT_ID) || '' : '',
  availableTemplateIds: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem(STORAGE_KEYS.ID_LIST) || '[]') : [],
  templateMetaMap: {},
  parentMap: {},
  selectedPath: new Set(),
  previewWidth: typeof window !== 'undefined' ? Number(localStorage.getItem(STORAGE_KEYS.PREVIEW_WIDTH)) || 450 : 450,
  previewMode: typeof window !== 'undefined' ? (localStorage.getItem(STORAGE_KEYS.PREVIEW_MODE) as 'mobile' | 'desktop') || 'mobile' : 'mobile',
  assignmentId: typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.ASSIGNMENT_ID) || 'preview' : 'preview',
  lastAssignmentRaw: null,
  assignmentMeta: null,

  // Engine Configuration State
  engineConfig: loadStoredEngineConfig(typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.CURRENT_ID) || '' : ''),
  setEngineConfig: (updates) => {
    const current = get().engineConfig
    const next = { ...current, ...updates }
    set({ engineConfig: next })
    const { currentTemplateId } = get()
    persistEngineConfig(next, currentTemplateId)
  },

  // Engine version state
  engineVersions: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem(STORAGE_KEYS.ENGINE_VERSIONS) || '[]') : [],
  selectedEngineVersion: typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.SELECTED_ENGINE) || null : null,
  builtInEngineVersion: null,
  storedEngineVersions: [],
  isFetchingVersions: false,
  isDownloadingVersion: null,
  lastVersionFetch: typeof window !== 'undefined' ? Number(localStorage.getItem(STORAGE_KEYS.ENGINE_VERSIONS_TS)) || null : null,
  downloadProgress: 0,

  setSidebarMode: (sidebarMode) => set({ sidebarMode, selectedDataKey: null, isPrincipalsEditorOpen: false }),
  setIsPrincipalsEditorOpen: (isPrincipalsEditorOpen) => set({ isPrincipalsEditorOpen }),
  setUseProxy: (useProxy) => {
    set({ useProxy })
    localStorage.setItem(STORAGE_KEYS.USE_PROXY, String(useProxy))
  },
  setPreviewWidth: (previewWidth) => {
    set({ previewWidth })
    // Debounce localStorage write to avoid hammering storage on every mouse-move pixel
    if (previewWidthDebounceTimer) clearTimeout(previewWidthDebounceTimer)
    previewWidthDebounceTimer = setTimeout(() => {
      localStorage.setItem(STORAGE_KEYS.PREVIEW_WIDTH, String(previewWidth))
    }, 300)
  },
  setPreviewMode: (previewMode) => {
    set({ previewMode })
    localStorage.setItem(STORAGE_KEYS.PREVIEW_MODE, previewMode)

    // When switching to desktop, if width is too small, increase it
    if (previewMode === 'desktop' && get().previewWidth < 800) {
      get().setPreviewWidth(850)
    } else if (previewMode === 'mobile' && get().previewWidth > 600) {
      get().setPreviewWidth(450)
    }
  },
  setAssignmentId: (assignmentId) => {
    set({ assignmentId })
    localStorage.setItem(STORAGE_KEYS.ASSIGNMENT_ID, assignmentId)
  },
  setTemplate: (template) => {
    const parentMap: Record<string, string | null> = {}
    const buildParentMap = (comps: any, parent: string | null = null) => {
      if (!comps) return
      const list = Array.isArray(comps) ? comps : [comps]
      for (const item of list) {
        if (!item) continue
        if (Array.isArray(item)) {
          buildParentMap(item, parent)
          continue
        }
        if (item.dataKey) {
          parentMap[item.dataKey] = parent
        }
        if (item.components) {
          buildParentMap(item.components, item.dataKey || parent)
        }
      }
    }
    buildParentMap(template?.components)

    set({
      template,
      componentMap: buildComponentMap(template?.components),
      parentMap
    })
    get().saveToLocalStorage()
  },
  setValidation: (validation) => {
    set({ validation })
    get().saveToLocalStorage()
  },
  setPreset: (preset) => {
    set({ preset })
    get().saveToLocalStorage()
  },
  setResponse: (response, source = 'external') => {
    if (source === 'external') {
      set(s => ({ response, externalResponseVersion: s.externalResponseVersion + 1 }))
    } else {
      set({ response })
    }
    get().saveToLocalStorage()
  },
  setPrincipal: (principal) => {
    set({ principal })
    get().saveToLocalStorage()
  },
  setPrincipalInput: (principalInput) => {
    set({ principalInput })
    get().saveToLocalStorage()
  },
  setTheme: (theme) => {
    set({ theme })
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.THEME, theme)
    }
    applyThemeToDocument(theme)
  },
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    get().setTheme(next)
  },
  setGlobalSettings: (token, source = 'manual') => {
    const clean = token.trim()
    const nextSource = clean ? source : ''
    set({ bearerToken: clean, tokenSource: nextSource })
    localStorage.setItem(STORAGE_KEYS.TOKEN, clean)
    if (nextSource) {
      localStorage.setItem(STORAGE_KEYS.TOKEN_SOURCE, nextSource)
    } else {
      localStorage.removeItem(STORAGE_KEYS.TOKEN_SOURCE)
    }
  },
  loadTokenFromDesktopEnv: async (force = false) => {
    if (typeof window === 'undefined' || window.location.protocol === 'chrome-extension:') {
      return { ok: false, error: 'Desktop environment variables are unavailable in extension context.' }
    }
    const { bearerToken, tokenSource } = get()
    if (!force && bearerToken && (tokenSource === 'manual' || tokenSource === 'sso')) {
      return { ok: false, error: `${tokenSource === 'sso' ? 'SSO' : 'Manual'} token active` }
    }
    try {
      const res = await fetch('./api/local-token', { cache: 'no-store' })
      if (!res.ok) {
        return { ok: false, error: `Local env endpoint unavailable (${res.status}).` }
      }
      const data = await res.json()
      const envToken = typeof data?.token === 'string' ? data.token.trim() : ''
      if (!envToken) {
        return { ok: false, error: 'SSO_PEGAWAI_TOKEN is not set. Run `fasih-sso pegawai` in terminal.' }
      }
      const updated = envToken !== bearerToken
      get().setGlobalSettings(envToken, 'env')
      return { ok: true, source: data.source || 'SSO_PEGAWAI_TOKEN', updated }
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Failed to read desktop env token.' }
    }
  },
  setSelectedDataKey: (selectedDataKey) => {
    const { parentMap } = get()
    const selectedPath = new Set<string>()
    let current = selectedDataKey
    while (current && parentMap[current]) {
      const parent = parentMap[current]
      if (parent) {
        selectedPath.add(parent)
        current = parent
      } else {
        break
      }
    }
    set({ selectedDataKey, selectedPath })
  },

  updateComponent: (dataKey, updates) => {
    const { template } = get()
    if (!template) return

    const findAndReplace = (components: any[]): any[] | null => {
      let anyChanged = false
      const newComponents = components.map(group => {
        if (Array.isArray(group)) {
          let groupChanged = false
          const newGroup = group.map(comp => {
            if (comp.dataKey === dataKey) {
              groupChanged = true
              anyChanged = true
              return { ...comp, ...updates }
            }
            if (Array.isArray(comp.components)) {
              const res = findAndReplace(comp.components)
              if (res) {
                groupChanged = true
                anyChanged = true
                return { ...comp, components: res }
              }
            }
            return comp
          })
          return groupChanged ? newGroup : group
        } else {
          if (group.dataKey === dataKey) {
            anyChanged = true
            return { ...group, ...updates }
          }
          if (Array.isArray(group.components)) {
            const res = findAndReplace(group.components)
            if (res) {
              anyChanged = true
              return { ...group, components: res }
            }
          }
          return group
        }
      })
      return anyChanged ? newComponents : null
    }

    const newComponents = findAndReplace(template.components)
    if (newComponents) {
      set({
        template: { ...template, components: newComponents },
        componentMap: buildComponentMap(newComponents)
      })
      // Trigger setSelectedDataKey to refresh path if needed
      get().setSelectedDataKey(get().selectedDataKey)
      get().saveToLocalStorage()
    }
  },

  updateValidation: (dataKey, updates) => {
    const { validation } = get()
    if (!validation) return

    const index = validation.testFunctions.findIndex((tf: any) => tf.dataKey === dataKey)
    const newTestFunctions = [...validation.testFunctions]

    if (index !== -1) {
      newTestFunctions[index] = { ...newTestFunctions[index], ...updates }
    } else {
      newTestFunctions.push({ dataKey, ...updates })
    }

    set({
      validation: { ...validation, testFunctions: newTestFunctions }
    })
    get().saveToLocalStorage()
  },

  updatePresetEntry: (dataKey, answer) => {
    const { preset } = get()
    if (!preset || !preset.predata) return

    const newPredata = [...preset.predata]
    const index = newPredata.findIndex((p: any) => p.dataKey === dataKey)
    if (index !== -1) {
      newPredata[index] = { ...newPredata[index], answer }
    } else {
      newPredata.push({ dataKey, answer })
    }
    set({ preset: { ...preset, predata: newPredata } })
    get().saveToLocalStorage()
  },

  updateResponseEntry: (dataKey, answer) => {
    const { response } = get()
    if (!response || !response.answers) return

    const newAnswers = [...response.answers]
    const index = newAnswers.findIndex((a: any) => a.dataKey === dataKey)
    if (index !== -1) {
      newAnswers[index] = { ...newAnswers[index], answer }
    } else {
      newAnswers.push({ dataKey, answer })
    }
    set({ response: { ...response, answers: newAnswers } })
    get().saveToLocalStorage()
  },

  loadCurrentTemplate: async () => {
    set({ isLoading: true })
    const { currentTemplateId } = get()

    if (!currentTemplateId) {
      set({ template: null, isLoading: false })
      return
    }

    // Load persistent engine config for this template
    const cfg = loadStoredEngineConfig(currentTemplateId)
    set({ engineConfig: cfg })

    try {
      let template: any = null
      let validation: any = null
      let preset: any = null
      let response: any = null
      let principal: any = null
      let principalInput: any = null

      // 1. First, attempt to load directly from local device disk via /api/fs/template/:id
      try {
        const fsRes = await fetch(`/api/fs/template/${currentTemplateId}`)
        if (fsRes.ok) {
          const fsJson = await fsRes.json()
          if (fsJson.success && fsJson.data) {
            template = fsJson.data.template || null
            validation = fsJson.data.validation || null
            preset = fsJson.data.preset || { predata: [] }
            response = fsJson.data.response || { answers: [] }
            principal = fsJson.data.principal || null
            principalInput = fsJson.data.principalInput || null
            console.log(`[Store] Loaded template ${currentTemplateId} from local device disk`)
          }
        }
      } catch (e) {
        console.warn('[Store] Local filesystem endpoint unavailable, falling back to browser storage:', e)
      }

      // 2. If not found on local disk, fall back to browser localStorage
      if (!template) {
        const templateStr = localStorage.getItem(STORAGE_KEYS.TEMPLATE(currentTemplateId))
        const validationStr = localStorage.getItem(STORAGE_KEYS.VALIDATION(currentTemplateId))
        const presetStr = localStorage.getItem(STORAGE_KEYS.PRESET(currentTemplateId))
        const responseStr = localStorage.getItem(STORAGE_KEYS.RESPONSE(currentTemplateId))
        const principalStr = localStorage.getItem(STORAGE_KEYS.PRINCIPAL(currentTemplateId))
        const principalInputStr = localStorage.getItem(STORAGE_KEYS.PRINCIPAL_INPUT(currentTemplateId))

        template = templateStr ? JSON.parse(templateStr) : null
        validation = validationStr ? JSON.parse(validationStr) : null
        preset = presetStr ? JSON.parse(presetStr) : { predata: [] }
        response = responseStr ? JSON.parse(responseStr) : { answers: [] }
        principal = principalStr ? JSON.parse(principalStr) : null
        principalInput = principalInputStr ? JSON.parse(principalInputStr) : null

        // Auto-migrate browser template to local disk if found
        if (template) {
          console.log(`[Store] Auto-migrating browser template ${currentTemplateId} to local device disk...`)
          fetch(`/api/fs/template/${currentTemplateId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ template, validation, preset, response, principal, principalInput })
          }).catch(() => { })
        }
      }

      const parentMap: Record<string, string | null> = {}
      const buildParentMap = (comps: any, parent: string | null = null) => {
        if (!comps) return
        const list = Array.isArray(comps) ? comps : [comps]
        for (const item of list) {
          if (!item) continue
          if (Array.isArray(item)) {
            buildParentMap(item, parent)
            continue
          }
          if (item.dataKey) {
            parentMap[item.dataKey] = parent
          }
          if (item.components) {
            buildParentMap(item.components, item.dataKey || parent)
          }
        }
      }
      buildParentMap(template?.components)

      set({
        template,
        validation,
        preset,
        response,
        principal,
        principalInput,
        componentMap: template ? buildComponentMap(template.components) : {},
        parentMap,
        isLoading: false
      })

      if (template?.title) {
        set({
          templateMetaMap: {
            ...get().templateMetaMap,
            [currentTemplateId]: {
              title: template.title,
              version: template.version || '1.0.0',
              updatedAt: new Date().toISOString()
            }
          }
        })
      }
    } catch (e) {
      console.error('Failed to load template data:', e)
      set({ isLoading: false })
    }
  },

  saveToLocalStorage: () => {
    const { template, validation, preset, response, principal, principalInput, currentTemplateId } = get()

    const id = currentTemplateId || template?.id
    if (!id) return

    if (saveDebounceTimer) clearTimeout(saveDebounceTimer)

    saveDebounceTimer = setTimeout(() => {
      // 1. Save directly to local device disk via /api/fs/template/:id
      fetch(`/api/fs/template/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          template,
          validation,
          preset,
          response,
          principal,
          principalInput,
        })
      }).then(res => {
        if (res.ok) {
          console.log(`[Store] Successfully saved template ${id} to local device disk`)
        }
      }).catch(err => {
        console.warn(`[Store] Failed to save template to disk:`, err)
      })

      // 2. Fallback to localStorage
      try {
        localStorage.setItem(STORAGE_KEYS.TEMPLATE(id), JSON.stringify(template))
        localStorage.setItem(STORAGE_KEYS.VALIDATION(id), JSON.stringify(validation))
        localStorage.setItem(STORAGE_KEYS.PRESET(id), JSON.stringify(preset))
        localStorage.setItem(STORAGE_KEYS.RESPONSE(id), JSON.stringify(response))
        localStorage.setItem(STORAGE_KEYS.PRINCIPAL(id), JSON.stringify(principal))
        localStorage.setItem(STORAGE_KEYS.PRINCIPAL_INPUT(id), JSON.stringify(principalInput))
      } catch { }

      // Update ID list if new
      const { availableTemplateIds } = get()
      if (!availableTemplateIds.includes(id)) {
        const newList = [...availableTemplateIds, id]
        set({ availableTemplateIds: newList })
        localStorage.setItem(STORAGE_KEYS.ID_LIST, JSON.stringify(newList))
      }
    }, 600)
  },

  fetchLocalTemplates: async () => {
    try {
      const res = await fetch('/api/fs/templates')
      if (res.ok) {
        const json = await res.json()
        if (json.success && Array.isArray(json.templates)) {
          const metaMap: Record<string, any> = {}
          const diskIds: string[] = []
          for (const t of json.templates) {
            diskIds.push(t.id)
            metaMap[t.id] = { title: t.title, version: t.version, updatedAt: t.updatedAt }
          }
          const { availableTemplateIds } = get()
          const merged = Array.from(new Set([...diskIds, ...availableTemplateIds]))
          set({
            availableTemplateIds: merged,
            templateMetaMap: { ...get().templateMetaMap, ...metaMap },
          })
          localStorage.setItem(STORAGE_KEYS.ID_LIST, JSON.stringify(merged))
        }
      }
    } catch (e) {
      console.warn('[Store] Failed to fetch templates from disk:', e)
    }
  },

  syncFromServer: async (options) => {
    const { currentTemplateId, bearerToken } = get()
    if (!currentTemplateId || !bearerToken) throw new Error('Missing template ID or token')

    const isExtension = typeof window !== 'undefined' && window.location.protocol === 'chrome-extension:';

    // In extension, we fetch directly. In web, we use our proxy.
    const baseUrl = isExtension
      ? 'https://fasih-qd.bps.go.id'
      : '/api/proxy';

    const fetchData = async (path: string) => {
      if (isExtension) {
        console.log('[Store] Sending fetch request to background:', path);
        // Delegate fetch to background script to bypass CORS/Cookie issues
        return new Promise((resolve, reject) => {
          const win = (window as any);
          if (win.chrome && win.chrome.runtime) {
            // Safety timeout
            const timeout = setTimeout(() => {
              reject(new Error('Sync Timeout: Background script not responding'));
            }, 15000);

            win.chrome.runtime.sendMessage({
              action: 'fetchFromBps',
              path,
              token: bearerToken
            }, (response: any) => {
              clearTimeout(timeout);
              console.log('[Store] Received response from background:', !!response);
              if (response?.success) {
                resolve(response.data);
              } else {
                console.error('[Store] Background fetch failed:', response?.error);
                reject(new Error(response?.error || 'Failed to fetch via background script'));
              }
            });
          } else {
            console.error('[Store] Chrome runtime not available!');
            reject(new Error('Chrome runtime not available'));
          }
        });
      }

      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 15000)

      try {
        const response = await fetch(`${baseUrl}${path}`, {
          signal: controller.signal,
          credentials: 'include',
          cache: 'no-store',
          headers: {
            'Authorization': bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}`,
            'Accept': 'application/json, text/plain, */*',
            'X-Requested-With': 'XMLHttpRequest',
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache'
          }
        })
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
        return await response.json()
      } finally {
        clearTimeout(timer)
      }
    }

    try {
      let templatePath = `/designer/api/template/develop/file/${currentTemplateId}`;
      let validationPath = `/designer/api/template/develop/file-validation/${currentTemplateId}`;

      if (options?.templateVersion && options?.validationVersion) {
        templatePath = `/designer/api/template/file/${currentTemplateId}?templateVersion=${options.templateVersion}&validationVersion=${options.validationVersion}`;
        validationPath = `/designer/api/template/file-validation/${currentTemplateId}?templateVersion=${options.templateVersion}&validationVersion=${options.validationVersion}`;
      }

      const [template, validation] = await Promise.all([
        fetchData(templatePath),
        fetchData(validationPath)
      ])

      set({
        template,
        validation,
        componentMap: buildComponentMap(template?.components)
      })

      get().saveToLocalStorage()
      console.log('Synchronized from server correctly')
    } catch (error: any) {
      console.error('Sync from server failed:', error)
      throw error
    }
  },

  addTemplate: (templateId) => {
    const { availableTemplateIds } = get()
    if (!availableTemplateIds.includes(templateId)) {
      const newList = [...availableTemplateIds, templateId]
      set({ availableTemplateIds: newList })
      localStorage.setItem(STORAGE_KEYS.ID_LIST, JSON.stringify(newList))

      // Initialize defaults for new template ID if they don't exist
      if (!localStorage.getItem(STORAGE_KEYS.RESPONSE(templateId))) {
        localStorage.setItem(STORAGE_KEYS.RESPONSE(templateId), JSON.stringify({ answers: [] }))
      }
      if (!localStorage.getItem(STORAGE_KEYS.PRESET(templateId))) {
        localStorage.setItem(STORAGE_KEYS.PRESET(templateId), JSON.stringify({ predata: [] }))
      }
    }
  },

  switchTemplate: async (templateId) => {
    set({ currentTemplateId: templateId })
    localStorage.setItem(STORAGE_KEYS.CURRENT_ID, templateId)
    await get().loadCurrentTemplate()
  },

  deleteTemplate: (templateId) => {
    fetch(`/api/fs/template/${templateId}`, { method: 'DELETE' }).catch(() => { })
    localStorage.removeItem(STORAGE_KEYS.TEMPLATE(templateId))
    localStorage.removeItem(STORAGE_KEYS.VALIDATION(templateId))
    localStorage.removeItem(STORAGE_KEYS.PRESET(templateId))
    localStorage.removeItem(STORAGE_KEYS.RESPONSE(templateId))
    localStorage.removeItem(STORAGE_KEYS.PRINCIPAL(templateId))
    localStorage.removeItem(STORAGE_KEYS.PRINCIPAL_INPUT(templateId))
    localStorage.removeItem(`fasih_engine_cfg_${templateId}`)

    const newList = get().availableTemplateIds.filter(id => id !== templateId)
    set({ availableTemplateIds: newList })
    localStorage.setItem(STORAGE_KEYS.ID_LIST, JSON.stringify(newList))

    if (get().currentTemplateId === templateId) {
      set({ currentTemplateId: '', template: null, validation: null, preset: null, response: null, principal: null, principalInput: null })
      localStorage.setItem(STORAGE_KEYS.CURRENT_ID, '')
    }
  },

  loadBuiltInEngineVersion: async () => {
    try {
      const res = await fetch('/engine/version.json')
      if (res.ok) {
        const data = await res.json()
        if (data?.version) {
          set({ builtInEngineVersion: data.version })
          return data.version
        }
      }
    } catch { }
    return null
  },

  syncDefaultEngineFromServer: async () => {
    try {
      const res = await fetch('/api/engine/sync')
      if (res.ok) {
        const data = await res.json()
        if (data.success) {
          await get().loadBuiltInEngineVersion()
          await get().fetchEngineVersions(true)
        }
      }
    } catch (err) {
      console.warn('[Engine] Failed to sync default engine via /api/engine/sync:', err)
    }
  },

  fetchEngineVersions: async (force = false) => {
    const { lastVersionFetch, engineVersions, isFetchingVersions } = get()
    if (isFetchingVersions) return

    const now = Date.now()
    const isCacheValid = lastVersionFetch && (now - lastVersionFetch) < VERSION_CACHE_TTL_MS
    if (!force && isCacheValid && engineVersions.length > 0) return

    set({ isFetchingVersions: true })
    try {
      const isExtension = typeof window !== 'undefined' && window.location.protocol === 'chrome-extension:'
      let data: FormEngineVersion[]

      if (isExtension) {
        // Use background script to bypass CORS in extension context
        data = await new Promise((resolve, reject) => {
          const win = window as any
          const timeout = setTimeout(() => reject(new Error('Timeout fetching versions')), 15000)
          win.chrome?.runtime?.sendMessage(
            { action: 'fetchFromBps', path: '/designer/api/form-engine/list-form-engine-release', token: get().bearerToken },
            (res: any) => {
              clearTimeout(timeout)
              if (res?.success) resolve(res.data?.data ?? [])
              else reject(new Error(res?.error || 'Failed'))
            }
          )
        })
      } else {
        const { bearerToken } = get()
        const res = await fetch('/api/proxy/designer/api/form-engine/list-form-engine-release', {
          headers: bearerToken ? { Authorization: bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}` } : {}
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const json = await res.json()
        data = json.data ?? []
      }

      // Filter: only formEngineId === 2, sort newest first by createdAt
      const filtered = data
        .filter((v) => v.formEngineId === 2)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

      localStorage.setItem(STORAGE_KEYS.ENGINE_VERSIONS, JSON.stringify(filtered))
      localStorage.setItem(STORAGE_KEYS.ENGINE_VERSIONS_TS, String(now))
      set({ engineVersions: filtered, lastVersionFetch: now })

      // Auto-sync if server has a newer release than current default builtIn version
      const latestServerVersion = filtered[0]?.version
      const currentBuiltIn = get().builtInEngineVersion
      if (latestServerVersion && currentBuiltIn && latestServerVersion !== currentBuiltIn) {
        console.log(`[Engine] New server engine release v${latestServerVersion} detected (current default is v${currentBuiltIn}). Syncing...`)
        get().syncDefaultEngineFromServer()
      }
    } catch (e: any) {
      console.error('[Engine] Failed to fetch versions:', e)
    } finally {
      set({ isFetchingVersions: false })
    }
  },

  setSelectedEngineVersion: (version) => {
    set({ selectedEngineVersion: version })
    if (version) {
      localStorage.setItem(STORAGE_KEYS.SELECTED_ENGINE, version)
    } else {
      localStorage.removeItem(STORAGE_KEYS.SELECTED_ENGINE)
    }
  },

  downloadEngineVersion: async (versionObj) => {
    const { isDownloadingVersion } = get()
    if (isDownloadingVersion) return

    set({ isDownloadingVersion: versionObj.version, downloadProgress: 0 })
    try {
      // Download the zip file via proxy
      const isExtension = typeof window !== 'undefined' && window.location.protocol === 'chrome-extension:'
      let zipBuffer: ArrayBuffer

      if (isExtension) {
        // Can't stream binary in extension message; direct fetch attempt
        const res = await fetch(versionObj.linkDownload)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        zipBuffer = await res.arrayBuffer()
      } else {
        const { bearerToken } = get()
        // Encode the download URL to proxy it
        const proxyUrl = `/api/proxy/mobile/assignment-sync/api/mobile/template/download-form-engine?formEngineId=2&version=${encodeURIComponent(versionObj.version)}`
        const res = await fetch(proxyUrl, {
          headers: bearerToken ? { Authorization: bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}` } : {}
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)

        // Read with progress tracking
        const contentLength = res.headers.get('Content-Length')
        const totalBytes = contentLength ? parseInt(contentLength) : 0
        const reader = res.body!.getReader()
        const chunks: Uint8Array[] = []
        let received = 0

        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          if (value) {
            chunks.push(value)
            received += value.byteLength
            if (totalBytes > 0) {
              set({ downloadProgress: Math.round((received / totalBytes) * 80) })
            }
          }
        }

        const blob = new Blob(chunks as any[])
        zipBuffer = await blob.arrayBuffer()
      }

      set({ downloadProgress: 85 })

      // Dynamically import JSZip to unzip
      const JSZip = (await import('jszip')).default
      const zip = await JSZip.loadAsync(zipBuffer)

      set({ downloadProgress: 90 })

      // Extract JS and CSS from the zip
      // Expected structure: fasih-form/fasih-form.umd.js and fasih-form/style.css
      let jsContent = ''
      let cssContent = ''

      const jsFile = zip.file(/\.umd\.js$/i)[0] ?? zip.file(/fasih-form.*\.js$/i)[0]
      const cssFile = zip.file(/style\.css$/i)[0] ?? zip.file(/\.css$/i)[0]

      if (jsFile) jsContent = await jsFile.async('string')
      if (cssFile) cssContent = await cssFile.async('string')

      if (!jsContent) throw new Error('JS file not found in zip')

      set({ downloadProgress: 95 })

      await saveEngine(versionObj.version, jsContent, cssContent)

      set({ downloadProgress: 100 })

      // Refresh stored versions list
      await get().refreshStoredVersions()
    } catch (e: any) {
      console.error('[Engine] Download failed:', e)
      throw e
    } finally {
      setTimeout(() => set({ isDownloadingVersion: null, downloadProgress: 0 }), 500)
    }
  },

  deleteLocalEngineVersion: async (version) => {
    await deleteEngine(version)
    const { selectedEngineVersion } = get()
    if (selectedEngineVersion === version) {
      get().setSelectedEngineVersion(null)
    }
    await get().refreshStoredVersions()
  },

  refreshStoredVersions: async () => {
    const stored = await getStoredVersions()
    set({ storedEngineVersions: stored })
  },

  fetchAssignmentData: async (assignmentId, options = { withDetail: true }) => {
    const { bearerToken } = get()
    if (!bearerToken) throw new Error('Missing token')

    const isExtension = typeof window !== 'undefined' && window.location.protocol === 'chrome-extension:'
    const path = `/app/api/assignment-general/api/assignment/get-by-assignment-id?assignmentId=${assignmentId}`
    const baseUrl = isExtension ? 'https://fasih-sm.bps.go.id' : '/api/proxy-sm'

    try {
      let result: any;
      if (isExtension) {
        result = await new Promise((resolve, reject) => {
          const win = window as any
          const timeout = setTimeout(() => reject(new Error('Timeout fetching assignment')), 15000)
          win.chrome?.runtime?.sendMessage(
            { action: 'fetchFromBps', path, token: bearerToken, domain: baseUrl },
            (res: any) => {
              clearTimeout(timeout)
              if (res?.success) resolve(res.data)
              else reject(new Error(res?.error || 'Failed'))
            }
          )
        })
      } else {
        const res = await fetch(`${baseUrl}${path}`, {
          headers: bearerToken ? { Authorization: bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}` } : {}
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        result = await res.json()
      }

      // Simpan raw response agar bisa di-download
      set({ lastAssignmentRaw: result })

      // Ekstrak meta: listing & mode jika withDetail == true
      if (options?.withDetail) {
        const listing = result?.data?.listing === true || result?.data?.listing === 'true'
        const rawMode: string = String(result?.data?.mode ?? '')
        // mode dari API bisa berbentuk '[CAPI]', '[CAWI]', dll — ambil nilai dalam tanda kurung siku
        const modeMatch = rawMode.match(/\[([A-Z]+)\]/)
        const mode = modeMatch ? modeMatch[1] : rawMode || 'CAPI'
        const initialMode = listing ? '1' : '2'
        set({ assignmentMeta: { listing, mode } })
        get().setEngineConfig({ mode, initialMode })
      }

      if (result?.data?.pre_defined_data) {
        try {
          const preDataObj = JSON.parse(result.data.pre_defined_data)
          get().setPreset(preDataObj)
        } catch (e) {
          console.error('Failed to parse pre_defined_data', e)
        }
      }

      if (result?.data?.data) {
        try {
          const dataObj = JSON.parse(result.data.data)
          get().setResponse(dataObj)
        } catch (e) {
          console.error('Failed to parse data', e)
        }
      }
      set({ assignmentId })
      localStorage.setItem(STORAGE_KEYS.ASSIGNMENT_ID, assignmentId)
    } catch (error: any) {
      console.error('Failed to fetch assignment data:', error)
      throw error
    }
  },

  downloadAssignmentJson: () => {
    const { lastAssignmentRaw, assignmentId } = get()
    if (!lastAssignmentRaw) {
      console.warn('No raw assignment data to download')
      return
    }

    let parsed: any
    try {
      parsed = typeof lastAssignmentRaw?.data?.data === 'string'
        ? JSON.parse(lastAssignmentRaw.data.data)
        : lastAssignmentRaw?.data?.data
    } catch (e) {
      console.error('Failed to parse data.data for download', e)
      return
    }

    if (parsed == null) {
      console.warn('data.data is empty, nothing to download')
      return
    }

    const blob = new Blob([JSON.stringify(parsed, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `assignment_${assignmentId || 'data'}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  },
}))
