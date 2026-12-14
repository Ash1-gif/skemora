import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/timesformer-base-finetuned-k400",
  "archKey": "facebook_timesformer_base_finetuned_k400_arch",
  "family": "video",
  "subfamilyId": "video.factorized_spatiotemporal_transformer",
  "priority": "P4",
  "displayName": "TimeSformer",
  "paperOrFamily": "facebook - Divided Space-Time Video Transformer (TimeSformer)",
  "summary": "TimeSformer (facebook/timesformer-base-finetuned-k400) implements Divided Space-Time Video Transformer (TimeSformer) via TimesformerForVideoClassification (12 layers, D=768; 11,100 HF downloads).",
  "mechanisms": [
    "TimesformerForVideoClassification backbone (timesformer)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Divided Space-Time Video Transformer (TimeSformer)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "resolution": "224x224"
  },
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "224x224"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - TimesformerForVideoClassification"
      }
    ],
    "stageOverrides": {
      "fact_time": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Divided Temporal Self-Attention (Same Coordinate Across T)",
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
      },
      "fact_space": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Divided Spatial Self-Attention + FFN Stack",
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
    "focusLabel": "TimeSformer Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "fact_in",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "fact_time",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "fact_space",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "fact_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "TimeSformer Live Walkthrough",
    "focusSummary": "Traces TimeSformer across Divided Space-Time Video Transformer (TimeSformer) (12 layers, D=768).",
    "stageNarrations": {
      "fact_in": {
        "headline": "TimeSformer: Frame Patchify + Spatial & Temporal Pos Embed",
        "summary": "Splits each video frame into 2D patches tagged with separate spatial and temporal positional signals. Configured on TimeSformer (D=768).",
        "formula": "X_0 = PatchEmbed_2D(V) + E_space + E_time",
        "intuition": "Transforms activations along 2D+T EMBED inside Divided Space-Time Video Transformer (TimeSformer)."
      },
      "fact_time": {
        "headline": "TimeSformer: Divided Temporal Self-Attention (Same Coordinate Across T)",
        "summary": "First attends strictly along frame axis T at each fixed spatial patch location (O(T^2 * N) savings). Configured on TimeSformer (D=768).",
        "formula": "Z_t = Softmax(Q_t * K_t^T) * V_t + X",
        "intuition": "Transforms activations along TEMPORAL ATTN inside Divided Space-Time Video Transformer (TimeSformer)."
      },
      "fact_space": {
        "headline": "TimeSformer: Divided Spatial Self-Attention + FFN Stack",
        "summary": "Then attends strictly within each frame spatial grid before MLP mixing. Configured on TimeSformer (D=768).",
        "formula": "Z_s = MLP(Softmax(Q_s * K_s^T) * V_s + Z_t)",
        "intuition": "Transforms activations along SPATIAL ATTN inside Divided Space-Time Video Transformer (TimeSformer)."
      },
      "fact_head": {
        "headline": "TimeSformer: [CLS] Video Summary & Action Classification Head",
        "summary": "Aggregates final space-time summary tokens into video action predictions. Configured on TimeSformer (D=768).",
        "formula": "logits = Classifier(LN(H_[CLS]))",
        "intuition": "Transforms activations along ACTION HEAD inside Divided Space-Time Video Transformer (TimeSformer)."
      }
    }
  }
})
