import { defineModelOverride } from '../types'

export default defineModelOverride({
  repoIds: ['Qwen/Qwen2.5-1.5B-Instruct', 'Qwen/Qwen2.5-1.5B'],
  displayName: 'Qwen2.5-1.5B-Instruct',
  extendsSubFamily: 'text.causal_dense_llm',
  releaseYear: 2024,
  paperUrl: 'https://arxiv.org/abs/2412.15115',
  curatedSummary:
    'Compact 28-layer dense Qwen2.5 causal LLM featuring 12Q:2KV Grouped-Query Attention with QKV additive biases, RoPE theta=1M, and 8,960-wide SwiGLU FFN.',
  verifiedSpecs: {
    priority: 'P1',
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
      tooltip:
        'Retains learned bias vectors on q_proj, k_proj, and v_proj to stabilize attention sinks across 32K contexts.',
      formulaLatex: 'Q = x · W_Q + b_Q,   K = x · W_K + b_K,   V = x · W_V + b_V',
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
        formulaLatex: 'Q = x · W_Q + b_Q,   K = x · W_K + b_K',
        narration:
          'Every Qwen2.5 attention layer carries learned projection bias tensors (q_proj.bias, k_proj.bias, v_proj.bias) that act as an implicit attention-sink anchor during length extrapolation.',
        contrastTag: 'Qwen2.5 Signature',
        importance: 3,
      },
    },
  ],
})
