import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "amazon/chronos-2",
  "archKey": "amazon_chronos_2_arch",
  "family": "time_series",
  "subfamilyId": "time_series.encoder_forecaster",
  "priority": "P0",
  "displayName": "Chronos 2",
  "paperOrFamily": "amazon - Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)",
  "summary": "Chronos 2 (amazon/chronos-2) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via Chronos2Model (12 layers, D=768; 11,819,031 HF downloads).",
  "mechanisms": [
    "Chronos2Model backbone (t5)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "vocab": 2
  },
  "diagram2d": {
    "inputLabel": "Temporal variate history [B, C, L]",
    "outputLabel": "Point/quantile forecast horizons or anomaly scores",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Chronos2Model"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - Chronos2Model"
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
    "focusLabel": "Chronos 2 Tensor Flow",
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
    "tourTitle": "Chronos 2 Live Walkthrough",
    "focusSummary": "Traces Chronos 2 across Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) (12 layers, D=768).",
    "stageNarrations": {
      "ts_input": {
        "headline": "Chronos 2: Historical Time Series Context",
        "summary": "Univariate or multivariate context history normalized per series and sliced into non-overlapping temporal patches. Configured on Chronos 2 (D=768).",
        "formula": "x_{1:L} -> normalize + patchify(P_in)",
        "intuition": "Transforms activations along SERIES INPUT inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)."
      },
      "ts_encoder": {
        "headline": "Chronos 2: Time + Variate Attention Stack",
        "summary": "Bidirectional attention alternating across temporal patch positions and variate group channels with RoPE. Configured on Chronos 2 (D=768).",
        "formula": "H' = GroupAttn(TimeAttn(H)) + SwiGLU(H)",
        "intuition": "Transforms activations along TS ENCODER inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)."
      },
      "ts_head": {
        "headline": "Chronos 2: Quantile Patch Output Head",
        "summary": "Projects encoded patch states directly into multi-horizon quantile forecast trajectories. Configured on Chronos 2 (D=768).",
        "formula": "y_hat_{L+1:L+H}^{(q)} = W_out(H_last)",
        "intuition": "Transforms activations along QUANTILE HEAD inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)."
      }
    }
  }
})
