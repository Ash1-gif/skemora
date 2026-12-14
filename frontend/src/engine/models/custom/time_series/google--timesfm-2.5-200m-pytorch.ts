import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/timesfm-2.5-200m-pytorch",
  "archKey": "google_timesfm_2_5_200m_pytorch_arch",
  "family": "time_series",
  "subfamilyId": "time_series.seq2seq_forecaster",
  "priority": "P1",
  "displayName": "Google TimesFM 2.0 / 2.5 / 3.0",
  "paperOrFamily": "google - Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)",
  "summary": "Google TimesFM 2.0 / 2.5 / 3.0 (google/timesfm-2.5-200m-pytorch) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via TimesFmModelForPrediction (20 layers, D=1280; 2,062,950 HF downloads).",
  "mechanisms": [
    "TimesFmModelForPrediction backbone (timesfm)",
    "20 layers with D=1280, 16 heads",
    "Subfamily family grammar: Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 20,
    "heads": 16,
    "intermediate": 1280
  },
  "diagram2d": {
    "inputLabel": "Temporal variate history [B, C, L]",
    "outputLabel": "Point/quantile forecast horizons or anomaly scores",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "TimesFmModelForPrediction"
      }
    ],
    "rightCallouts": [
      {
        "title": "20 layers / 16 heads",
        "detail": "D=1280 - TimesFmModelForPrediction"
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
            "sublabel": "D=1280",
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
            "sublabel": "D=1280",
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
    "focusLabel": "Google TimesFM 2.0 / 2.5 / 3.0 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "ts2s_patch",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "ts2s_dec",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "ts2s_mix",
        "archetype": "cross_attn_cond",
        "headCount": 16
      },
      {
        "stageId": "ts2s_head",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Google TimesFM 2.0 / 2.5 / 3.0 Live Walkthrough",
    "focusSummary": "Traces Google TimesFM 2.0 / 2.5 / 3.0 across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (20 layers, D=1280).",
    "stageNarrations": {
      "ts2s_patch": {
        "headline": "Google TimesFM 2.0 / 2.5 / 3.0: Instance RevIN Normalization & Causal Patch Embedding",
        "summary": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on Google TimesFM 2.0 / 2.5 / 3.0 (D=1280).",
        "formula": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
        "intuition": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      },
      "ts2s_dec": {
        "headline": "Google TimesFM 2.0 / 2.5 / 3.0: Autoregressive Patched Decoder Stack (TimesFM / Lag-Llama)",
        "summary": "Applies causal self-attention over historical patches so every output patch predicts multi-step horizon chunks cleanly. Configured on Google TimesFM 2.0 / 2.5 / 3.0 (D=1280).",
        "formula": "H = CausalRoPE_GQA_L(P_t)",
        "intuition": "Transforms activations along CAUSAL TS DECODER inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      },
      "ts2s_mix": {
        "headline": "Google TimesFM 2.0 / 2.5 / 3.0: Optional Cross-Horizon / Exogenous Feature Refinement",
        "summary": "Bridges static metadata or known future calendar features into predicted future patch slots. Configured on Google TimesFM 2.0 / 2.5 / 3.0 (D=1280).",
        "formula": "H_ref = CrossAttn(Q=FutureQueries, K_V=H)",
        "intuition": "Transforms activations along HORIZON MIXER inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      },
      "ts2s_head": {
        "headline": "Google TimesFM 2.0 / 2.5 / 3.0: Multi-Horizon & Quantile Reverse-RevIN Output Head",
        "summary": "Outputs calibrated predictive quantiles (P10..P90) across horizon blocks and restores original physical units via inverse RevIN. Configured on Google TimesFM 2.0 / 2.5 / 3.0 (D=1280).",
        "formula": "y_hat_q = InvRevIN(QuantileProj(H_ref))",
        "intuition": "Transforms activations along QUANTILE HEAD inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      }
    }
  }
})
