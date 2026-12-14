import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "amazon/chronos-bolt-base",
  "archKey": "amazon_chronos_bolt_base_arch",
  "family": "time_series",
  "subfamilyId": "time_series.encoder_forecaster",
  "priority": "P2",
  "displayName": "Amazon Chronos-Bolt Base",
  "paperOrFamily": "amazon - Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)",
  "summary": "Amazon Chronos-Bolt Base (amazon/chronos-bolt-base) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via ChronosBoltModelForForecasting (12 layers, D=768; 510,936 HF downloads).",
  "mechanisms": [
    "ChronosBoltModelForForecasting backbone (t5)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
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
        "title": "12 layers / 12 heads",
        "detail": "D=768 - ChronosBoltModelForForecasting"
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
    "focusLabel": "Amazon Chronos-Bolt Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "ts_input",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "ts_encoder",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "ts_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Amazon Chronos-Bolt Base Live Walkthrough",
    "focusSummary": "Traces Amazon Chronos-Bolt Base across Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) (12 layers, D=768).",
    "stageNarrations": {
      "ts_input": {
        "headline": "Amazon Chronos-Bolt Base: Historical Time Series Context",
        "summary": "Univariate or multivariate context history normalized per series and sliced into non-overlapping temporal patches. Configured on Amazon Chronos-Bolt Base (D=768).",
        "formula": "x_{1:L} -> normalize + patchify(P_in)",
        "intuition": "Transforms activations along SERIES INPUT inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)."
      },
      "ts_encoder": {
        "headline": "Amazon Chronos-Bolt Base: Time + Variate Attention Stack",
        "summary": "Bidirectional attention alternating across temporal patch positions and variate group channels with RoPE. Configured on Amazon Chronos-Bolt Base (D=768).",
        "formula": "H' = GroupAttn(TimeAttn(H)) + SwiGLU(H)",
        "intuition": "Transforms activations along TS ENCODER inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)."
      },
      "ts_head": {
        "headline": "Amazon Chronos-Bolt Base: Quantile Patch Output Head",
        "summary": "Projects encoded patch states directly into multi-horizon quantile forecast trajectories. Configured on Amazon Chronos-Bolt Base (D=768).",
        "formula": "y_hat_{L+1:L+H}^{(q)} = W_out(H_last)",
        "intuition": "Transforms activations along QUANTILE HEAD inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)."
      }
    }
  }
})
