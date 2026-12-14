import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Salesforce/moirai-1.0-R-base",
  "archKey": "salesforce_moirai_1_0_r_base_arch",
  "family": "time_series",
  "subfamilyId": "time_series.seq2seq_forecaster",
  "priority": "P4",
  "displayName": "Moirai 1.0 R Base",
  "paperOrFamily": "Salesforce - Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)",
  "summary": "Moirai 1.0 R Base (Salesforce/moirai-1.0-R-base) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (12 layers, D=768; 7,564 HF downloads).",
  "mechanisms": [
    "Foundation Patched Seq2Seq / backbone (seq2seq_forecaster)",
    "12 layers with D=768",
    "Subfamily family grammar: Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "contextLength": 512
  },
  "diagram2d": {
    "inputLabel": "Temporal variate history [B, C, L]",
    "outputLabel": "Point/quantile forecast horizons or anomaly scores",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "512 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers",
        "detail": "D=768 - Foundation Patched Seq2Seq /"
      }
    ],
    "stageOverrides": {
      "ts2s_dec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Autoregressive Patched Decoder Stack (TimesFM / Lag-Llama)",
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
      "ts2s_mix": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Optional Cross-Horizon / Exogenous Feature Refinement",
            "sublabel": "D=768",
            "kind": "cross_attn",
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
    "focusLabel": "Moirai 1.0 R Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "ts2s_patch",
        "archetype": "vision_vit"
      },
      {
        "stageId": "ts2s_dec",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "ts2s_mix",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "ts2s_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Moirai 1.0 R Base Live Walkthrough",
    "focusSummary": "Traces Moirai 1.0 R Base across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (12 layers, D=768).",
    "stageNarrations": {
      "ts2s_patch": {
        "headline": "Moirai 1.0 R Base: Instance RevIN Normalization & Causal Patch Embedding",
        "summary": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on Moirai 1.0 R Base (D=768).",
        "formula": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
        "intuition": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      },
      "ts2s_dec": {
        "headline": "Moirai 1.0 R Base: Autoregressive Patched Decoder Stack (TimesFM / Lag-Llama)",
        "summary": "Applies causal self-attention over historical patches so every output patch predicts multi-step horizon chunks cleanly. Configured on Moirai 1.0 R Base (D=768).",
        "formula": "H = CausalRoPE_GQA_L(P_t)",
        "intuition": "Transforms activations along CAUSAL TS DECODER inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      },
      "ts2s_mix": {
        "headline": "Moirai 1.0 R Base: Optional Cross-Horizon / Exogenous Feature Refinement",
        "summary": "Bridges static metadata or known future calendar features into predicted future patch slots. Configured on Moirai 1.0 R Base (D=768).",
        "formula": "H_ref = CrossAttn(Q=FutureQueries, K_V=H)",
        "intuition": "Transforms activations along HORIZON MIXER inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      },
      "ts2s_head": {
        "headline": "Moirai 1.0 R Base: Multi-Horizon & Quantile Reverse-RevIN Output Head",
        "summary": "Outputs calibrated predictive quantiles (P10..P90) across horizon blocks and restores original physical units via inverse RevIN. Configured on Moirai 1.0 R Base (D=768).",
        "formula": "y_hat_q = InvRevIN(QuantileProj(H_ref))",
        "intuition": "Transforms activations along QUANTILE HEAD inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      }
    }
  }
})
