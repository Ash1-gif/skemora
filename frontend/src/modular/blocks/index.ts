/**
 * Vertical BlockPlugin Barrel (`src/modular/blocks/index.ts`).
 *
 * Registers vertical blocks without importing any `atlas3d.ts` or `three` module.
 */
export * from './types'
export * from './registry'
export * from './runner'

export { mlaBlock, type MlaDetectedSpec } from './mla'
export { attentionBlock, buildAttentionMatrix, type AttentionDetectedSpec } from './attention'
export { ssmBlock, type SsmDetectedSpec } from './ssm'
export { moeBlock, buildMoeRoutingForSpec, type MoeDetectedSpec } from './moe'
export { mlpBlock, type MlpDetectedSpec } from './mlp'
export { normBlock, assembleNormedBlockChildren, buildNorm2D, buildNormNode, buildNormFlowStage, type NormDetectedSpec, type NormNodeOpts } from './norm'
export { ioBlock, buildEmbeddings2D, buildIoHead2D, buildIoOutputHeadStages, buildTextPredictions, type IoDetectedSpec } from './io'
export { visionTowerBlock, buildVisionNodesList, buildVisionPredictions, type VisionTowerDetectedSpec } from './vision-tower'
export { projectorBlock, buildMmFusion2D, buildProjector2D, buildVlmFusionFlowStages, type ProjectorDetectedSpec } from './projector'
export {
  vaeBlock,
  computeVaeDownsampleFactor,
  inferVaeComponentKind,
  type VaeDetectedSpec,
} from './vae'
export { ditBlock, DIT_BLUEPRINTS, inferDitComponentKind, type DitBlueprintKind, type DitDetectedSpec } from './dit'
export { unetBlock, UNET_BLUEPRINTS, inferUnetComponentKind, type UnetBlueprintKind, type UnetDetectedSpec } from './unet'
export { audioBlock, AUDIO_BLUEPRINTS, inferAudioComponentKind, type AudioBlueprintKind, type AudioDetectedSpec } from './audio'
export {
  specializedBlock,
  SPECIALIZED_BLUEPRINTS,
  inferSpecializedComponentKind,
  type SpecializedBlueprintKind,
  type SpecializedDetectedSpec,
} from './specialized'

import { registerBlockPlugin } from './registry'
import { mlaBlock } from './mla'
import { attentionBlock } from './attention'
import { ssmBlock } from './ssm'
import { moeBlock } from './moe'
import { mlpBlock } from './mlp'
import { normBlock } from './norm'
import { ioBlock } from './io'
import { visionTowerBlock } from './vision-tower'
import { projectorBlock } from './projector'
import { vaeBlock } from './vae'
import { ditBlock } from './dit'
import { unetBlock } from './unet'
import { audioBlock } from './audio'
import { specializedBlock } from './specialized'

export function registerBuiltinBlockPlugins(): void {
  registerBlockPlugin(mlaBlock)
  registerBlockPlugin(ssmBlock)
  registerBlockPlugin(attentionBlock)
  registerBlockPlugin(moeBlock)
  registerBlockPlugin(mlpBlock)
  registerBlockPlugin(normBlock)
  registerBlockPlugin(ioBlock)
  registerBlockPlugin(visionTowerBlock)
  registerBlockPlugin(projectorBlock)
  registerBlockPlugin(vaeBlock)
  registerBlockPlugin(ditBlock)
  registerBlockPlugin(unetBlock)
  registerBlockPlugin(audioBlock)
  registerBlockPlugin(specializedBlock)
}

registerBuiltinBlockPlugins()
