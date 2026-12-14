import { defineModelOverride } from '../types'

export default defineModelOverride({
  repoIds: ['Qwen/Qwen4-35B-A3B', 'Qwen/Qwen4-35B-A3B-FP8'],
  displayName: 'Qwen4-35B-A3B',
  extendsSubFamily: 'multimodal.spatial_merger_vlm',
  releaseYear: 2026,
  curatedSummary:
    'Hybrid 3:1 Gated DeltaNet + M-RoPE full-attention VLM with 256 routed experts (Top-8) + 1 shared expert, a layer-1 Tri-Gram Per-Layer Embedding table, and 2x2 vision spatial merger.',
  verifiedSpecs: {
    priority: 'P1',
    layers: 40,
    routed_experts: 256,
    shared_experts: 1,
    top_k: 8,
    deltanet_ratio: '3:1 DeltaNet : M-RoPE Full Attn',
  },
  graphPatches: [
    {
      op: 'annotateNode',
      targetNodeId: 'backbone',
      badge: '3:1 Gated DeltaNet : M-RoPE + Top-8/256 MoE',
      tooltip:
        '30 recurrent O(1)-state Gated DeltaNet blocks interleaved with 10 M-RoPE attention blocks, plus a 160M-row Tri-Gram PLE lookup table at Layer 1.',
    },
  ],
  explanationPatches: [
    {
      op: 'replaceBeat',
      beatId: 'macro.intro',
      patch: {
        title: 'Qwen4-35B-A3B: Hybrid Gated DeltaNet + 256-Expert MoE VLM',
        narration:
          'Qwen4 pairs a native 2x2 spatial-merger ViT with a 40-layer sparse MoE backbone (35B total / 3.9B active) that replaces 75% of softmax attention layers with linear O(1)-memory Gated DeltaNet scans.',
        contrastTag: '3:1 DeltaNet + MoE',
      },
    },
    {
      op: 'injectBeatBefore',
      anchorBeatId: 'macro.output',
      beat: {
        id: 'qwen4.deltanet_ple',
        title: 'Recurrent Gated DeltaNet State & Layer-1 Tri-Gram Table',
        preset: 3,
        focusNodeIds: ['backbone'],
        formulaLatex: 'S_t = alpha_t · S_{t-1} + k_t^T · (v_t - S_{t-1} · k_t)',
        narration:
          'Gated DeltaNet maintains fixed-size matrix state across tokens via 4-tap depthwise conv1d + delta error correction, augmented on Layer 1 by a gated Tri-Gram per-layer embedding lookup.',
        contrastTag: 'O(1) Recurrent KV State',
        importance: 3,
      },
    },
  ],
})
