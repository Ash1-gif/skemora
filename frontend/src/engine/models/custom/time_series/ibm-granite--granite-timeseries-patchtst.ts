import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ibm-granite/granite-timeseries-patchtst",
  "archKey": "ibm_granite_granite_timeseries_patchtst_arch",
  "family": "time_series",
  "subfamilyId": "time_series.patch_transformer_forecaster",
  "priority": "P4",
  "displayName": "PatchTST",
  "paperOrFamily": "ibm-granite - Channel-Independent Patch Transformer (PatchTST)",
  "summary": "PatchTST (ibm-granite/granite-timeseries-patchtst) implements Channel-Independent Patch Transformer (PatchTST) via PatchTSTForPrediction (3 layers, D=128; 3,221 HF downloads).",
  "mechanisms": [
    "PatchTSTForPrediction backbone (patchtst)",
    "3 layers with D=128, 16 heads",
    "Subfamily family grammar: Channel-Independent Patch Transformer (PatchTST)"
  ],
  "defaultDims": {
    "hidden": 128,
    "layers": 3,
    "heads": 16,
    "intermediate": 512
  },
  "diagram2d": {
    "inputLabel": "Temporal variate history [B, C, L]",
    "outputLabel": "Point/quantile forecast horizons or anomaly scores",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "PatchTSTForPrediction"
      }
    ],
    "rightCallouts": [
      {
        "title": "3 layers / 16 heads",
        "detail": "D=128 - PatchTSTForPrediction"
      }
    ],
    "stageOverrides": {
      "ptst_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Shared Bidirectional PatchTST Transformer Encoder",
            "sublabel": "D=128",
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
    "focusLabel": "PatchTST Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "ptst_in",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "ptst_conv",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "ptst_enc",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "ptst_head",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "PatchTST Live Walkthrough",
    "focusSummary": "Traces PatchTST across Channel-Independent Patch Transformer (PatchTST) (3 layers, D=128).",
    "stageNarrations": {
      "ptst_in": {
        "headline": "PatchTST: Channel-Independent RevIN & Overlapping Patch Tokenizer",
        "summary": "Splits M multivariate channels cleanly into M independent univariate patch sequences sharing transformer weights. Configured on PatchTST (D=128).",
        "formula": "Z_0^{(c)} = PatchProj(RevIN(x^{(c)})) + LearnPos_p",
        "intuition": "Transforms activations along CHANNEL-IND PATCH inside Channel-Independent Patch Transformer (PatchTST)."
      },
      "ptst_conv": {
        "headline": "PatchTST: Local Intra-Patch Temporal Feature Stem",
        "summary": "Extracts short-range intra-patch trends and seasonal slopes before global patch attention. Configured on PatchTST (D=128).",
        "formula": "Z_1 = Z_0 + Conv1d_Residual(Z_0)",
        "intuition": "Transforms activations along PATCH CONV MIX inside Channel-Independent Patch Transformer (PatchTST)."
      },
      "ptst_enc": {
        "headline": "PatchTST: Shared Bidirectional PatchTST Transformer Encoder",
        "summary": "Attends across non-local seasonal cycles and multi-week trends across patches while preventing inter-channel noise leakage. Configured on PatchTST (D=128).",
        "formula": "H^{(c)} = SharedEncoder_L(Z_1^{(c)})",
        "intuition": "Transforms activations along PATCHTST ENCODER inside Channel-Independent Patch Transformer (PatchTST)."
      },
      "ptst_head": {
        "headline": "PatchTST: Flattened Horizon Linear / Student-t Prediction Head",
        "summary": "Flattens all contextualized patch tokens directly into horizon predictions per channel with original units restored. Configured on PatchTST (D=128).",
        "formula": "y_hat^{(c)} = InvRevIN(FlattenLinear(H^{(c)}))",
        "intuition": "Transforms activations along FLATTENED HEAD inside Channel-Independent Patch Transformer (PatchTST)."
      }
    }
  }
})
