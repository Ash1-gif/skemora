import type { ConcreteTopologyNode } from '../../../engine/domains/types'
import type { BlockDetectContext } from '../types'

export interface VaeDetectedSpec {
  downsampleFactor: number
  latentChannels: number
  hasEncoder: boolean
  hasDecoder: boolean
}

export function computeVaeDownsampleFactor(vaeConfig?: Record<string, unknown> | null): number {
  const ch = vaeConfig?.block_out_channels
  if (Array.isArray(ch) && ch.length >= 2) {
    return 2 ** (ch.length - 1)
  }
  return 8
}

export function inferVaeComponentKind(
  node: Pick<ConcreteTopologyNode, 'id' | 'label' | 'badge' | 'summary' | 'componentKind'>,
  subfamilyId = '',
): 'vae_encoder' | 'vae_decoder' | null {
  if (node.componentKind === 'vae_encoder' || node.componentKind === 'vae_decoder') {
    return node.componentKind
  }
  const text = `${node.id} ${node.label} ${node.badge} ${node.summary} ${subfamilyId}`.toLowerCase()
  if (/\bvae\b|autoencoderkl|kl-vae|vqvae|vqgan|vq_encoder|dcae/.test(text)) {
    return /enc|compress|quant|moment|posterior/.test(text) ? 'vae_encoder' : 'vae_decoder'
  }
  return null
}

export function detectVae(ctx: BlockDetectContext): VaeDetectedSpec | null {
  const { spec } = ctx
  const nodes = spec.subfamilyGraph?.nodes ?? []
  let hasEncoder = false
  let hasDecoder = false
  for (const node of nodes) {
    const inferred = inferVaeComponentKind(node, spec.subfamilyGraph?.subfamilyId ?? '')
    if (inferred === 'vae_encoder') hasEncoder = true
    if (inferred === 'vae_decoder') hasDecoder = true
  }
  const hasStructuralVae = Boolean(spec.structural?.componentNames?.some(c => /vae/i.test(c)))
  if (!hasEncoder && !hasDecoder && !hasStructuralVae && !spec.vae_downsample_factor) {
    return null
  }
  const factor = spec.vae_downsample_factor && spec.vae_downsample_factor > 0 ? spec.vae_downsample_factor : 8
  return {
    downsampleFactor: factor,
    latentChannels: /flux|sd3|wan/i.test(spec.name) ? 16 : 4,
    hasEncoder: hasEncoder || hasStructuralVae || Boolean(spec.vae_downsample_factor),
    hasDecoder: hasDecoder || hasStructuralVae || Boolean(spec.vae_downsample_factor),
  }
}
