import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/bigbird-roberta-base",
  "archKey": "google_bigbird_roberta_base_arch",
  "family": "text",
  "subfamilyId": "text.efficient_attention_encoder",
  "priority": "P3",
  "displayName": "BigBird",
  "paperOrFamily": "google - Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)",
  "summary": "BigBird (google/bigbird-roberta-base) implements Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) via BigBirdForPreTraining (12 layers, D=768; 99,608 HF downloads).",
  "mechanisms": [
    "BigBirdForPreTraining backbone (big_bird)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 50358,
    "contextLength": 4096
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "4,096 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - BigBirdForPreTraining"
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
    "focusLabel": "BigBird Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "eff_emb",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "eff_attn",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "eff_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "BigBird Live Walkthrough",
    "focusSummary": "Traces BigBird across Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) (12 layers, D=768).",
    "stageNarrations": {
      "eff_emb": {
        "headline": "BigBird: Long-Context Token + Global Mask Stem",
        "summary": "Encodes long multi-page sequences up to 4k-16k positions while marking global [CLS]/question summary tokens. Configured on BigBird (D=768).",
        "formula": "X_0 = E[tokens] + P_pos[0..S]",
        "intuition": "Transforms activations along LONG EMBED inside Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)."
      },
      "eff_attn": {
        "headline": "BigBird: Local Window + Global + Random Sparse Attn",
        "summary": "Replaces quadratic O(N^2) attention with O(N) banded sliding windows anchored by global hub tokens or Nystrom landmark pooling. Configured on BigBird (D=768).",
        "formula": "Attn_sparse = LocalWindow(w) U GlobalNodes(g) U RandomLinks(r)",
        "intuition": "Transforms activations along SPARSE O(N) inside Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)."
      },
      "eff_head": {
        "headline": "BigBird: Encoder Pooler & Task Head",
        "summary": "Pools global summary tokens for long-document classification, QA, or retrieval. Configured on BigBird (D=768).",
        "formula": "y = Head(Pool_global(H_L))",
        "intuition": "Transforms activations along POOLER + HEAD inside Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom)."
      }
    }
  }
})
