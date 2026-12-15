/**
 * Vertical BlockPlugin Barrel (`src/modular/blocks/index.ts`).
 *
 * Registers core PoC vertical blocks (`mla`, `moe`, `vae`) without importing
 * any `atlas3d.ts` or `three` module.
 */
export * from './types'
export * from './registry'
export * from './runner'

export { mlaBlock, type MlaDetectedSpec } from './mla'
export { moeBlock, buildMoeRoutingForSpec, type MoeDetectedSpec } from './moe'
export {
  vaeBlock,
  computeVaeDownsampleFactor,
  inferVaeComponentKind,
  type VaeDetectedSpec,
} from './vae'

import { registerBlockPlugin } from './registry'
import { mlaBlock } from './mla'
import { moeBlock } from './moe'
import { vaeBlock } from './vae'

export function registerBuiltinBlockPlugins(): void {
  registerBlockPlugin(mlaBlock)
  registerBlockPlugin(moeBlock)
  registerBlockPlugin(vaeBlock)
}

registerBuiltinBlockPlugins()
