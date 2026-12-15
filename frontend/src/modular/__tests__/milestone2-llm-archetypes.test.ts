import { describe, expect, it, beforeAll, beforeEach } from 'vitest'
import { clearApiCache } from '../../shared/api/api'
import { createEvidenceFromFixtures, compileModelScene, preloadAtlasBuilder, resolveMatchingPrimitives } from '../index'
import type { ModelEvidence } from '../evidence/types'

function makeStHeader(entries: Record<string, [string, number[]]>): Record<string, { dtype: string; shape: number[] }> {
  const out: Record<string, { dtype: string; shape: number[] }> = {}
  for (const [k, [dtype, shape]] of Object.entries(entries)) {
    out[k] = { dtype, shape }
  }
  return out
}

function makeEvidence(params: {
  repoId: string
  rawConfig: Record<string, any>
  weightMap: Record<string, string>
  tensorMeta?: Record<string, { dtype: string; shape: number[] }>
}): ModelEvidence {
  return createEvidenceFromFixtures({
    repoId: params.repoId,
    rawConfig: params.rawConfig,
    safeTensorsSource: 'index_json',
    weightMap: params.weightMap,
    tensorMeta: params.tensorMeta ?? {},
  })
}

const DEFAULT_TOKENS = [{ text: 'Hello', tokenId: 10 }]

describe('Milestone 2: Foundation Primitives + Level-1 LLM Archetypes', () => {
  beforeAll(async () => {
    await preloadAtlasBuilder()
  })
  beforeEach(() => {
    clearApiCache()
  })

  it('compiles Qwen/Qwen2.5-1.5B-Instruct (GQA dense decoder_llm) with 100% atlas flow binding', () => {
    const wm: Record<string, string> = {
      'model.embed_tokens.weight': 'model.safetensors',
      'model.norm.weight': 'model.safetensors',
    }
    for (let i = 0; i < 4; i++) {
      wm[`model.layers.${i}.self_attn.q_proj.weight`] = 'model.safetensors'
      wm[`model.layers.${i}.self_attn.q_proj.bias`] = 'model.safetensors'
      wm[`model.layers.${i}.self_attn.k_proj.weight`] = 'model.safetensors'
      wm[`model.layers.${i}.self_attn.v_proj.weight`] = 'model.safetensors'
      wm[`model.layers.${i}.self_attn.o_proj.weight`] = 'model.safetensors'
      wm[`model.layers.${i}.mlp.gate_proj.weight`] = 'model.safetensors'
      wm[`model.layers.${i}.mlp.up_proj.weight`] = 'model.safetensors'
      wm[`model.layers.${i}.mlp.down_proj.weight`] = 'model.safetensors'
    }
    const ev = makeEvidence({
      repoId: 'Qwen/Qwen2.5-1.5B-Instruct',
      rawConfig: {
        model_type: 'qwen2',
        architectures: ['Qwen2ForCausalLM'],
        hidden_size: 1536,
        num_hidden_layers: 28,
        num_attention_heads: 12,
        num_key_value_heads: 2,
        intermediate_size: 8960,
        vocab_size: 151936,
        max_position_embeddings: 32768,
        rope_theta: 1000000,
        tie_word_embeddings: true,
      },
      weightMap: wm,
      tensorMeta: makeStHeader({
        'model.embed_tokens.weight': ['BF16', [151936, 1536]],
        'model.layers.0.self_attn.q_proj.weight': ['BF16', [1536, 1536]],
        'model.layers.0.self_attn.k_proj.weight': ['BF16', [256, 1536]],
        'model.layers.0.mlp.gate_proj.weight': ['BF16', [8960, 1536]],
      }),
    })

    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('decoder_llm')
    expect(scene.archSpec.attention.num_heads).toBe(12)
    expect(scene.archSpec.attention.num_kv_heads).toBe(2)
    expect(scene.archSpec.tied_embeddings).toBe(true)

    const primIds = resolveMatchingPrimitives(ev, scene.archSpec).map(p => p.id)
    expect(primIds).toEqual(expect.arrayContaining(['prim.attention', 'prim.mlp', 'prim.norm', 'prim.embed']))

    const timeline = scene.buildFlowTimeline({
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
      prompt: 'Hello',
    })
    const atlas = scene.buildAtlas({
      tokens: DEFAULT_TOKENS,
      grid: null,
      depth: 'standard',
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    for (const stage of timeline) {
      expect(atlas.flows.has(stage.id), `missing atlas flow '${stage.id}'`).toBe(true)
    }
    const qkvStage = timeline.find(s => s.id === 'qkv_proj')!
    const nar = scene.narrateStage(qkvStage, { tokens: ['Hello'], grid: null, layer: 0, visionLayer: 0 })
    expect(nar.analogy).toContain('6:1 GQA')
  })

  it('compiles unregistered HuggingFaceTB/SmolLM2-1.7B cleanly via decoder_llm + primitives', () => {
    const ev = makeEvidence({
      repoId: 'HuggingFaceTB/SmolLM2-1.7B',
      rawConfig: {
        model_type: 'llama',
        architectures: ['LlamaForCausalLM'],
        hidden_size: 2048,
        num_hidden_layers: 24,
        num_attention_heads: 32,
        num_key_value_heads: 32,
        intermediate_size: 8192,
        vocab_size: 49152,
        rope_theta: 100000,
        tie_word_embeddings: true,
      },
      weightMap: {
        'model.embed_tokens.weight': 'model.safetensors',
        'model.layers.0.self_attn.q_proj.weight': 'model.safetensors',
        'model.layers.0.self_attn.k_proj.weight': 'model.safetensors',
        'model.layers.0.self_attn.v_proj.weight': 'model.safetensors',
        'model.layers.0.self_attn.o_proj.weight': 'model.safetensors',
        'model.layers.0.mlp.gate_proj.weight': 'model.safetensors',
      },
    })
    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('decoder_llm')
    expect(scene.archSpec.hidden_size).toBe(2048)
    const svg = scene.renderSvg({
      preset: 2,
      expandedIds: new Set(),
      collapsedIds: new Set(),
      selectedLayer: 0,
      selectedVisionLayer: 0,
      activeStage: 'all',
      selectedNodeId: null,
      focusedNodeId: null,
    })
    expect(svg).toContain('<svg')
    expect(svg).toContain('SmolLM2')
  })

  it('compiles Qwen/Qwen3-30B-A3B (QK-Norm + Sparse MoE) preserving top_k & routed expert enrichment', () => {
    const wm: Record<string, string> = {
      'model.embed_tokens.weight': 's1',
      'lm_head.weight': 's2',
    }
    for (let i = 0; i < 4; i++) {
      wm[`model.layers.${i}.self_attn.q_proj.weight`] = 's1'
      wm[`model.layers.${i}.self_attn.k_proj.weight`] = 's1'
      wm[`model.layers.${i}.self_attn.q_norm.weight`] = 's1'
      wm[`model.layers.${i}.self_attn.k_norm.weight`] = 's1'
      wm[`model.layers.${i}.mlp.gate.weight`] = 's2'
      wm[`model.layers.${i}.mlp.experts.0.gate_proj.weight`] = 's2'
      wm[`model.layers.${i}.mlp.experts.127.gate_proj.weight`] = 's2'
    }
    const ev = makeEvidence({
      repoId: 'Qwen/Qwen3-30B-A3B',
      rawConfig: {
        model_type: 'qwen3_moe',
        architectures: ['Qwen3MoeForCausalLM'],
        hidden_size: 2048,
        num_hidden_layers: 48,
        num_attention_heads: 32,
        num_key_value_heads: 4,
        head_dim: 128,
        moe_intermediate_size: 768,
        num_experts: 128,
        num_experts_per_tok: 8,
        vocab_size: 151936,
      },
      weightMap: wm,
    })
    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('decoder_llm')
    expect(scene.archSpec.attention.qk_norm).toBe(true)
    expect(scene.archSpec.moe?.num_experts).toBe(128)
    expect(scene.archSpec.moe?.experts_per_tok).toBe(8)

    const timeline = scene.buildFlowTimeline({
      preset: 3,
      selectedLayer: 0,
      selectedVisionLayer: 0,
      prompt: 'Why',
    })
    const router = timeline.find(s => s.id === 'moe_router')!
    expect(router.moeRouting?.numExperts).toBe(128)
    expect(router.moeRouting?.expertsPerTok).toBe(8)
    const nar = scene.narrateStage(router, { tokens: ['Why'], grid: null, layer: 0, visionLayer: 0 })
    expect(nar.analogy).toContain('128')
  })

  it('compiles deepseek-ai/DeepSeek-V3 (MLA + dense prefix + 256 routed + 1 shared MoE)', () => {
    const wm: Record<string, string> = {
      'model.embed_tokens.weight': 's1',
      'lm_head.weight': 's3',
    }
    for (let i = 0; i < 3; i++) {
      wm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's1'
      wm[`model.layers.${i}.mlp.gate_proj.weight`] = 's1'
    }
    for (let i = 3; i < 6; i++) {
      wm[`model.layers.${i}.self_attn.kv_a_proj_with_mqa.weight`] = 's2'
      wm[`model.layers.${i}.mlp.experts.0.gate_proj.weight`] = 's2'
      wm[`model.layers.${i}.mlp.experts.255.gate_proj.weight`] = 's2'
      wm[`model.layers.${i}.mlp.shared_experts.gate_proj.weight`] = 's2'
    }
    const ev = makeEvidence({
      repoId: 'deepseek-ai/DeepSeek-V3',
      rawConfig: {
        model_type: 'deepseek_v3',
        architectures: ['DeepseekV3ForCausalLM'],
        hidden_size: 7168,
        num_hidden_layers: 61,
        num_attention_heads: 128,
        num_key_value_heads: 128,
        kv_lora_rank: 512,
        q_lora_rank: 1536,
        qk_nope_head_dim: 128,
        qk_rope_head_dim: 64,
        v_head_dim: 128,
        n_routed_experts: 256,
        num_experts_per_tok: 8,
        n_shared_experts: 1,
        first_k_dense_replace: 3,
        intermediate_size: 18432,
        moe_intermediate_size: 2048,
        vocab_size: 129280,
      },
      weightMap: wm,
    })
    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('decoder_llm')
    expect(scene.archSpec.attention.kind).toBe('MLA')
    expect(scene.archSpec.moe?.dense_layers).toBe(3)
    const timeline = scene.buildFlowTimeline({
      preset: 3,
      selectedLayer: 3,
      selectedVisionLayer: 0,
      prompt: 'Hello',
    })
    const atlas = scene.buildAtlas({
      tokens: DEFAULT_TOKENS,
      grid: null,
      depth: 'standard',
      preset: 3,
      selectedLayer: 3,
      selectedVisionLayer: 0,
    })
    for (const s of timeline) {
      expect(atlas.flows.has(s.id), `missing atlas flow '${s.id}'`).toBe(true)
    }
    const mlaStage = timeline.find(s => s.id === 'mla_latent_proj')!
    expect(scene.narrateStage(mlaStage, { tokens: ['Hello'], grid: null, layer: 3, visionLayer: 0 }).analogy).toContain(
      'KV cache'
    )
  })

  it('compiles google-t5/t5-base via encoder_decoder archetype with 100% atlas flow binding', () => {
    const ev = makeEvidence({
      repoId: 'google-t5/t5-base',
      rawConfig: {
        model_type: 't5',
        architectures: ['T5ForConditionalGeneration'],
        is_encoder_decoder: true,
        d_model: 768,
        d_ff: 3072,
        d_kv: 64,
        num_heads: 12,
        num_layers: 12,
        num_decoder_layers: 12,
        vocab_size: 32128,
        relative_attention_num_buckets: 32,
      },
      weightMap: {
        'shared.weight': 'model.safetensors',
        'encoder.block.0.layer.0.SelfAttention.q.weight': 'model.safetensors',
        'decoder.block.0.layer.0.SelfAttention.q.weight': 'model.safetensors',
        'decoder.block.0.layer.1.EncDecAttention.q.weight': 'model.safetensors',
      },
    })
    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('encoder_decoder')
    expect(scene.archSpec.modality).toBe('encoder_decoder')
    const timeline = scene.buildFlowTimeline({
      preset: 2,
      selectedLayer: 0,
      selectedVisionLayer: 0,
      prompt: 'translate',
    })
    const atlas = scene.buildAtlas({
      tokens: DEFAULT_TOKENS,
      grid: null,
      depth: 'standard',
      preset: 2,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    for (const s of timeline) {
      expect(atlas.flows.has(s.id), `missing atlas flow '${s.id}'`).toBe(true)
    }
  })

  it('compiles google-bert/bert-base-uncased via encoder_only archetype', () => {
    const ev = makeEvidence({
      repoId: 'google-bert/bert-base-uncased',
      rawConfig: {
        model_type: 'bert',
        architectures: ['BertModel'],
        hidden_size: 768,
        num_hidden_layers: 12,
        num_attention_heads: 12,
        intermediate_size: 3072,
        vocab_size: 30522,
        max_position_embeddings: 512,
      },
      weightMap: {
        'bert.embeddings.word_embeddings.weight': 'model.safetensors',
        'bert.encoder.layer.0.attention.self.query.weight': 'model.safetensors',
        'bert.pooler.dense.weight': 'model.safetensors',
      },
    })
    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('encoder_only')
    expect(scene.archSpec.modality).toBe('encoder_only')
    const timeline = scene.buildFlowTimeline({
      preset: 2,
      selectedLayer: 0,
      selectedVisionLayer: 0,
      prompt: 'hello',
    })
    const atlas = scene.buildAtlas({
      tokens: DEFAULT_TOKENS,
      grid: null,
      depth: 'standard',
      preset: 2,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    for (const s of timeline) {
      expect(atlas.flows.has(s.id), `missing atlas flow '${s.id}'`).toBe(true)
    }
  })

  it('compiles ai21labs/AI21-Jamba-Mini-1.6 via hybrid_ssm archetype with periodic schedule & Mamba/MoE primitives', () => {
    const wm: Record<string, string> = {
      'model.embed_tokens.weight': 's1',
      'lm_head.weight': 's2',
    }
    for (let i = 0; i < 8; i++) {
      if (i % 4 === 2) {
        wm[`model.layers.${i}.self_attn.q_proj.weight`] = 's1'
      } else {
        wm[`model.layers.${i}.mamba.in_proj.weight`] = 's1'
        wm[`model.layers.${i}.mamba.A_log`] = 's1'
      }
      wm[`model.layers.${i}.feed_forward.experts.0.gate_proj.weight`] = 's2'
      wm[`model.layers.${i}.feed_forward.experts.15.gate_proj.weight`] = 's2'
    }
    const ev = makeEvidence({
      repoId: 'ai21labs/AI21-Jamba-Mini-1.6',
      rawConfig: {
        model_type: 'jamba',
        architectures: ['JambaForCausalLM'],
        hidden_size: 4096,
        num_hidden_layers: 32,
        num_attention_heads: 32,
        num_key_value_heads: 8,
        intermediate_size: 14336,
        num_experts: 16,
        num_experts_per_tok: 2,
        attn_layer_period: 8,
        attn_layer_offset: 4,
        vocab_size: 65536,
      },
      weightMap: wm,
    })
    const scene = compileModelScene(ev)
    expect(scene.detection.archetypeId).toBe('hybrid_ssm')
    expect(scene.evidence.schedule.pattern).toBe('periodic_cycle')
    expect(scene.evidence.schedule.cyclePeriod).toBe(4)
    expect(scene.archSpec.hybrid_note).toBeTruthy()
    const primIds = resolveMatchingPrimitives(ev, scene.archSpec).map(p => p.id)
    expect(primIds).toEqual(expect.arrayContaining(['prim.mamba', 'prim.moe']))

    const timeline = scene.buildFlowTimeline({
      preset: 2,
      selectedLayer: 0,
      selectedVisionLayer: 0,
      prompt: 'Jamba',
    })
    const atlas = scene.buildAtlas({
      tokens: DEFAULT_TOKENS,
      grid: null,
      depth: 'standard',
      preset: 2,
      selectedLayer: 0,
      selectedVisionLayer: 0,
    })
    for (const s of timeline) {
      expect(atlas.flows.has(s.id), `missing atlas flow '${s.id}'`).toBe(true)
    }
  })
})
