/**
 * Deterministic SafeTensors Manifest Synthesizer for full 268 x 1,203 matrix verification.
 */
import type { SafeTensorsManifest, SubFamilyRecipe } from '../ir'
import { buildDeclarativeClassicalManifest, buildManifestFromIndexJson } from '../safetensors'
import { getTrait } from '../../traits'

function patternToSampleKey(pattern: string, layerPrefix = 'model.layers.0.'): string {
  let s = pattern
    .replace(/^\^/, '')
    .replace(/\$$/, '')
    .replace(/\\d\+/g, '0')
    .replace(/\\b/g, '')
    .replace(/\\\./g, '.')
    .replace(/\\/g, '')

  // Collapse non-capturing or capturing alternation groups (?:a|b|c) -> a
  let prev = ''
  while (s !== prev) {
    prev = s
    s = s.replace(/\(\?:([^()|]+)(?:\|[^()]*)?\)/g, '$1')
    s = s.replace(/\(([^()|]+)(?:\|[^()]*)?\)/g, '$1')
  }

  s = s
    .replace(/\.\*\??/g, '.block.')
    .replace(/\[[^\]]+\]/g, 'a')
    .replace(/[?*+{}]/g, '')
    .replace(/\.{2,}/g, '.')
    .replace(/^\.+|\.+$/g, '')

  if (!s) s = 'proj.weight'
  if (!/\.(weight|bias|A_log|D|embed)$/i.test(s)) {
    s = `${s}.weight`
  }

  // Avoid embedding an unintended layer number unless the pattern already includes one
  if (/(?:layers|blocks|stages)\.\d+\./.test(s)) {
    return s
  }
  return `${layerPrefix}${s}`
}

export function synthesizeManifestForRecipe(
  recipe: SubFamilyRecipe,
  opts: { modelId?: string; shaped?: boolean } = {}
): SafeTensorsManifest {
  const modelId = opts.modelId ?? `test-synth/${recipe.id.replace(/\./g, '-')}`
  if (recipe.familyId === 'classical_ml') {
    const cls = buildDeclarativeClassicalManifest(modelId, recipe.id)
    if (!opts.shaped) {
      return { ...cls, tensorMeta: undefined }
    }
    return cls
  }

  const weightMap: Record<string, string> = {}
  const addKey = (k: string, shard = 'model-00001-of-00001.safetensors') => {
    weightMap[k] = shard
  }

  if (recipe.familyId === 'text' || recipe.familyId === 'multimodal') {
    addKey('model.embed_tokens.weight')
    addKey('model.norm.weight')
    addKey('lm_head.weight')
  } else if (recipe.familyId === 'vision' || recipe.familyId === 'video') {
    addKey('patch_embed.proj.weight')
    addKey('head.weight')
  } else {
    addKey('stem.proj.weight')
    addKey('head.proj.weight')
  }

  for (const pat of recipe.tensorMatch.requiredPatterns) {
    const k = patternToSampleKey(pat, 'model.layers.0.')
    addKey(k)
  }

  // For heterogeneous MLA+MoE recipe, synthesize dense prefix layer 0 + MoE layer 1
  if (recipe.id === 'text.causal_mla') {
    for (const k of ['input_layernorm.weight', 'post_attention_layernorm.weight', 'self_attn.q_a_proj.weight', 'self_attn.kv_a_proj_with_mqa.weight', 'self_attn.o_proj.weight']) {
      addKey(`model.layers.0.${k}`)
      addKey(`model.layers.1.${k}`)
    }
    addKey('model.layers.0.mlp.gate_proj.weight')
    addKey('model.layers.0.mlp.up_proj.weight')
    addKey('model.layers.0.mlp.down_proj.weight')
    addKey('model.layers.1.mlp.gate.weight')
    addKey('model.layers.1.mlp.shared_experts.gate_proj.weight')
    addKey('model.layers.1.mlp.experts.0.gate_proj.weight')
  } else {
    // Synthesize keys for every trait declared across variantSlots so all slots have live tensor backing
    for (const [variantKey, slotMap] of Object.entries(recipe.variantSlots)) {
      const lPrefix = variantKey === '1' || variantKey === 'moe' ? 'model.layers.1.' : 'model.layers.0.'
      for (const assign of Object.values(slotMap)) {
        const traitId = typeof assign === 'string' ? assign : assign.traitId
        const tr = getTrait(traitId)
        if (!tr) continue
        for (const pat of tr.tensorPatterns.requiredPatterns) {
          addKey(patternToSampleKey(pat, lPrefix))
        }
      }
    }
  }

  const manifest = buildManifestFromIndexJson(
    { metadata: { total_size: 1_500_000_000 }, weight_map: weightMap },
    modelId
  )

  if (!opts.shaped) {
    return manifest
  }

  const tensorMeta: Record<string, { shape: number[]; dtype: string }> = {}
  for (const k of Object.keys(weightMap)) {
    const low = k.toLowerCase()
    if (low.includes('embed_tokens') || low.includes('lm_head')) {
      tensorMeta[k] = { shape: [32000, 1024], dtype: 'BF16' }
    } else if (low.includes('norm') || low.endsWith('.bias') || low.endsWith('.d')) {
      tensorMeta[k] = { shape: [1024], dtype: 'BF16' }
    } else if (low.includes('conv')) {
      tensorMeta[k] = { shape: [128, 3, 3, 3], dtype: 'BF16' }
    } else if (low.includes('k_proj') || low.includes('v_proj')) {
      tensorMeta[k] = { shape: [256, 1024], dtype: 'BF16' }
    } else if (low.includes('gate_proj') || low.includes('up_proj')) {
      tensorMeta[k] = { shape: [4096, 1024], dtype: 'BF16' }
    } else if (low.includes('down_proj')) {
      tensorMeta[k] = { shape: [1024, 4096], dtype: 'BF16' }
    } else {
      tensorMeta[k] = { shape: [1024, 1024], dtype: 'BF16' }
    }
  }

  return {
    ...manifest,
    tensorMeta,
    probedShards: ['model-00001-of-00001.safetensors'],
  }
}
