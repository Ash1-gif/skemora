import type { SemanticNode } from '../../../engine/semantic/types'
import type { Block2DContext } from '../types'
import type { VaeDetectedSpec } from './detect'

/**
 * Builds a structured 2D SemanticNode representing the VAE latent autoencoder
 * (`encoder -> quant_conv/reparam -> decoder`) with real spatial downsampling ratio.
 */
export function buildVae2D(detected: VaeDetectedSpec, ctx: Block2DContext): SemanticNode {
  const { idPrefix, hiddenSize: H, component } = ctx
  const f = detected.downsampleFactor
  const ch = detected.latentChannels
  const children: SemanticNode[] = []

  if (detected.hasEncoder) {
    children.push(
      {
        id: `${idPrefix}_vae_encoder`,
        kind: 'structural_module',
        label: `VAE Encoder (${f}x Downsample)`,
        sublabel: `[B, 3, H, W] -> [B, ${ch}, H/${f}, W/${f}]`,
        badge: 'VAE ENC',
        component,
        params: 34_000_000,
        verified_params: null,
        estimated_params: 34_000_000,
        param_source: 'config_estimate',
        shape_str: `[B, 3, H, W] -> [B, ${ch * 2}, H/${f}, W/${f}]`,
        is_expandable: false,
        default_detail_level: 2,
        description: `Compresses input images/frames spatially by ${f}x via GroupNorm + SiLU ResNet downsampling stages.`,
      },
      {
        id: `${idPrefix}_vae_reparam`,
        kind: 'norm_1',
        label: 'KL Moments & Reparameterization',
        sublabel: `mu, logvar (${ch} latent channels)`,
        badge: 'LATENT',
        component,
        params: 0,
        verified_params: null,
        estimated_params: 0,
        param_source: 'config_estimate',
        shape_str: `[B, ${ch}, H/${f}, W/${f}]`,
        is_expandable: false,
        default_detail_level: 3,
      },
    )
  }

  if (detected.hasDecoder) {
    children.push({
      id: `${idPrefix}_vae_decoder`,
      kind: 'structural_module',
      label: `VAE Decoder (${f}x Upsample)`,
      sublabel: `[B, ${ch}, H/${f}, W/${f}] -> [B, 3, H, W]`,
      badge: 'VAE DEC',
      component,
      params: 49_500_000,
      verified_params: null,
      estimated_params: 49_500_000,
      param_source: 'config_estimate',
      shape_str: `[B, ${ch}, H/${f}, W/${f}] -> [B, 3, H, W]`,
      is_expandable: false,
      default_detail_level: 2,
      description: `Upsamples denoised ${ch}-channel latents back up ${f}x into full RGB pixel space.`,
    })
  }

  return {
    id: `${idPrefix}_vae`,
    kind: 'structural_component',
    label: `Latent VAE Codec (${f}x spatial · ${ch}ch)`,
    sublabel: `H/${f} x W/${f} latent grid (${Math.max(128, H)}d mid-block)`,
    badge: 'VAE',
    component,
    params: 83_500_000,
    verified_params: null,
    estimated_params: 83_500_000,
    param_source: 'config_estimate',
    shape_str: `[B, 3, H, W] <-> [B, ${ch}, H/${f}, W/${f}]`,
    is_expandable: true,
    default_detail_level: 1,
    description: `Compresses high-resolution RGB images/frames by ${f}x spatially into a compact ${ch}-channel continuous latent manifold, then reconstructs pixels from denoised latents.`,
    children,
  }
}
