export * from './types'
export * from './registry'
export * from './attention'
export * from './ssm'
export * from './ffn'
export * from './norms_io'
export * from './multimodal'
export * from './generative'
export * from './audio'
export * from './specialized'
export * from './composableExpander'

import { ATTENTION_PRIMITIVE, MLA_PRIMITIVE } from './attention'
import { GATED_DELTANET_PRIMITIVE, MAMBA_PRIMITIVE, RWKV_PRIMITIVE } from './ssm'
import { MLP_PRIMITIVE, MOE_PRIMITIVE } from './ffn'
import { EMBED_PRIMITIVE, NORM_PRIMITIVE, OUTPUT_HEAD_PRIMITIVE } from './norms_io'
import { PROJECTOR_PRIMITIVE, VISION_TOWER_PRIMITIVE } from './multimodal'
import { CONV_STAGE_PRIMITIVE, DIT_BLOCK_PRIMITIVE, UNET_STAGE_PRIMITIVE, VAE_PRIMITIVE } from './generative'
import { AUDIO_CODEC_PRIMITIVE, AUDIO_FRONTEND_PRIMITIVE } from './audio'
import {
  BIO_STRUCTURE_PRIMITIVE,
  GRAPH_MP_PRIMITIVE,
  SPATIAL_3D_PRIMITIVE,
  TABULAR_TREE_PRIMITIVE,
  TIME_SERIES_PRIMITIVE,
  WORLD_DYNAMICS_PRIMITIVE,
} from './specialized'
import { registerPrimitive } from './registry'

export function registerBuiltinPrimitives(): void {
  for (const p of [
    ATTENTION_PRIMITIVE,
    MLA_PRIMITIVE,
    MAMBA_PRIMITIVE,
    GATED_DELTANET_PRIMITIVE,
    RWKV_PRIMITIVE,
    MLP_PRIMITIVE,
    MOE_PRIMITIVE,
    NORM_PRIMITIVE,
    EMBED_PRIMITIVE,
    OUTPUT_HEAD_PRIMITIVE,
    VISION_TOWER_PRIMITIVE,
    PROJECTOR_PRIMITIVE,
    VAE_PRIMITIVE,
    DIT_BLOCK_PRIMITIVE,
    UNET_STAGE_PRIMITIVE,
    CONV_STAGE_PRIMITIVE,
    AUDIO_FRONTEND_PRIMITIVE,
    AUDIO_CODEC_PRIMITIVE,
    GRAPH_MP_PRIMITIVE,
    SPATIAL_3D_PRIMITIVE,
    BIO_STRUCTURE_PRIMITIVE,
    TIME_SERIES_PRIMITIVE,
    TABULAR_TREE_PRIMITIVE,
    WORLD_DYNAMICS_PRIMITIVE,
  ]) {
    registerPrimitive(p)
  }
}

export const registerBuiltinLlmPrimitives = registerBuiltinPrimitives

registerBuiltinPrimitives()
