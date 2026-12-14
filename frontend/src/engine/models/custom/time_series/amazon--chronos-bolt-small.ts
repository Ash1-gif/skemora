import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "amazon/chronos-bolt-small",
  "archKey": "amazon_chronos_bolt_small_arch",
  "family": "time_series",
  "subfamilyId": "time_series.encoder_forecaster",
  "priority": "P1",
  "displayName": "Chronos-Bolt Small",
  "paperOrFamily": "amazon - Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)",
  "summary": "Chronos-Bolt Small (amazon/chronos-bolt-small) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via ChronosBoltModelForForecasting (6 layers, D=512; 1,084,000 HF downloads).",
  "mechanisms": [
    "ChronosBoltModelForForecasting backbone (t5)",
    "6 layers with D=512, 8 heads",
    "Subfamily family grammar: Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)"
  ],
  "defaultDims": {
    "hidden": 512,
    "layers": 6,
    "heads": 8,
    "vocab": 2,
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
        "title": "6 layers / 8 heads",
        "detail": "D=512 - ChronosBoltModelForForecasting"
      }
    ],
    "stageOverrides": {
      "ts_encoder": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Time + Variate Attention Stack",
            "sublabel": "D=512",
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
    "focusLabel": "Chronos-Bolt Small Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "ts_input",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "ts_encoder",
        "archetype": "transformer_gqa",
        "headCount": 8
      },
      {
        "stageId": "ts_head",
        "archetype": "vision_vit",
        "headCount": 8
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Chronos-Bolt Small Live Walkthrough",
    "focusSummary": "Traces Chronos-Bolt Small across Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) (6 layers, D=512).",
    "stageNarrations": {
      "ts_input": {
        "headline": "Chronos-Bolt Small: Historical Time Series Context",
        "summary": "Univariate or multivariate context history normalized per series and sliced into non-overlapping temporal patches. Configured on Chronos-Bolt Small (D=512).",
        "formula": "x_{1:L} -> normalize + patchify(P_in)",
        "intuition": "Transforms activations along SERIES INPUT inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)."
      },
      "ts_encoder": {
        "headline": "Chronos-Bolt Small: Time + Variate Attention Stack",
        "summary": "Bidirectional attention alternating across temporal patch positions and variate group channels with RoPE. Configured on Chronos-Bolt Small (D=512).",
        "formula": "H' = GroupAttn(TimeAttn(H)) + SwiGLU(H)",
        "intuition": "Transforms activations along TS ENCODER inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)."
      },
      "ts_head": {
        "headline": "Chronos-Bolt Small: Quantile Patch Output Head",
        "summary": "Projects encoded patch states directly into multi-horizon quantile forecast trajectories. Configured on Chronos-Bolt Small (D=512).",
        "formula": "y_hat_{L+1:L+H}^{(q)} = W_out(H_last)",
        "intuition": "Transforms activations along QUANTILE HEAD inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)."
      }
    }
  }
})
