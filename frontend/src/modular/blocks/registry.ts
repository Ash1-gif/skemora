/**
 * Vertical BlockPlugin Registry (`src/modular/blocks/registry.ts`).
 *
 * Pure core registry with zero `three`, `react`, `visualization/`, or network imports.
 */
import type { BlockDetectContext, BlockPlugin, BlockPluginRole } from './types'

const BLOCK_PLUGINS = new Map<string, BlockPlugin<unknown>>()

export function registerBlockPlugin<TSpec>(plugin: BlockPlugin<TSpec>): void {
  BLOCK_PLUGINS.set(plugin.id, plugin as BlockPlugin<unknown>)
}

export function getBlockPlugin(id: string): BlockPlugin<unknown> | undefined {
  return BLOCK_PLUGINS.get(id)
}

export function listBlockPlugins(role?: BlockPluginRole): BlockPlugin<unknown>[] {
  const all = Array.from(BLOCK_PLUGINS.values())
  return role ? all.filter(p => p.role === role) : all
}

export function findMatchingBlockPlugin(
  role: BlockPluginRole,
  ctx: BlockDetectContext,
): { plugin: BlockPlugin<unknown>; detected: unknown } | null {
  for (const plugin of BLOCK_PLUGINS.values()) {
    if (plugin.role !== role) continue
    const detected = plugin.detect(ctx)
    if (detected !== null) {
      return { plugin, detected }
    }
  }
  return null
}

export function matchAllBlockPlugins(
  ctx: BlockDetectContext,
): Array<{ plugin: BlockPlugin<unknown>; detected: unknown }> {
  const matches: Array<{ plugin: BlockPlugin<unknown>; detected: unknown }> = []
  for (const plugin of BLOCK_PLUGINS.values()) {
    const detected = plugin.detect(ctx)
    if (detected !== null) {
      matches.push({ plugin, detected })
    }
  }
  return matches
}
