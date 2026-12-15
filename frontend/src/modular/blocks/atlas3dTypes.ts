/**
 * 3D Atlas Extension Contracts for Vertical BlockPlugins (`src/modular/blocks/atlas3dTypes.ts`).
 *
 * Kept strictly separate from `blocks/types.ts` and `blocks/<name>/index.ts` so `three`
 * and `visualization/diagram/atlas/*` stay 100% inside the lazy 3D WebGL2 chunk.
 */
import type { ConcreteTopologyNode, DomainFamilyId } from '../../engine/domains/types'
import type { ArchSpec } from '../../engine/spec'
import type { AtlasBlock, AtlasBuilder, FlowPair } from '../../visualization/diagram/atlas/core'
import type { LayerCfg } from '../../visualization/diagram/atlas/layerConfig'
import type { FfnResult, LayerCtx, MixerResult } from '../../visualization/diagram/atlas/parts/context'

export interface ComposableBlock3DMotifContext {
  b: AtlasBuilder
  domainFamily: DomainFamilyId
  subfamilyId: string
  node: ConcreteTopologyNode
  mainBlk: AtlasBlock
  opBlk: AtlasBlock
  stageId: string
  xc: number
  y: number
  nodeIndex: number
  totalNodes: number
}

export interface ComposableBlock3DMotifResult {
  extraBlockIds: string[]
  extraPairs: FlowPair[]
  extraFocusIds: string[]
}

export interface BlockPlugin3D {
  /** Matches `BlockPlugin.id` (e.g. `block.mla`, `block.moe`, `block.vae`). */
  blockId: string
  /** Flow IDs owned and registered by this 3D block builder. */
  ownedFlowIds: readonly string[]
  /** Optional ArchPlugin-like adjustment for per-layer 3D config. */
  adjustTextLayerCfg?: (cfg: LayerCfg, spec: ArchSpec, layer: number) => LayerCfg
  /** Optional condensed-layer annotation tag (e.g. `MoE Top-8`). */
  condensedMetaTag?: (cfg: LayerCfg) => string | undefined
  /** Optional 3D mixer builder (for attention/mixer blocks like MLA). */
  matchesMixer?: (cfg: LayerCfg) => boolean
  labelMixer?: (cfg: LayerCfg) => string
  buildMixer3D?: (ctx: LayerCtx, normed: AtlasBlock, top: number) => MixerResult
  /** Optional 3D FFN builder (for FFN/MoE blocks like MoE). */
  matchesFfn?: (cfg: LayerCfg) => boolean
  labelFfn?: (cfg: LayerCfg) => string
  describeFfn?: (cfg: LayerCfg) => { title: string; subtitle: string }
  buildFfn3D?: (ctx: LayerCtx, normed: AtlasBlock, top: number) => FfnResult
  /** Optional composable domain 3D motif builder (e.g. VAE latent codec pyramids). */
  matchesComposableNode?: (node: ConcreteTopologyNode, spec: ArchSpec) => boolean
  buildComposableMotif3D?: (ctx: ComposableBlock3DMotifContext) => ComposableBlock3DMotifResult
}
