import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/timesfm-1.0-200m",
  "archKey": "google_timesfm_1_0_200m_arch",
  "family": "time_series",
  "subfamilyId": "time_series.seq2seq_forecaster",
  "priority": "P5",
  "displayName": "timesfm-1.0-200m",
  "paperOrFamily": "google - Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)",
  "summary": "timesfm-1.0-200m (google/timesfm-1.0-200m) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (4 architectural stages, multi-stage latent tensor pipeline; 323 HF downloads).",
  "mechanisms": [
    "Foundation Patched Seq2Seq / backbone (seq2seq_forecaster)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)"
  ],
  "diagram2d": {
    "inputLabel": "Temporal variate history [B, C, L]",
    "outputLabel": "Point/quantile forecast horizons or anomaly scores",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Foundation Patched Seq2Seq /"
      }
    ],
    "rightCallouts": [
      {
        "title": "Foundation Patched Seq2Seq /",
        "detail": "Foundation Patched Seq2Seq /"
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
            "sublabel": "[B, N_p, D]",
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
            "sublabel": "[B, H_chunk, D]",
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
    "focusLabel": "timesfm-1.0-200m Tensor Flow",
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
    "tourTitle": "timesfm-1.0-200m Live Walkthrough",
    "focusSummary": "Traces timesfm-1.0-200m across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "ts2s_patch": {
        "headline": "timesfm-1.0-200m: Instance RevIN Normalization & Causal Patch Embedding",
        "summary": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on timesfm-1.0-200m (multi-stage latent tensor pipeline).",
        "formula": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
        "intuition": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      },
      "ts2s_dec": {
        "headline": "timesfm-1.0-200m: Autoregressive Patched Decoder Stack (TimesFM / Lag-Llama)",
        "summary": "Applies causal self-attention over historical patches so every output patch predicts multi-step horizon chunks cleanly. Configured on timesfm-1.0-200m (multi-stage latent tensor pipeline).",
        "formula": "H = CausalRoPE_GQA_L(P_t)",
        "intuition": "Transforms activations along CAUSAL TS DECODER inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      },
      "ts2s_mix": {
        "headline": "timesfm-1.0-200m: Optional Cross-Horizon / Exogenous Feature Refinement",
        "summary": "Bridges static metadata or known future calendar features into predicted future patch slots. Configured on timesfm-1.0-200m (multi-stage latent tensor pipeline).",
        "formula": "H_ref = CrossAttn(Q=FutureQueries, K_V=H)",
        "intuition": "Transforms activations along HORIZON MIXER inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      },
      "ts2s_head": {
        "headline": "timesfm-1.0-200m: Multi-Horizon & Quantile Reverse-RevIN Output Head",
        "summary": "Outputs calibrated predictive quantiles (P10..P90) across horizon blocks and restores original physical units via inverse RevIN. Configured on timesfm-1.0-200m (multi-stage latent tensor pipeline).",
        "formula": "y_hat_q = InvRevIN(QuantileProj(H_ref))",
        "intuition": "Transforms activations along QUANTILE HEAD inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)."
      }
    }
  }
})
