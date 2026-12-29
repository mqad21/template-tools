import { useStore } from '../../store/useStore'
import { ComponentType, createDefaultComponent, isContainerType } from '../../lib/componentCatalog'
import { collectDataKeys, type DropPosition } from '../../lib/templateTree'

export const DND_PALETTE = 'application/x-fasih-palette'
export const DND_NODE = 'application/x-fasih-node'

function rootAncestor(dataKey: string): string {
  const { parentMap } = useStore.getState()
  let cur = dataKey
  while (parentMap[cur]) cur = parentMap[cur] as string
  return cur
}

/** Last top-level block's key, used as fallback target for questions added with nothing selected. */
function lastRootKey(): string | null {
  const { template } = useStore.getState()
  const rows: any[][] = Array.isArray(template?.components) ? template.components : []
  const last = rows.flat().filter(Boolean).pop()
  return last?.dataKey ?? null
}

/**
 * Create a component of `type` and place it relative to `targetKey`.
 * With no target: inside the selected container / after the selected leaf, else the last block (or root for Sections).
 */
export function addComponentOfType(type: number, targetKey?: string | null, position: DropPosition = 'inside') {
  const store = useStore.getState()
  if (!store.template) return
  const taken = collectDataKeys(store.template.components)
  const comp = createDefaultComponent(type, taken)

  let target = targetKey ?? null
  let pos = position
  if (targetKey === undefined || targetKey === null) {
    const sel = store.selectedDataKey ? store.componentMap[store.selectedDataKey] : null
    if (sel) {
      target = sel.dataKey
      pos = isContainerType(sel.type) ? 'inside' : 'after'
    } else {
      target = type === ComponentType.Section ? null : lastRootKey()
      pos = 'inside'
    }
  }

  // Sections only live at the root: put them after the top-level block that was targeted.
  if (type === ComponentType.Section && target) {
    target = rootAncestor(target)
    pos = 'after'
  }

  if (!target) {
    store.addComponent(null, comp)
    return
  }
  if (pos === 'inside') {
    store.addComponent(target, comp)
    return
  }
  const parent = useStore.getState().parentMap[target] ?? null
  store.addComponent(parent, comp)
  useStore.getState().moveComponent(comp.dataKey, target, pos)
}

export function moveNode(sourceKey: string, targetKey: string, position: DropPosition) {
  useStore.getState().moveComponent(sourceKey, targetKey, position)
}
