import { defineModelOverride } from '../types'

export default defineModelOverride({
  repoIds: ['Qwen/Qwen3-0.6B'],
  displayName: 'Qwen3-0.6B',
  extendsSubFamily: 'text.causal_dense_llm',
  releaseYear: 2025,
  paperUrl: 'https://arxiv.org/abs/2505.09388',
  curatedSummary:
    '28-layer dense Qwen3 LLM featuring oversized 128-dim head geometry (16Q:8KV with D=1,024 so Q width = 2,048), per-head QK-Norm, RoPE theta=1M, and tied embeddings.',
  verifiedSpecs: {
    priority: 'P1',
    layers: 28,
    hidden: 1024,
    head_dim: 128,
    q_heads: 16,
    kv_heads: 8,
    tied_embeddings: true,
  },
  graphPatches: [
    {
      op: 'attachTrait',
      targetNodeId: 'v0.attention',
      placement: 'inside',
      traitId: 'norm.qk_norm',
      badge: 'Per-Head QK-Norm (d=128)',
    },
    {
      op: 'annotateNode',
      targetNodeId: 'v0.attention',
      badge: '128d Head Geometry (2:1 GQA)',
      tooltip: 'Uses d_head=128 (q_proj outputs 2048 dims from d_model=1024) with per-head QK-Norm before RoPE.',
    },
  ],
  explanationPatches: [
    {
      op: 'replaceBeat',
      beatId: 'macro.intro',
      patch: {
        title: 'Qwen3-0.6B: Oversized Head Dim & Per-Head QK-Norm',
        narration:
          'Unlike standard d_head = hidden/heads sizing, Qwen3-0.6B decouples d_head=128 across 16Q:8KV heads (2,048 query width vs 1,024 hidden state) and stabilizes softmax entropy via per-head RMSNorm on Q and K.',
        contrastTag: 'Decoupled d_head=128',
      },
    },
  ],
})
