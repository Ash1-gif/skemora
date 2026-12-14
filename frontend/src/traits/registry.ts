/**
 * Layer 0 Atomic Trait Registry (`src/traits/registry.ts`).
 * Central lookup + deterministic SafeTensors layer trait inference across all 39 traits.
 */
import type { AtomicTrait, TensorRecord, TraitCategory } from '../core/ir'
import { AUDIO_SIGNAL_TRAITS } from './audio_signal'
import { ATTENTION_TRAITS } from './attention'
import { FFN_TRAITS } from './ffn'
import { GRAPH_SPATIAL_TRAITS } from './graph_spatial'
import { HEAD_TRAITS } from './heads'
import { MULTIMODAL_TRAITS } from './multimodal'
import { NORM_TRAITS } from './norm'
import { POSITION_TRAITS } from './position'
import { SSM_HYBRID_TRAITS } from './ssmHybrid'
import { STRUCTURED_SCIENCE_TRAITS } from './structured_science'
import { VISION_VIDEO_TRAITS } from './vision_video'

export const ALL_BUILTIN_TRAITS: AtomicTrait[] = [
  ...ATTENTION_TRAITS,
  ...SSM_HYBRID_TRAITS,
  ...FFN_TRAITS,
  ...NORM_TRAITS,
  ...POSITION_TRAITS,
  ...HEAD_TRAITS,
  ...MULTIMODAL_TRAITS,
  ...VISION_VIDEO_TRAITS,
  ...AUDIO_SIGNAL_TRAITS,
  ...GRAPH_SPATIAL_TRAITS,
  ...STRUCTURED_SCIENCE_TRAITS,
]

const REGISTRY = new Map<string, AtomicTrait>(ALL_BUILTIN_TRAITS.map(t => [t.id, t]))

export function registerTrait(trait: AtomicTrait): void {
  REGISTRY.set(trait.id, trait)
}

export function getTrait(id: string): AtomicTrait | null {
  return REGISTRY.get(id) ?? null
}

export function requireTrait(id: string): AtomicTrait {
  const tr = REGISTRY.get(id)
  if (!tr) throw new Error(`Unknown Layer-0 AtomicTrait '${id}'`)
  return tr
}

export function listTraits(): AtomicTrait[] {
  return Array.from(REGISTRY.values())
}

export function listTraitsByCategory(category: TraitCategory): AtomicTrait[] {
  return ALL_BUILTIN_TRAITS.filter(t => t.category === category)
}

/**
 * Infers best-fit Layer-0 attention/mixer/FFN/norm trait IDs purely from one layer's SafeTensors keys + shapes.
 */
export function inferLayerTraitsFromTensors(layerTensors: TensorRecord[]): {
  normTraitId: string
  mixerTraitId: string
  ffnTraitId: string
  extraTraitIds: string[]
} {
  const keys = layerTensors.map(t => t.relativeKey.toLowerCase())
  const joined = keys.join(' | ')

  // Norm trait detection
  const normTraitId =
    joined.includes('post_feedforward_layernorm') && joined.includes('pre_feedforward_layernorm')
      ? 'norm.sandwich_norm'
      : joined.includes('adaln') || joined.includes('norm1.linear')
        ? 'norm.adaln'
        : joined.includes('ln_1') || joined.includes('layer_norm') || layerTensors.some(t => /layernorm\.bias$/i.test(t.relativeKey))
          ? 'norm.layernorm'
          : 'norm.rmsnorm'

  // Token mixer / attention detection from keys + tensor shapes
  let mixerTraitId = 'attn.mha'
  if (joined.includes('linear_attn') || joined.includes('gated_delta')) {
    mixerTraitId = 'attn.linear_deltanet'
  } else if (joined.includes('kv_a_proj_with_mqa')) {
    mixerTraitId = 'attn.mla'
  } else if (joined.includes('conv_module') || joined.includes('depthwise_conv')) {
    mixerTraitId = 'conformer_block'
  } else if (joined.includes('temporal_transformer') || joined.includes('motion_modules')) {
    mixerTraitId = 'spatiotemporal_attn'
  } else if (joined.includes('transformer_blocks') && (joined.includes('adaln') || joined.includes('norm1.linear'))) {
    mixerTraitId = 'dit_block'
  } else if (joined.includes('gcn') || joined.includes('mpnn') || joined.includes('message_pass')) {
    mixerTraitId = 'gnn_message_passing'
  } else if (joined.includes('gat') || joined.includes('att_src')) {
    mixerTraitId = 'graph_attention'
  } else if (joined.includes('resnets.') || joined.includes('conv_shortcut')) {
    mixerTraitId = 'resnet_stage'
  } else if (joined.includes('a_log') && (joined.includes('x_proj') || joined.includes('dt_proj'))) {
    mixerTraitId = 'mixer.mamba1'
  } else if (joined.includes('a_log')) {
    mixerTraitId = 'mixer.mamba2'
  } else if (joined.includes('time_mix') || joined.includes('receptance')) {
    mixerTraitId = 'mixer.rwkv'
  } else if (joined.includes('hyena') || joined.includes('long_conv')) {
    mixerTraitId = 'mixer.hyena'
  } else if (joined.includes('short_conv') || /(?:^|\.)conv\.conv\./.test(joined)) {
    mixerTraitId = 'mixer.short_conv'
  } else {
    const q = layerTensors.find(t => /(?:^|\.)q_proj\.weight$/i.test(t.relativeKey))
    const k = layerTensors.find(t => /(?:^|\.)k_proj\.weight$/i.test(t.relativeKey))
    if (q?.shape && k?.shape && q.shape[0] > k.shape[0]) {
      const ratio = Math.round(q.shape[0] / Math.max(1, k.shape[0]))
      mixerTraitId = ratio >= 16 && k.shape[0] <= 256 ? 'attn.mqa' : 'attn.gqa'
    } else if (k && q) {
      mixerTraitId = 'attn.gqa'
    }
  }

  // FFN / MoE detection
  let ffnTraitId = 'ffn.dense_mlp'
  if (joined.includes('shared_expert') && (joined.includes('experts.') || joined.includes('gate.weight'))) {
    ffnTraitId = 'ffn.moe_shared_routed'
  } else if (joined.includes('experts.') || joined.includes('block_sparse_moe')) {
    ffnTraitId = joined.includes('e_score_correction_bias') ? 'ffn.moe_fine_grained' : 'ffn.moe_sparse'
  } else if (joined.includes('gate_proj') || joined.includes('gate_up_proj') || joined.includes('w1')) {
    ffnTraitId = 'ffn.swiglu'
  } else if (joined.includes('up_gate_proj') || /\bwi\b/.test(joined)) {
    ffnTraitId = 'ffn.geglu'
  }

  const extraTraitIds: string[] = []
  if (joined.includes('q_norm') && joined.includes('k_norm')) extraTraitIds.push('norm.qk_norm')
  if (joined.includes('cross_attn') || joined.includes('encoder_attn')) extraTraitIds.push('attn.cross_attention')
  if (joined.includes('indexer')) extraTraitIds.push('attn.sparse_nsa')
  if (joined.includes('rotary_emb.inv_freq')) extraTraitIds.push('pos.rope_implicit')

  return { normTraitId, mixerTraitId, ffnTraitId, extraTraitIds }
}
