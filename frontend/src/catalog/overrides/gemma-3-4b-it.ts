import { defineModelOverride } from '../types'

export default defineModelOverride({
  repoIds: ['google/gemma-3-4b-it', 'google/gemma-3-12b-it', 'google/gemma-3-27b-it'],
  displayName: 'Gemma 3 Multimodal',
  extendsSubFamily: 'multimodal.token_fusion_mlp',
  releaseYear: 2025,
  paperUrl: 'https://arxiv.org/abs/2503.19786',
  curatedSummary:
    'Hybrid 5:1 sliding-window (W=1024) to global attention VLM pairing a SigLIP vision encoder + AvgPool2d spatial merger with 4-norm sandwich Transformer blocks and prefix-bidirectional image masking.',
  verifiedSpecs: {
    priority: 'P1',
    sliding_window_cadence: '5:1 local (1024) : global',
    norm_mode: '4-norm sandwich per layer',
    vision_tokens_per_crop: 256,
  },
  graphPatches: [
    {
      op: 'annotateNode',
      targetNodeId: 'backbone',
      badge: '5:1 Sliding:Global + 4-Norm Sandwich',
      tooltip:
        'Interleaves 5 local sliding-window (W=1,024, theta=10k) layers per 1 global RoPE (theta=1M) layer with pre/post RMSNorm around both attention and FFN.',
    },
  ],
  explanationPatches: [
    {
      op: 'replaceBeat',
      beatId: 'macro.intro',
      patch: {
        title: 'Gemma 3: 5:1 Sliding-Window VLM with AvgPool2d Merger',
        narration:
          'Gemma 3 couples a SigLIP encoder downsampled via 2D average pooling (256 visual tokens per crop) with a decoder alternating 5 local W=1,024 layers for every 1 global attention layer.',
        contrastTag: '5:1 Sliding + Sandwich Norm',
      },
    },
    {
      op: 'injectBeatBefore',
      anchorBeatId: 'macro.output',
      beat: {
        id: 'gemma3.sliding_cadence',
        title: '5:1 Sliding Window & Prefix Bidirectional Image Mask',
        preset: 3,
        focusNodeIds: ['backbone'],
        formulaLatex: 'mask[i, j] = 0 if (both image) or (i - W < j <= i), else -inf',
        narration:
          'Unlike pure causal masks, Gemma 3 enables full bidirectional attention across each image block while capping 83% of layers to W=1,024 KV windows to bound long-context memory.',
        contrastTag: 'KV Cache -83%',
        importance: 3,
      },
    },
  ],
})
