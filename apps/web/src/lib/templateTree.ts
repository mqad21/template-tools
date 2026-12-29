import type { Component } from '@fasih-form-studio/shared'

/**
 * Pure, immutable helpers for manipulating the FASIH `components: Component[][]` tree.
 * Real templates keep all siblings inside a single row (`[[a, b, c]]`), so
 * "append" targets the last row and relative inserts stay in the target's row.
 */
export type Rows = Component[][]
export type DropPosition = 'before' | 'after' | 'inside'

/** Wrap loose items into rows so the rest of the helpers can assume Component[][]. */
export function normalizeRows(raw: any): Rows {
  if (!Array.isArray(raw)) return []
  return raw
    .filter(Boolean)
    .map((row: any) => (Array.isArray(row) ? row.filter(Boolean) : [row]))
}

export function collectDataKeys(rows: any, into: Set<string> = new Set()): Set<string> {
  for (const row of normalizeRows(rows)) {
    for (const c of row) {
      if (c.dataKey) into.add(c.dataKey)
      if (c.components) collectDataKeys(c.components, into)
    }
  }
  return into
}

/** `base`, `base_2`, `base_3`... first one not present in `taken`. */
export function generateUniqueDataKey(base: string, taken: Set<string>): string {
  const clean = (base || 'question').replace(/[^\w@$]/g, '_')
  if (!taken.has(clean)) return clean
  let i = 2
  while (taken.has(`${clean}_${i}`)) i++
  return `${clean}_${i}`
}

export function removeFromRows(rows: any, dataKey: string): { rows: Rows; removed: Component | null } {
  let removed: Component | null = null
  const walk = (rs: Rows): Rows => {
    const out: Rows = []
    for (const row of rs) {
      const newRow: Component[] = []
      for (const c of row) {
        if (c.dataKey === dataKey) {
          removed = c
          continue
        }
        newRow.push(c.components ? { ...c, components: walk(normalizeRows(c.components)) } : c)
      }
      if (newRow.length) out.push(newRow)
    }
    return out
  }
  const result = walk(normalizeRows(rows))
  return { rows: result, removed }
}

/** Insert `comp` before or after `targetKey`. If target is in its own row, creates a new row before/after; otherwise inserts side-by-side. */
export function insertRelative(rows: any, targetKey: string, comp: Component, where: 'before' | 'after'): Rows | null {
  let done = false
  const walk = (rs: Rows): Rows => {
    const out: Rows = []
    for (const row of rs) {
      if (!done) {
        const idx = row.findIndex(c => c.dataKey === targetKey)
        if (idx !== -1) {
          done = true
          if (row.length === 1) {
            // Target is a standalone single question row: insert as separate row before or after
            if (where === 'before') {
              out.push([comp])
              out.push(row)
            } else {
              out.push(row)
              out.push([comp])
            }
          } else {
            // Target is inside a multi-column row: insert side by side in that row
            const copy = [...row]
            copy.splice(where === 'before' ? idx : idx + 1, 0, comp)
            out.push(copy)
          }
          continue
        }
      }
      out.push(
        row.map(c => (c.components && !done ? { ...c, components: walk(normalizeRows(c.components)) } : c))
      )
    }
    return out
  }
  const result = walk(normalizeRows(rows))
  return done ? result : null
}

/** Append `comp` to the children of `parentKey` (or the root when null). Returns null if parent not found. */
export function appendInside(rows: any, parentKey: string | null, comp: Component, index?: number): Rows | null {
  const append = (existing: any): Rows => {
    const rs = normalizeRows(existing)
    if (rs.length === 0) return [[comp]]
    const last = [...rs[rs.length - 1]]
    last.splice(index === undefined ? last.length : Math.max(0, Math.min(index, last.length)), 0, comp)
    return [...rs.slice(0, -1), last]
  }
  if (parentKey === null) return append(rows)

  let done = false
  const walk = (rs: Rows): Rows =>
    rs.map(row =>
      row.map(c => {
        if (done) return c
        if (c.dataKey === parentKey) {
          done = true
          return { ...c, components: append(c.components) }
        }
        return c.components ? { ...c, components: walk(normalizeRows(c.components)) } : c
      })
    )
  const result = walk(normalizeRows(rows))
  return done ? result : null
}

export function findComponent(rows: any, dataKey: string): Component | null {
  for (const row of normalizeRows(rows)) {
    for (const c of row) {
      if (c.dataKey === dataKey) return c
      if (c.components) {
        const found = findComponent(c.components, dataKey)
        if (found) return found
      }
    }
  }
  return null
}

/** True when `maybeDescendantKey` lives anywhere under `ancestor` (used to block dropping into itself). */
export function isDescendant(ancestor: Component, maybeDescendantKey: string): boolean {
  return findComponent(ancestor.components, maybeDescendantKey) !== null
}

/**
 * Deep clone with every dataKey in the subtree renamed to a unique one.
 * Returns the clone plus the old->new key mapping (so validations can be cloned too).
 */
export function cloneWithUniqueKeys(comp: Component, taken: Set<string>): { clone: Component; keyMap: Record<string, string> } {
  const keyMap: Record<string, string> = {}
  const walk = (c: Component): Component => {
    const copy: Component = JSON.parse(JSON.stringify({ ...c, components: undefined }))
    const newKey = generateUniqueDataKey(`${c.dataKey}_copy`, taken)
    taken.add(newKey)
    keyMap[c.dataKey] = newKey
    copy.dataKey = newKey
    if (c.components) {
      copy.components = normalizeRows(c.components).map(row => row.map(walk))
    } else {
      delete copy.components
    }
    return copy
  }
  return { clone: walk(comp), keyMap }
}

export function countChildren(comp: Component): number {
  return normalizeRows(comp.components).reduce((n, row) => n + row.length, 0)
}

export interface NodeLocation {
  parent: Component | null
  parentId: string | null
  sectionId: string | null
  position: number
  totalSiblings: number
  siblings: Component[]
}

/**
 * Finds the parent container and exact 0-indexed position of a node among its siblings.
 * Corresponds to FASIH QD API requirements:
 * - Direct children of a Section (type 1) or root have parentId: null
 * - Children of a Subsection/container with an ID have parentId: parent.id
 * - position: 0-indexed position among siblings in that container/section
 */
export function findNodeLocation(
  rows: any,
  dataKey: string,
  currentParent: Component | null = null,
  currentSection: Component | null = null
): NodeLocation | null {
  const normalized = normalizeRows(rows)
  const flattened = normalized.flat()
  const idx = flattened.findIndex(c => c.dataKey === dataKey)
  if (idx !== -1) {
    const isSectionParent = currentParent ? currentParent.type === 1 : false
    const parentId = currentParent ? (isSectionParent ? null : (currentParent.id || null)) : null
    const sectionId = currentSection?.id || (isSectionParent ? currentParent?.id : null) || null
    return {
      parent: currentParent,
      parentId,
      sectionId,
      position: idx,
      totalSiblings: flattened.length,
      siblings: flattened,
    }
  }

  for (const c of flattened) {
    if (c.components) {
      const nextSection = c.type === 1 ? c : currentSection
      const found = findNodeLocation(c.components, dataKey, c, nextSection)
      if (found) return found
    }
  }
  return null
}
