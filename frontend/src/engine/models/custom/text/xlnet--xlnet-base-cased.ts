import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "xlnet/xlnet-base-cased",
  "archKey": "xlnet_xlnet_base_cased_arch",
  "family": "text",
  "subfamilyId": "text.permutation_lm",
  "priority": "P3",
  "displayName": "XLNet",
  "paperOrFamily": "xlnet - Two-Stream Segment-Recurrent Permutation LM (XLNet)",
  "summary": "XLNet (xlnet/xlnet-base-cased) implements Two-Stream Segment-Recurrent Permutation LM (XLNet) via XLNetLMHeadModel (12 layers, D=768; 114,633 HF downloads).",
  "mechanisms": [
    "XLNetLMHeadModel backbone (xlnet)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Two-Stream Segment-Recurrent Permutation LM (XLNet)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "vocab": 32000
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "XLNetLMHeadModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - XLNetLMHeadModel"
      }
    ],
    "stageOverrides": {
      "xln_rel": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Two-Stream Content/Query Rel-Pos Self-Attention",
            "sublabel": "D=768",
            "kind": "attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "Feed Forward MLP",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "XLNet Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "xln_in",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "xln_rel",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "xln_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "XLNet Live Walkthrough",
    "focusSummary": "Traces XLNet across Two-Stream Segment-Recurrent Permutation LM (XLNet) (12 layers, D=768).",
    "stageNarrations": {
      "xln_in": {
        "headline": "XLNet: Token Embedding + Cached Segment Memory",
        "summary": "Embeds current segment tokens and concatenates stopped-gradient hidden states cached from prior segments (Transformer-XL recurrence). Configured on XLNet (D=768).",
        "formula": "H_tilde = Concat(StopGrad(Mem_{t-1}), E[x_t])",
        "intuition": "Transforms activations along SEG CACHE MEM inside Two-Stream Segment-Recurrent Permutation LM (XLNet)."
      },
      "xln_rel": {
        "headline": "XLNet: Two-Stream Content/Query Rel-Pos Self-Attention",
        "summary": "Maintains two parallel streams across layers enabling autoregressive factorization over arbitrary token permutations without seeing target tokens prematurely. Configured on XLNet (D=768).",
        "formula": "Content h_t (sees x_t), Query g_t (only pos + Mem) via Relative Sinusoidal Bias",
        "intuition": "Transforms activations along 2-STREAM ATTN inside Two-Stream Segment-Recurrent Permutation LM (XLNet)."
      },
      "xln_head": {
        "headline": "XLNet: Query Stream LM Logits Head",
        "summary": "Predicts permuted target tokens strictly from final Query stream vectors g_L. Configured on XLNet (D=768).",
        "formula": "logits = W_lm * QueryStream_g_L",
        "intuition": "Transforms activations along LM HEAD inside Two-Stream Segment-Recurrent Permutation LM (XLNet)."
      }
    }
  }
})
