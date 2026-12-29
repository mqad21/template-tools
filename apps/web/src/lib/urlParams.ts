export const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const UUID_MATCH_REGEX = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

const IGNORED_PATHS = new Set([
  '',
  'index.html',
  'web',
  'assets',
  'api',
  'proxy',
  'proxy-sm',
  'proxy-qd',
  'favicon.ico',
  'vite.svg',
]);

export interface ParsedUrlParams {
  templateId?: string;
  assignmentId?: string;
  token?: string;
  viewMode?: 'preview' | 'split' | 'builder';
  previewMode?: 'mobile' | 'desktop';
  sidebarMode?: 'components' | 'presets' | 'responses' | 'template' | 'validation' | 'principals' | 'assignment';
  selectedDataKey?: string;
}

/**
 * Extracts templateId and other configuration parameters from:
 * 1. Query parameters (?templateId=..., ?id=..., ?uuid=..., ?assignmentId=...)
 * 2. URL Path (/02253659-12a6-4889-b66a-ac4e9c218d4d or /template/02253659-...)
 * 3. Hash (#/02253659-... or #02253659-...)
 */
export function extractUrlParams(): ParsedUrlParams {
  if (typeof window === 'undefined') return {};

  const result: ParsedUrlParams = {};
  const searchParams = new URLSearchParams(window.location.search);

  // 1. Template ID from Query Params
  let templateId = searchParams.get('templateId') ||
                   searchParams.get('template') ||
                   searchParams.get('id') ||
                   searchParams.get('uuid');

  // 2. Template ID from Pathname (e.g. /02253659-12a6-4889-b66a-ac4e9c218d4d or /template/02253659-...)
  if (!templateId) {
    const rawSegments = window.location.pathname.split('/').filter(Boolean);

    // Look for UUID in any path segment
    for (const seg of rawSegments) {
      if (UUID_REGEX.test(seg)) {
        templateId = seg;
        break;
      }
    }

    // Look for /template/:id or /t/:id
    if (!templateId) {
      for (let i = 0; i < rawSegments.length; i++) {
        if ((rawSegments[i] === 'template' || rawSegments[i] === 't') && rawSegments[i + 1]) {
          templateId = rawSegments[i + 1];
          break;
        }
      }
    }

    // Look for single non-static segment (in case template ID is not standard UUID)
    if (!templateId && rawSegments.length === 1) {
      const seg = rawSegments[0];
      if (!IGNORED_PATHS.has(seg.toLowerCase()) && !seg.includes('.')) {
        templateId = seg;
      }
    }
  }

  // 3. Template ID & params from Hash (e.g. #/02253659-... or #02253659-...)
  if (window.location.hash) {
    const hash = window.location.hash.replace(/^#\/?/, '');
    const [hashPath, hashQuery] = hash.split('?');
    if (hashQuery) {
      const hashParams = new URLSearchParams(hashQuery);
      if (!templateId) {
        templateId = hashParams.get('templateId') ||
                     hashParams.get('template') ||
                     hashParams.get('id') ||
                     hashParams.get('uuid');
      }
      if (!result.assignmentId) result.assignmentId = hashParams.get('assignmentId') || hashParams.get('assignment') || undefined;
      if (!result.token) result.token = hashParams.get('token') || hashParams.get('bearer') || hashParams.get('bearerToken') || undefined;
      if (!result.selectedDataKey) result.selectedDataKey = hashParams.get('dataKey') || hashParams.get('key') || hashParams.get('component') || undefined;
    }

    if (!templateId && hashPath) {
      const match = hashPath.match(UUID_MATCH_REGEX);
      if (match) {
        templateId = match[0];
      } else {
        const hashSegments = hashPath.split('/').filter(Boolean);
        const lastSeg = hashSegments[hashSegments.length - 1];
        if (lastSeg && !IGNORED_PATHS.has(lastSeg.toLowerCase()) && !lastSeg.includes('.')) {
          templateId = lastSeg;
        }
      }
    }
  }

  if (templateId) {
    result.templateId = templateId;
  }

  // 4. Other URL parameters
  const assignmentId = searchParams.get('assignmentId') || searchParams.get('assignment');
  if (assignmentId) result.assignmentId = assignmentId;

  const token = searchParams.get('token') || searchParams.get('bearer') || searchParams.get('bearerToken');
  if (token) result.token = token;

  const view = (searchParams.get('view') || searchParams.get('mode'))?.toLowerCase();
  if (view === 'canvas' || view === 'builder') {
    result.viewMode = 'builder';
  } else if (view === 'preview' || view === 'split') {
    result.viewMode = view;
  }

  const preview = searchParams.get('preview') || searchParams.get('previewMode');
  if (preview === 'mobile' || preview === 'desktop') {
    result.previewMode = preview;
  }

  const tab = searchParams.get('tab') || searchParams.get('sidebar');
  if (
    tab === 'components' ||
    tab === 'presets' ||
    tab === 'responses' ||
    tab === 'template' ||
    tab === 'validation' ||
    tab === 'principals' ||
    tab === 'assignment'
  ) {
    result.sidebarMode = tab;
  }

  const dataKey = searchParams.get('dataKey') || searchParams.get('key') || searchParams.get('component');
  if (dataKey) result.selectedDataKey = dataKey;

  return result;
}

/**
 * Synchronizes browser URL history to reflect the current template without triggering page reloads.
 */
export function syncUrlWithTemplate(templateId: string, options?: { replace?: boolean }) {
  if (typeof window === 'undefined') return;

  const isExtension = window.location.protocol === 'chrome-extension:' ||
                      !!(window as any).chrome?.runtime?.id;

  if (isExtension) {
    try {
      const currentUrl = new URL(window.location.href);
      if (templateId) {
        currentUrl.searchParams.set('templateId', templateId);
      } else {
        currentUrl.searchParams.delete('templateId');
      }
      if (options?.replace) {
        window.history.replaceState(null, '', currentUrl.toString());
      } else {
        window.history.pushState(null, '', currentUrl.toString());
      }
    } catch {
      // Fallback or ignore in restricted contexts
    }
    return;
  }

  try {
    const currentUrl = new URL(window.location.href);
    // Remove query params that duplicate the path route
    currentUrl.searchParams.delete('templateId');
    currentUrl.searchParams.delete('template');
    currentUrl.searchParams.delete('id');
    currentUrl.searchParams.delete('uuid');

    const searchStr = currentUrl.search;
    const hashStr = currentUrl.hash;
    const newPath = templateId ? `/${templateId}${searchStr}${hashStr}` : `/${searchStr}${hashStr}`;

    const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentFull === newPath) return;

    if (options?.replace) {
      window.history.replaceState({ templateId }, '', newPath);
    } else {
      window.history.pushState({ templateId }, '', newPath);
    }
  } catch (e) {
    console.warn('[syncUrlWithTemplate] Error updating history:', e);
  }
}
