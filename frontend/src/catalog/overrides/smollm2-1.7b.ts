import { defineModelOverride } from '../types'

export default defineModelOverride({
  repoIds: ['HuggingFaceTB/SmolLM2-1.7B', 'HuggingFaceTB/SmolLM2-1.7B-Instruct'],
  displayName: 'SmolLM2-1.7B',
  extendsSubFamily: 'text.causal_dense_llm',
  releaseYear: 2024,
  paperUrl: 'https://arxiv.org/abs/2502.02737',
  curatedSummary:
    '24-layer on-device Transformer trained on 11T tokens using bias-free 32-head attention, RMSNorm, RoPE (theta=130k), and 4x SwiGLU MLP.',
  verifiedSpecs: {
    priority: 'P1',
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
      tooltip: 'Pure linear W_Q, W_K, W_V projections with RoPE theta=130k (no projection biases or QK-Norm).',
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
})
