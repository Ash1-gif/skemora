/**
 * Layer 0 Atomic Trait Registry & Auto-Resolver.
 * Maps any ArchSpec (native LLM/VLM/Vision OR composable 18-domain subfamily/custom blueprint)
 * onto its active AtomicTrait set and generates quantitative contrastive insights.
 */
import type { ArchSpec } from '../spec'
import { BUILTIN_ATOMIC_TRAITS } from './builtins'
import type { AtomicTrait, TraitInsight } from './types'

export type { AtomicTrait, TraitCategory, TraitInsight } from './types'

const TRAIT_MAP = new Map<string, AtomicTrait>(BUILTIN_ATOMIC_TRAITS.map(t => [t.id, t]))

export function registerAtomicTrait(trait: AtomicTrait): void {
  TRAIT_MAP.set(trait.id, trait)
}

export function getAtomicTrait(id: string): AtomicTrait | null {
  return TRAIT_MAP.get(id) ?? null
}

export function listAtomicTraits(): AtomicTrait[] {
  return Array.from(TRAIT_MAP.values())
}

export function resolveTraitIdsForSpec(spec: ArchSpec): string[] {
  const explicit = spec.customBlueprint?.traits ?? []
  const ids = new Set<string>(explicit)

  if (spec.delta?.valueHeads) ids.add('attn.gated_deltanet')
  if (spec.attention?.kind === 'MLA') ids.add('attn.mla')
  else if (spec.attention?.kind === 'MQA') ids.add('attn.mqa')
  else if (spec.attention?.kind === 'GQA') ids.add('attn.gqa')
  else if (spec.attention) ids.add('attn.mha')

  if (spec.attention?.qk_norm) ids.add('norm.qk_norm')
  if (spec.norm_type === 'rmsnorm') ids.add('norm.rmsnorm')
  if (spec.is_moe || (spec.moe && spec.moe.num_experts > 1)) ids.add('ffn.moe_shared_routed')
  else if (spec.is_gated_mlp) ids.add('ffn.swiglu')
  else ids.add('ffn.dense_mlp')

  if (spec.positional === 'rope') ids.add('pos.rope')

  const sf = spec.subfamilyGraph?.subfamilyId ?? spec.domainClassification?.subfamilyId ?? ''
  if (sf.includes('dit') || sf.includes('mmdit') || sf.includes('slat')) {
    ids.add('attn.dit_adaln')
    ids.add('attn.cross_attn')
    if (sf.includes('video') || spec.domainClassification?.domainFamily === 'video') {
      ids.add('pos.rope_3d')
      ids.add('vae.causal_3d')
    }
  }
  if (sf.includes('unet')) {
    ids.add('attn.cross_attn')
    ids.add('vae.spatial_kl')
  }
  if (sf.includes('vae') && !ids.has('vae.causal_3d')) {
    ids.add('vae.spatial_kl')
  }
  if (sf.includes('mamba') || sf.includes('ssm')) {
    ids.add('ssm.selective_scan')
  }

  return Array.from(ids)
}

export function collectTraitInsights(spec: ArchSpec): TraitInsight[] {
  const ids = resolveTraitIdsForSpec(spec)
  const out: TraitInsight[] = []
  for (const id of ids) {
    const tr = TRAIT_MAP.get(id)
    if (tr) out.push(tr.computeInsights(spec))
  }
  return out
}

export function matchTraitInsightForStage(
  spec: ArchSpec,
  stageId: string,
  animKind?: string,
  opKind?: string
): TraitInsight | null {
  const insights = collectTraitInsights(spec)
  if (insights.length === 0) return null
  const low = `${stageId} ${animKind || ''} ${opKind || ''}`.toLowerCase()

  if (low.includes('moe') || low.includes('expert') || low.includes('router')) {
    return insights.find(i => i.traitId.startsWith('ffn.moe')) ?? null
  }
  if (low.includes('ffn') || low.includes('swiglu') || low.includes('mlp')) {
    return insights.find(i => i.traitId === 'ffn.swiglu' || i.traitId === 'ffn.dense_mlp') ?? null
  }
  if (low.includes('vae') || low.includes('latent')) {
    return insights.find(i => i.traitId.startsWith('vae.')) ?? null
  }
  if (low.includes('xattn') || low.includes('cross_attn') || low.includes('cross')) {
    return insights.find(i => i.traitId === 'attn.cross_attn') ?? null
  }
  if (low.includes('dit') || low.includes('adaln') || low.includes('mmdit') || low.includes('time')) {
    return insights.find(i => i.traitId === 'attn.dit_adaln') ?? null
  }
  if (low.includes('ssm') || low.includes('mamba') || low.includes('delta')) {
    return insights.find(i => i.traitId === 'ssm.selective_scan' || i.traitId === 'attn.gated_deltanet') ?? null
  }
  if (low.includes('attn') || low.includes('qkv') || low.includes('softmax')) {
    return insights.find(i => i.traitId.startsWith('attn.')) ?? null
  }
  if (low.includes('norm')) {
    return insights.find(i => i.traitId.startsWith('norm.')) ?? null
  }
  if (low.includes('rope')) {
    return insights.find(i => i.traitId.startsWith('pos.')) ?? null
  }
  return null
}
