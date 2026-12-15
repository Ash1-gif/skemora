/**
 * 3D Atlas BlockPlugin Registry (`src/modular/blocks/atlas3dRegistry.ts`).
 *
 * ONLY imported inside `src/visualization/diagram/atlas/*` (lazy WebGL2 3D chunk)
 * so `three` never enters `modular-core`, `modular-blocks`, or `index.js`.
 */
import type { BlockPlugin3D } from './atlas3dTypes'

const BLOCK_3D_PLUGINS = new Map<string, BlockPlugin3D>()

export function registerBlock3D(plugin: BlockPlugin3D): void {
  BLOCK_3D_PLUGINS.set(plugin.blockId, plugin)
}

export function getBlock3D(blockId: string): BlockPlugin3D | undefined {
  return BLOCK_3D_PLUGINS.get(blockId)
}

export function listBlocks3D(): BlockPlugin3D[] {
  return Array.from(BLOCK_3D_PLUGINS.values())
}
