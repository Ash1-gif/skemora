import { defineModelOverride } from '../types'

export default defineModelOverride({
  repoIds: ['deepseek-ai/DeepSeek-V3', 'deepseek-ai/DeepSeek-R1', 'deepseek-ai/DeepSeek-V3-0324'],
  displayName: 'DeepSeek-V3',
  extendsSubFamily: 'text.causal_mla',
  releaseYear: 2024,
  paperUrl: 'https://arxiv.org/abs/2412.19437',
  curatedSummary:
    '671B-total / 37B-active FP8 MoE architecture pairing Multi-Head Latent Attention (MLA), 3 dense warmup layers + 58 fine-grained MoE layers (256 routed + 1 shared, Top-8), aux-loss-free bias balancing, and Multi-Token Prediction (MTP).',
  verifiedSpecs: {
    priority: 'P1',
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
      tooltip: 'Balances expert utilization via dynamic router bias terms (e_score_correction_bias) without auxiliary perplexity-hurting loss.',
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
})
