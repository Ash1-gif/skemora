import { defineModelOverride } from '../types'

export default defineModelOverride({
  repoIds: ['Qwen/Qwen3-30B-A3B', 'Qwen/Qwen3-30B-A3B-Instruct-2507'],
  displayName: 'Qwen3-30B-A3B',
  extendsSubFamily: 'text.causal_moe',
  releaseYear: 2025,
  paperUrl: 'https://arxiv.org/abs/2505.09388',
  curatedSummary:
    '48-layer sparse MoE LLM (30.5B total / 3.3B active per token) combining QK-Norm stabilized GQA with 128 fine-grained routed experts (Top-8 active) and zero shared expert.',
  verifiedSpecs: {
    priority: 'P1',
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
        formulaLatex: 'Q = RMSNorm(x · W_Q),   K = RMSNorm(x · W_K)',
        narration:
          'Replacing Qwen2.5 projection biases with per-head QK-Norm stabilizes attention logits at scale alongside unshared 128-expert Top-8 sparse SwiGLU routing.',
        contrastTag: 'Qwen3 Architecture',
        importance: 3,
      },
    },
  ],
})
