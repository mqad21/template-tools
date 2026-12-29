import { useStore } from '../store/useStore'

export interface QdApiResponse<T = any> {
  success?: boolean
  status?: string | number
  message?: string
  data: T
}

export interface QdSectionItem {
  id: string
  name: string
  templateId?: string
  sectionType?: number
  type?: number
  dataKey?: string
  enableCondition?: string
  readOnlyCondition?: string
  disablingCondition?: string
  componentEnable?: string[]
  description?: string
  position?: number
  statusApproval?: string
  [key: string]: any
}

export interface QdComponentItem {
  id: string
  label: string
  type: number // 0: section, 1: subsection, 2: question
  questionTypeId?: number
  sectionId?: string
  parentId?: string | null
  dataKey?: string
  children?: QdComponentItem[]
  position?: number
  required?: boolean
  enableCondition?: string
  readOnlyCondition?: string
  options?: any[]
  [key: string]: any
}

export interface QdQuestionType {
  id: number
  name: string
  description?: string
}

/**
 * Generic caller to FASIH Questionnaire Designer (QD) backend API.
 * Uses Vite proxy (/api/proxy) or background extension script based on environment.
 */
export async function callQdApi<T = any>(
  path: string,
  options?: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
    body?: any
    headers?: Record<string, string>
  }
): Promise<any> {
  const store = useStore.getState()
  const bearerToken = store.bearerToken || ''
  const sessionCookie = store.sessionCookie || ''
  const isExtension = typeof window !== 'undefined' && window.location.protocol === 'chrome-extension:'
  const method = options?.method || 'GET'

  // Determine token vs cookie
  let token = bearerToken ? (bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}`) : ''
  let cookieStr = sessionCookie

  // Auto-detect if bearerToken field actually holds a Cookie string (e.g. pasted from cURL / F12)
  if (bearerToken && (bearerToken.includes('SESSION=') || bearerToken.includes('XSRF-TOKEN='))) {
    if (!cookieStr) cookieStr = bearerToken
    token = 'Bearer null'
  }

  // Extract XSRF token if present
  let xsrfToken = ''
  if (cookieStr) {
    const m = cookieStr.match(/XSRF-TOKEN=([^;]+)/)
    if (m && m[1]) xsrfToken = decodeURIComponent(m[1])
  }

  if (isExtension) {
    return new Promise((resolve, reject) => {
      const win = window as any
      if (win.chrome && win.chrome.runtime) {
        win.chrome.runtime.sendMessage(
          {
            action: 'fetchFromBps',
            path,
            method,
            body: options?.body,
            token: token || undefined,
            domain: 'https://fasih-survey.bps.go.id',
          },
          (response: any) => {
            if (response?.success) {
              resolve(response.data)
            } else {
              reject(new Error(response?.error || `API call failed: ${path}`))
            }
          }
        )
      } else {
        reject(new Error('Chrome extension runtime unavailable'))
      }
    })
  }

  const baseUrl = '/api/proxy-qd'
  const headers: Record<string, string> = {
    Accept: 'application/json, text/plain, */*',
    'X-Requested-With': 'XMLHttpRequest',
    ...(options?.headers || {}),
  }

  if (token) {
    headers['Authorization'] = token
  }
  if (cookieStr) {
    headers['x-cookie'] = cookieStr
  }
  if (xsrfToken) {
    headers['x-xsrf-token'] = xsrfToken
  }

  const fetchOptions: RequestInit = {
    method,
    headers,
    cache: 'no-store',
  }

  if (method !== 'GET' && options?.body !== undefined) {
    headers['Content-Type'] = 'application/json'
    fetchOptions.body = JSON.stringify(options.body)
  }

  const res = await fetch(`${baseUrl}${path}`, fetchOptions)
  if (!res.ok) {
    let errText = ''
    try {
      const errJson = await res.json()
      errText = errJson?.message || errJson?.error || JSON.stringify(errJson)
    } catch {
      errText = await res.text()
    }
    throw new Error(`QD API Error [${res.status}]: ${errText || res.statusText}`)
  }

  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

// -------------------------------------------------------------
// Section (Blok) APIs
// -------------------------------------------------------------

export async function apiListSections(templateId: string): Promise<QdSectionItem[]> {
  const res = await callQdApi<any>(`/designer/api/section/list-section-by-template/${templateId}`)
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  return []
}

export async function apiGetSection(sectionId: string): Promise<QdSectionItem> {
  const res = await callQdApi<any>(`/designer/api/section/get-section/${sectionId}`)
  return res?.data || res
}

export async function apiSaveSection(sectionData: Partial<QdSectionItem> & { templateId: string; reffTemplateId?: string }): Promise<any> {
  return callQdApi('/designer/api/section/save-section', {
    method: 'POST',
    body: sectionData,
  })
}

export async function apiDeleteSection(sectionId: string): Promise<any> {
  return callQdApi(`/designer/api/section/delete-section/${sectionId}`, {
    method: 'POST',
  })
}

export async function apiMoveSection(sectionId: string, position: number): Promise<any> {
  return callQdApi('/designer/api/section/move-section-position', {
    method: 'POST',
    body: { id: sectionId, position },
  })
}

// -------------------------------------------------------------
// Component (Question) APIs
// -------------------------------------------------------------

export async function apiListComponentsBySection(sectionId: string): Promise<QdComponentItem[]> {
  const res = await callQdApi<any>(`/designer/api/component/list-component-by-section/${sectionId}`)
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  return []
}

export async function apiGetComponentDetail(componentId: string): Promise<QdComponentItem> {
  const res = await callQdApi<any>(`/designer/api/component/get-detail-component/${componentId}`)
  return res?.data || res
}

export async function apiSaveQuestion(questionData: any): Promise<any> {
  return callQdApi('/designer/api/component/save-question', {
    method: 'POST',
    body: questionData,
  })
}

export async function apiDeleteComponent(componentId: string): Promise<any> {
  return callQdApi(`/designer/api/component/delete-component?id=${componentId}`, {
    method: 'POST',
  })
}

export async function apiMoveComponent(
  componentId: string,
  position: number,
  parentId: string | null = null
): Promise<any> {
  return callQdApi('/designer/api/component/move-component-subsection', {
    method: 'POST',
    body: {
      id: componentId,
      position,
      parentId,
    },
  })
}

export async function apiMoveComponentToAnotherSection(componentId: string, sectionId: string): Promise<any> {
  return callQdApi(`/designer/api/component/move-component-different-section/${sectionId}`, {
    method: 'POST',
    body: { id: componentId },
  })
}

export async function apiListQuestionTypes(): Promise<QdQuestionType[]> {
  const res = await callQdApi<any>('/designer/api/component/list-question-type')
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  return []
}

// -------------------------------------------------------------
// Template compile & detail APIs
// -------------------------------------------------------------

export async function apiDetailTemplate(templateId: string): Promise<any> {
  const res = await callQdApi(`/designer/api/template/detail-template/${templateId}`)
  return res?.data || res
}

export async function apiCompileTemplate(templateId: string): Promise<any> {
  return callQdApi(`/designer/api/template/compile-template/${templateId}`)
}

export async function apiSaveTemplate(templateData: any): Promise<any> {
  return callQdApi('/designer/api/template/save-template', {
    method: 'POST',
    body: templateData,
  })
}

export async function apiSavePredefineTemplate(templateData: any): Promise<any> {
  return callQdApi('/designer/api/template/save-predefine-template', {
    method: 'POST',
    body: templateData,
  })
}

/**
 * Recursively retrieves sections and components from FASIH Questionnaire Designer API
 * and maps each `dataKey` to its server database UUID `id`, `sectionId`, `parentId`, and `position`.
 */
export async function syncComponentMetadataFromQd(templateId: string): Promise<Record<string, {
  id: string
  sectionId?: string
  parentId: string | null
  position?: number
  label?: string
  type?: number
}>> {
  const map: Record<string, {
    id: string
    sectionId?: string
    parentId: string | null
    position?: number
    label?: string
    type?: number
  }> = {}

  try {
    const sections = await apiListSections(templateId)
    for (const section of sections) {
      if (section.dataKey) {
        map[section.dataKey] = {
          id: section.id,
          sectionId: section.id,
          parentId: null,
          position: section.position,
          label: section.name,
          type: section.type || 1,
        }
      }

      // Fetch components for this section
      try {
        const components = await apiListComponentsBySection(section.id)
        const walk = (list: QdComponentItem[], parentId: string | null = null) => {
          if (!Array.isArray(list)) return
          for (const item of list) {
            if (item.dataKey) {
              map[item.dataKey] = {
                id: item.id,
                sectionId: section.id,
                parentId: item.parentId !== undefined ? item.parentId : parentId,
                position: item.position,
                label: item.label,
                type: item.type,
              }
            }
            const children = (item.children || item.components || (item as any).childs) as QdComponentItem[] | undefined
            if (Array.isArray(children) && children.length > 0) {
              walk(children, item.id)
            }
          }
        }
        walk(components)
      } catch (compErr) {
        console.warn(`[QD Sync] Failed to fetch components for section ${section.id}:`, compErr)
      }
    }
  } catch (err) {
    console.warn(`[QD Sync] Failed to fetch sections for template ${templateId}:`, err)
  }

  return map
}
