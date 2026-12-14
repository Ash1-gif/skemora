/**
 * Layer 1 Family Skeleton Registry (`src/families/registry.ts`).
 */
import type { FamilyBlueprint, TensorTopology } from '../core/ir'
import { ALL_18_FAMILY_BLUEPRINTS } from './families'

const FAMILY_MAP = new Map<string, FamilyBlueprint>(ALL_18_FAMILY_BLUEPRINTS.map(f => [f.id, f]))

export function registerFamilyBlueprint(family: FamilyBlueprint): void {
  FAMILY_MAP.set(family.id, family)
}

export function getFamilyBlueprint(id: string): FamilyBlueprint | null {
  return FAMILY_MAP.get(id) ?? null
}

export function listFamilyBlueprints(): FamilyBlueprint[] {
  return Array.from(FAMILY_MAP.values())
}

/**
 * Coarse Layer-1 family classification purely from TensorTopology key patterns (zero config.json).
 */
export function inferFamilyIdFromTopology(topology: TensorTopology): string {
  const keys = topology.allTensors.map(t => t.key.toLowerCase())
  const hasVision = keys.some(k => /(?:vision_tower|vision_model|visual\.patch_embed|patch_embed)/.test(k))
  const hasTextEmbed = keys.some(k => /(?:embed_tokens|word_embeddings|wte|lm_head)/.test(k))
  const hasAudio = keys.some(k => /(?:audio_encoder|audio_tower|feature_extractor\.conv|encoder\.conv1)/.test(k))
  const hasVideo = keys.some(k => /(?:patch_embedding\.weight|temporal_|3d_vae|blocks\.\d+\.cross_attn)/.test(k))
  const hasDiffusion = keys.some(k => /(?:time_embed|time_proj|down_blocks|up_blocks|double_blocks|single_blocks)/.test(k))

  if (hasVision && hasTextEmbed) return 'multimodal'
  if (hasVideo && hasDiffusion) return 'video'
  if (hasAudio && !hasVision) return 'audio'
  if (hasDiffusion || hasVision) return 'vision'
  if (hasTextEmbed || topology.layerCount > 0) return 'text'
  return 'classical_ml'
}
