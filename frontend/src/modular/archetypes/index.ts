export * from './types'
export * from './registry'
export { registerAtlasBuilder, preloadAtlasBuilder, buildSpecAtlas } from './llm/shared'
export * from './llm/decoderLLM'
export * from './llm/hybridSSM'
export * from './llm/encoderOnly'
export * from './llm/encoderDecoder'
export * from './vision/visionBackbone'
export * from './vision/diffusionDiT'
export * from './vision/diffusionUNet'
export * from './vlm/vlmDualTower'
export * from './audio/audioCascade'
export * from './composableDomain'

import { DECODER_LLM_ARCHETYPE } from './llm/decoderLLM'
import { HYBRID_SSM_ARCHETYPE } from './llm/hybridSSM'
import { ENCODER_ONLY_ARCHETYPE } from './llm/encoderOnly'
import { ENCODER_DECODER_ARCHETYPE } from './llm/encoderDecoder'
import { VISION_BACKBONE_ARCHETYPE } from './vision/visionBackbone'
import { DIFFUSION_DIT_ARCHETYPE } from './vision/diffusionDiT'
import { DIFFUSION_UNET_ARCHETYPE } from './vision/diffusionUNet'
import { VLM_DUAL_TOWER_ARCHETYPE } from './vlm/vlmDualTower'
import { AUDIO_CASCADE_ARCHETYPE } from './audio/audioCascade'
import { COMPOSABLE_DOMAIN_ARCHETYPE } from './composableDomain'
import { registerArchetypeEngine } from './registry'

export function registerBuiltinArchetypes(): void {
  for (const arch of [
    VLM_DUAL_TOWER_ARCHETYPE,
    DIFFUSION_DIT_ARCHETYPE,
    DIFFUSION_UNET_ARCHETYPE,
    VISION_BACKBONE_ARCHETYPE,
    AUDIO_CASCADE_ARCHETYPE,
    HYBRID_SSM_ARCHETYPE,
    ENCODER_DECODER_ARCHETYPE,
    ENCODER_ONLY_ARCHETYPE,
    DECODER_LLM_ARCHETYPE,
    COMPOSABLE_DOMAIN_ARCHETYPE,
  ]) {
    registerArchetypeEngine(arch)
  }
}

export const registerBuiltinLlmArchetypes = registerBuiltinArchetypes

registerBuiltinArchetypes()
