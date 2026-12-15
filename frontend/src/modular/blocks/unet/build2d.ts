import type { SemanticNode } from '../../../engine/semantic/types'
import type { Block2DContext } from '../types'
import type { UnetDetectedSpec } from './detect'

/**
 * Builds a structured 2D SemanticNode for a UNet / Convolutional Pyramid stage.
 */
export function buildUnet2D(detected: UnetDetectedSpec, ctx: Block2DContext): SemanticNode {
  const { idPrefix, component } = ctx
  const C = detected.baseChannels
  if (detected.isConvPyramidOnly) {
    return {
      id: `${idPrefix}_conv_pyramid`,
      kind: 'structural_component',
      label: `Convolutional Pyramid (${C}ch)`,
      sublabel: 'Multi-scale ResNet / depthwise feature extraction',
      badge: 'CONV',
      component,
      params: 25_000_000,
      verified_params: null,
      estimated_params: 25_000_000,
      param_source: 'config_estimate',
      shape_str: `[B, ${C}, H/s, W/s]`,
      is_expandable: false,
      default_detail_level: 1,
    }
  }

  return {
    id: `${idPrefix}_unet`,
    kind: 'structural_component',
    label: `Spatial U-Net Hourglass (${C} -> ${C * 4}ch)`,
    sublabel: 'Downsample ResBlocks + Mid Attn + Skip-Concatenated Up-Stages',
    badge: 'UNET',
    component,
    params: 859_000_000,
    verified_params: null,
    estimated_params: 859_000_000,
    param_source: 'config_estimate',
    shape_str: `[B, 4, H/8, W/8] <-> [B, ${C * 4}, H/32, W/32]`,
    is_expandable: true,
    default_detail_level: 1,
    children: [
      {
        id: `${idPrefix}_unet_down`,
        kind: 'structural_module',
        label: 'Downsample Stages (AdaGN ResNet + Cross-Attn)',
        sublabel: 'Saves skip features prior to 2x pooling',
        badge: 'DOWN',
        component,
        params: 300_000_000,
        verified_params: null,
        estimated_params: 300_000_000,
        param_source: 'config_estimate',
        shape_str: `[B, ${C}, H/8, W/8] -> [B, ${C * 4}, H/32, W/32]`,
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: `${idPrefix}_unet_mid`,
        kind: 'attention',
        label: 'Bottleneck Mid-Block',
        sublabel: 'ResNet + spatial prompt cross-attention',
        badge: 'MID',
        component,
        params: 120_000_000,
        verified_params: null,
        estimated_params: 120_000_000,
        param_source: 'config_estimate',
        shape_str: `[B, ${C * 4}, H/32, W/32]`,
        is_expandable: false,
        default_detail_level: 2,
      },
      {
        id: `${idPrefix}_unet_up`,
        kind: 'structural_module',
        label: 'Upsample Stages (+ Skip Concat)',
        sublabel: 'Concatenates encoder skip channels + CFG ConvOut',
        badge: 'UP + SKIP',
        component,
        params: 439_000_000,
        verified_params: null,
        estimated_params: 439_000_000,
        param_source: 'config_estimate',
        shape_str: `[B, 2*${C}, H/8, W/8] -> [B, 4, H/8, W/8]`,
        is_expandable: false,
        default_detail_level: 2,
      },
    ],
  }
}
