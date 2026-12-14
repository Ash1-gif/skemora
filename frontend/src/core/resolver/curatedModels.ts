/**
 * Layer 3 Curated Flagship Showcase Records (`src/core/resolver/curatedModels.ts`).
 * Inherits 100% from Layer-2 SubFamilyRecipe and applies typed graphPatches / explanationPatches.
 */
import { defineModelRecord, type CuratedModelRecord } from '../ir'

export const CURATED_SHOWCASE_MODELS: CuratedModelRecord[] = [
  defineModelRecord({
    repoIds: ['Qwen/Qwen2.5-1.5B-Instruct', 'Qwen/Qwen2.5-1.5B'],
    displayName: 'Qwen2.5-1.5B-Instruct',
    extendsSubFamily: 'qwen2_gqa',
    releaseYear: 2024,
    paperUrl: 'https://arxiv.org/abs/2412.15115',
    curatedSummary:
      'Compact 28-layer dense Qwen2.5 causal LLM featuring 12Q:2KV Grouped-Query Attention with QKV additive biases and 8960-wide SwiGLU FFN.',
    verifiedSpecs: {
      layers: 28,
      q_heads: 12,
      kv_heads: 2,
      tied_embeddings: true,
    },
    graphPatches: [
      {
        op: 'annotateNode',
        targetNodeId: 'v0.attention',
        badge: 'QKV Bias Enabled',
        tooltip: 'Unlike Llama/Qwen3, Qwen2.5 retains learned bias vectors on q_proj, k_proj, and v_proj to stabilize attention sinks across long contexts.',
        formulaLatex: 'Q = x W_Q + b_Q,\\; K = x W_K + b_K,\\; V = x W_V + b_V',
      },
      {
        op: 'annotateNode',
        targetNodeId: 'head',
        badge: '6:1 GQA KV Compression',
      },
    ],
    explanationPatches: [
      {
        op: 'replaceBeat',
        beatId: 'macro.intro',
        patch: {
          title: 'Qwen2.5-1.5B-Instruct: Compact GQA + QKV Bias',
          narration:
            'Qwen2.5-1.5B pairs a 151,936-token vocabulary with 28 uniform Transformer blocks using 6:1 Grouped-Query Attention (12 query heads sharing 2 KV heads) and explicit Q/K/V biases.',
          contrastTag: '6:1 KV Savings',
        },
      },
      {
        op: 'injectBeatBefore',
        anchorBeatId: 'macro.output',
        beat: {
          id: 'qwen25.qkv_bias',
          title: 'Explicit Q/K/V Attention Biases',
          preset: 3,
          focusNodeIds: ['v0.attention'],
          formulaLatex: 'Q = xW_Q + b_Q,\\quad K = xW_K + b_K',
          narration:
            'Every Qwen2.5 attention layer carries learned projection bias tensors (q_proj.bias, k_proj.bias, v_proj.bias) that act as an implicit attention-sink anchor during length extrapolation.',
          contrastTag: 'Qwen2.5 Signature',
          importance: 3,
        },
      },
    ],
  }),

  defineModelRecord({
    repoIds: ['HuggingFaceTB/SmolLM2-1.7B', 'HuggingFaceTB/SmolLM2-1.7B-Instruct'],
    displayName: 'SmolLM2-1.7B',
    extendsSubFamily: 'llama_smollm_gqa',
    releaseYear: 2024,
    paperUrl: 'https://arxiv.org/abs/2502.02737',
    curatedSummary:
      '24-layer on-device Transformer trained on 11T tokens using bias-free 32-head MHA/GQA attention, RMSNorm, RoPE (theta=130k), and SwiGLU MLP.',
    verifiedSpecs: {
      layers: 24,
      d_model: 2048,
      intermediate_size: 8192,
      tied_embeddings: true,
    },
    graphPatches: [
      {
        op: 'annotateNode',
        targetNodeId: 'v0.attention',
        badge: 'Zero-Bias Projections',
        tooltip: 'Pure linear W_Q, W_K, W_V projections with RoPE (no projection biases or QK-Norm).',
      },
      {
        op: 'annotateNode',
        targetNodeId: 'v0.ffn',
        badge: '4x SwiGLU Expansion',
        tooltip: 'Expands d_model=2048 -> 8192 intermediate via parallel gate_proj and up_proj fused with SiLU.',
      },
    ],
    explanationPatches: [
      {
        op: 'replaceBeat',
        beatId: 'macro.intro',
        patch: {
          title: 'SmolLM2-1.7B: Clean On-Device Transformer Backbone',
          narration:
            'SmolLM2-1.7B demonstrates the clean bias-free pre-norm recipe: 24 uniform layers with RMSNorm, implicit RoPE embeddings, linear attention projections, and 4x SwiGLU FFNs.',
          contrastTag: '1.7B Edge Scale',
        },
      },
      {
        op: 'injectBeatBefore',
        anchorBeatId: 'macro.output',
        beat: {
          id: 'smollm2.edge_efficiency',
          title: 'Bias-Free Linear Projections for Edge Runtimes',
          preset: 2,
          focusNodeIds: ['v0.attention', 'v0.ffn'],
          narration:
            'Dropping attention/MLP biases and QK-Norm simplifies quantization and fused GEMM execution across edge CPUs and NPUs while relying on RMSNorm pre-normalization for training stability.',
          contrastTag: 'Quant-Friendly',
          importance: 2,
        },
      },
    ],
  }),

  defineModelRecord({
    repoIds: ['deepseek-ai/DeepSeek-V3', 'deepseek-ai/DeepSeek-R1'],
    displayName: 'DeepSeek-V3',
    extendsSubFamily: 'deepseek_v3_mla_moe',
    releaseYear: 2024,
    paperUrl: 'https://arxiv.org/abs/2412.19437',
    curatedSummary:
      '671B-total / 37B-active FP8 MoE architecture pairing Multi-Head Latent Attention (MLA), 3 dense warmup layers + 58 fine-grained MoE layers (256 routed + 1 shared), and Multi-Token Prediction (MTP).',
    verifiedSpecs: {
      layers: 61,
      routed_experts: 256,
      shared_experts: 1,
      top_k: 8,
      kv_lora_rank: 512,
    },
    graphPatches: [
      {
        op: 'overrideVariantLabels',
        labels: {
          '0': 'Dense MLA Warmup (Layers 0-2)',
          '1': 'MLA + 256-Expert MoE Backbone (Layers 3-60)',
        },
      },
      {
        op: 'annotateNode',
        targetNodeId: 'v0.attention',
        badge: 'MLA Low-Rank KV Cache',
        tooltip: 'Compresses K/V into a 512-dim joint latent c_KV plus 64-dim decoupled RoPE key.',
      },
      {
        op: 'annotateNode',
        targetNodeId: 'v1.ffn',
        badge: 'Aux-Loss-Free Top-8/256 MoE',
        tooltip: 'Balances expert utilization via dynamic router bias terms (e_score_correction_bias) instead of auxiliary perplexity-hurting loss.',
      },
      {
        op: 'attachTrait',
        targetNodeId: 'head',
        placement: 'branch',
        traitId: 'head.mtp',
        badge: 'Multi-Token Prediction',
      },
    ],
    explanationPatches: [
      {
        op: 'replaceBeat',
        beatId: 'macro.intro',
        patch: {
          title: 'DeepSeek-V3: 671B Parameters, ~37B Active per Token',
          narration:
            'DeepSeek-V3 compresses KV cache by >93% using Multi-Head Latent Attention (MLA), starts with 3 dense warmup layers, and scales capacity through 58 fine-grained MoE layers in native FP8.',
          contrastTag: '37B Active / 671B Total',
        },
      },
      {
        op: 'injectBeatBefore',
        anchorBeatId: 'macro.output',
        beat: {
          id: 'deepseek.aux_free_balancing',
          title: 'Aux-Loss-Free Routing & Multi-Token Prediction',
          preset: 3,
          focusNodeIds: ['v1.ffn', 'head'],
          narration:
            'Per-expert routing bias terms (e_score_correction_bias) prevent expert collapse without adding auxiliary loss gradients, while the Multi-Token Prediction branch densifies training supervision and enables speculative decoding.',
          contrastTag: 'MLA + MTP + FP8',
          importance: 3,
        },
      },
    ],
  }),

  defineModelRecord({
    repoIds: ['Qwen/Qwen3-30B-A3B', 'Qwen/Qwen3-30B-A3B-Instruct-2507'],
    displayName: 'Qwen3-30B-A3B',
    extendsSubFamily: 'qwen3_moe_qk_norm',
    releaseYear: 2025,
    paperUrl: 'https://arxiv.org/abs/2505.09388',
    curatedSummary:
      '48-layer sparse MoE LLM (30.5B total / 3.3B active per token) combining QK-Norm stabilized GQA with 128 fine-grained routed experts (Top-8 active) and zero shared expert.',
    verifiedSpecs: {
      layers: 48,
      routed_experts: 128,
      shared_experts: 0,
      top_k: 8,
    },
    graphPatches: [
      {
        op: 'annotateNode',
        targetNodeId: 'v0.attention',
        badge: 'QK-Norm + Bias-Free GQA',
        tooltip: 'Applies RMSNorm to per-head Q and K vectors prior to RoPE rotation; removes QKV biases.',
      },
      {
        op: 'annotateNode',
        targetNodeId: 'v0.ffn',
        badge: '128 Routed Experts (Top-8)',
        tooltip: 'Every layer activates 8 of 128 specialized SwiGLU experts per token (~3.3B active parameters).',
      },
    ],
    explanationPatches: [
      {
        op: 'replaceBeat',
        beatId: 'macro.intro',
        patch: {
          title: 'Qwen3-30B-A3B: 30.5B Capacity at 3.3B Compute',
          narration:
            'Qwen3-30B-A3B allocates 48 sparse MoE layers with 128 fine-grained routed experts and Top-8 routing, cutting per-token FLOPs to ~11% of total parameters while preserving high reasoning capacity.',
          contrastTag: 'Top-8 / 128 MoE',
        },
      },
      {
        op: 'injectBeatBefore',
        anchorBeatId: 'macro.output',
        beat: {
          id: 'qwen3_moe.qk_norm_spotlight',
          title: 'QK-Norm Replaces QKV Biases Across 48 MoE Layers',
          preset: 3,
          focusNodeIds: ['v0.attention', 'v0.ffn'],
          formulaLatex: 'Q = \\mathrm{RMSNorm}(xW_Q),\\quad K = \\mathrm{RMSNorm}(xW_K)',
          narration:
            'Replacing Qwen2.5 projection biases with per-head QK-Norm stabilizes attention logits at scale alongside unshared 128-expert Top-8 sparse SwiGLU routing.',
          contrastTag: 'Qwen3 Architecture',
          importance: 3,
        },
      },
    ],
  }),
]

export function findCuratedModelRecord(repoId?: string): CuratedModelRecord | undefined {
  if (!repoId) return undefined
  const needle = repoId.trim().toLowerCase()
  return CURATED_SHOWCASE_MODELS.find(rec =>
    rec.repoIds.some(id => id.toLowerCase() === needle)
  )
}
