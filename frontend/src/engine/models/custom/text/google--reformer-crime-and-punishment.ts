import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/reformer-crime-and-punishment",
  "archKey": "google_reformer_crime_and_punishment_arch",
  "family": "text",
  "subfamilyId": "text.efficient_attention_encoder",
  "priority": "P4",
  "displayName": "Reformer",
  "paperOrFamily": "google - Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)",
  "summary": "Reformer (google/reformer-crime-and-punishment) implements Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) via ReformerModelWithLMHead (6 layers, D=256; 8,375 HF downloads).",
  "mechanisms": [
    "ReformerModelWithLMHead backbone (reformer)",
    "6 layers with D=256, 2 heads",
    "Subfamily family grammar: Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)"
  ],
  "defaultDims": {
    "hidden": 256,
    "layers": 6,
    "heads": 2,
    "intermediate": 3072,
    "vocab": 320,
    "contextLength": 524288
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "524,288 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "6 layers / 2 heads",
        "detail": "D=256 - ReformerModelWithLMHead"
      }
    ],
    "stageOverrides": {
      "eff_attn": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Local Window + Global + Random Sparse Attn",
            "sublabel": "D=256",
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
    "focusLabel": "Reformer Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "eff_emb",
        "archetype": "vision_vit",
        "headCount": 2
      },
      {
        "stageId": "eff_attn",
        "archetype": "transformer_gqa",
        "headCount": 2
      },
      {
        "stageId": "eff_head",
        "archetype": "vision_vit",
        "headCount": 2
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Reformer Live Walkthrough",
    "focusSummary": "Traces Reformer across Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) (6 layers, D=256).",
    "stageNarrations": {
      "eff_emb": {
        "headline": "Reformer: Long-Context Token + Global Mask Stem",
        "summary": "Encodes long multi-page sequences up to 4k-16k positions while marking global [CLS]/question summary tokens. Configured on Reformer (D=256).",
        "formula": "X_0 = E[tokens] + P_pos[0..S]",
        "intuition": "Transforms activations along LONG EMBED inside Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)."
      },
      "eff_attn": {
        "headline": "Reformer: Local Window + Global + Random Sparse Attn",
        "summary": "Replaces quadratic O(N^2) attention with O(N) banded sliding windows anchored by global hub tokens or Nystrom landmark pooling. Configured on Reformer (D=256).",
        "formula": "Attn_sparse = LocalWindow(w) U GlobalNodes(g) U RandomLinks(r)",
        "intuition": "Transforms activations along SPARSE O(N) inside Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)."
      },
      "eff_head": {
        "headline": "Reformer: Encoder Pooler & Task Head",
        "summary": "Pools global summary tokens for long-document classification, QA, or retrieval. Configured on Reformer (D=256).",
        "formula": "y = Head(Pool_global(H_L))",
        "intuition": "Transforms activations along POOLER + HEAD inside Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)."
      }
    }
  }
})
