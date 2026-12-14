import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "AutonLab/MOMENT-1-large"
    ],
    "displayName": "MOMENT 1 Large",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "MOMENT 1 Large (AutonLab/MOMENT-1-large) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (4 architectural stages, multi-stage latent tensor pipeline; 48,139 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "autonlab_moment_1_large_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Foundation Patched Seq2Seq /",
        "tooltip": "MOMENT 1 Large (AutonLab/MOMENT-1-large) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (4 architectural stages, multi-stage latent tensor pipeline; 48,139 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MOMENT 1 Large Live Walkthrough",
          "narration": "Traces MOMENT 1 Large across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "autonlab_moment_1_large_.spotlight",
          "title": "MOMENT 1 Large: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on MOMENT 1 Large (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "MOMENT 1 Large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Datadog/Toto-Open-Base-1.0"
    ],
    "displayName": "Toto-Open-Base-1.0",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "Toto-Open-Base-1.0 (Datadog/Toto-Open-Base-1.0) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (12 layers, multi-stage latent tensor pipeline; 38,545 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "datadog_toto_open_base_1_0_arch",
      "layers": 12,
      "heads": 12
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "Toto-Open-Base-1.0 (Datadog/Toto-Open-Base-1.0) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (12 layers, multi-stage latent tensor pipeline; 38,545 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Toto-Open-Base-1.0 Live Walkthrough",
          "narration": "Traces Toto-Open-Base-1.0 across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (12 layers, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "datadog_toto_open_base_1.spotlight",
          "title": "Toto-Open-Base-1.0: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on Toto-Open-Base-1.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "Toto-Open-Base-1.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Salesforce/moirai-1.0-R-base"
    ],
    "displayName": "Moirai 1.0 R Base",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "Moirai 1.0 R Base (Salesforce/moirai-1.0-R-base) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (12 layers, D=768; 7,564 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "salesforce_moirai_1_0_r_base_arch",
      "hidden": 768,
      "layers": 12,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers",
        "tooltip": "Moirai 1.0 R Base (Salesforce/moirai-1.0-R-base) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (12 layers, D=768; 7,564 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Moirai 1.0 R Base Live Walkthrough",
          "narration": "Traces Moirai 1.0 R Base across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "salesforce_moirai_1_0_r_.spotlight",
          "title": "Moirai 1.0 R Base: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on Moirai 1.0 R Base (D=768).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "Moirai 1.0 R Base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Salesforce/moirai-1.0-R-large"
    ],
    "displayName": "moirai-1.0-R-large",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "moirai-1.0-R-large (Salesforce/moirai-1.0-R-large) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (24 layers, D=1024; 2,105 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "salesforce_moirai_1_0_r_large_arch",
      "hidden": 1024,
      "layers": 24,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers",
        "tooltip": "moirai-1.0-R-large (Salesforce/moirai-1.0-R-large) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (24 layers, D=1024; 2,105 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "moirai-1.0-R-large Live Walkthrough",
          "narration": "Traces moirai-1.0-R-large across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "salesforce_moirai_1_0_r_.spotlight",
          "title": "moirai-1.0-R-large: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on moirai-1.0-R-large (D=1024).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "moirai-1.0-R-large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Salesforce/moirai-1.1-R-large"
    ],
    "displayName": "Salesforce Moirai 1.1 Large",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "Salesforce Moirai 1.1 Large (Salesforce/moirai-1.1-R-large) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (24 layers, D=1024; 5,800 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "salesforce_moirai_1_1_r_large_arch",
      "hidden": 1024,
      "layers": 24,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers",
        "tooltip": "Salesforce Moirai 1.1 Large (Salesforce/moirai-1.1-R-large) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (24 layers, D=1024; 5,800 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Salesforce Moirai 1.1 Large Live Walkthrough",
          "narration": "Traces Salesforce Moirai 1.1 Large across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "salesforce_moirai_1_1_r_.spotlight",
          "title": "Salesforce Moirai 1.1 Large: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on Salesforce Moirai 1.1 Large (D=1024).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "Salesforce Moirai 1.1 La",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Salesforce/moirai-1.1-R-small"
    ],
    "displayName": "Moirai 1.1 R Small",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "Moirai 1.1 R Small (Salesforce/moirai-1.1-R-small) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (6 layers, D=384; 47,306 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "salesforce_moirai_1_1_r_small_arch",
      "hidden": 384,
      "layers": 6,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers",
        "tooltip": "Moirai 1.1 R Small (Salesforce/moirai-1.1-R-small) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (6 layers, D=384; 47,306 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Moirai 1.1 R Small Live Walkthrough",
          "narration": "Traces Moirai 1.1 R Small across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (6 layers, D=384)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "salesforce_moirai_1_1_r_.spotlight",
          "title": "Moirai 1.1 R Small: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on Moirai 1.1 R Small (D=384).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "Moirai 1.1 R Small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "amazon/chronos-2"
    ],
    "displayName": "Chronos 2",
    "extendsSubFamily": "time_series.encoder_forecaster",
    "curatedSummary": "Chronos 2 (amazon/chronos-2) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via Chronos2Model (12 layers, D=768; 11,819,031 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "amazon_chronos_2_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 2
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "Chronos 2 (amazon/chronos-2) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via Chronos2Model (12 layers, D=768; 11,819,031 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Chronos 2 Live Walkthrough",
          "narration": "Traces Chronos 2 across Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "amazon_chronos_2_arch.spotlight",
          "title": "Chronos 2: Historical Time Series Context",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_{1:L} -> normalize + patchify(P_in)",
          "narration": "Univariate or multivariate context history normalized per series and sliced into non-overlapping temporal patches. Configured on Chronos 2 (D=768).",
          "insightCallout": "Transforms activations along SERIES INPUT inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai).",
          "contrastTag": "Chronos 2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "amazon/chronos-bolt-base"
    ],
    "displayName": "Amazon Chronos-Bolt Base",
    "extendsSubFamily": "time_series.encoder_forecaster",
    "curatedSummary": "Amazon Chronos-Bolt Base (amazon/chronos-bolt-base) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via ChronosBoltModelForForecasting (12 layers, D=768; 510,936 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "amazon_chronos_bolt_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 2,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "Amazon Chronos-Bolt Base (amazon/chronos-bolt-base) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via ChronosBoltModelForForecasting (12 layers, D=768; 510,936 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Amazon Chronos-Bolt Base Live Walkthrough",
          "narration": "Traces Amazon Chronos-Bolt Base across Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "amazon_chronos_bolt_base.spotlight",
          "title": "Amazon Chronos-Bolt Base: Historical Time Series Context",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_{1:L} -> normalize + patchify(P_in)",
          "narration": "Univariate or multivariate context history normalized per series and sliced into non-overlapping temporal patches. Configured on Amazon Chronos-Bolt Base (D=768).",
          "insightCallout": "Transforms activations along SERIES INPUT inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai).",
          "contrastTag": "Amazon Chronos-Bolt Base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "amazon/chronos-bolt-small"
    ],
    "displayName": "Chronos-Bolt Small",
    "extendsSubFamily": "time_series.encoder_forecaster",
    "curatedSummary": "Chronos-Bolt Small (amazon/chronos-bolt-small) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via ChronosBoltModelForForecasting (6 layers, D=512; 1,084,000 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "amazon_chronos_bolt_small_arch",
      "hidden": 512,
      "layers": 6,
      "heads": 8,
      "vocab": 2,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 8 heads",
        "tooltip": "Chronos-Bolt Small (amazon/chronos-bolt-small) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via ChronosBoltModelForForecasting (6 layers, D=512; 1,084,000 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Chronos-Bolt Small Live Walkthrough",
          "narration": "Traces Chronos-Bolt Small across Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) (6 layers, D=512)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "amazon_chronos_bolt_smal.spotlight",
          "title": "Chronos-Bolt Small: Historical Time Series Context",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_{1:L} -> normalize + patchify(P_in)",
          "narration": "Univariate or multivariate context history normalized per series and sliced into non-overlapping temporal patches. Configured on Chronos-Bolt Small (D=512).",
          "insightCallout": "Transforms activations along SERIES INPUT inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai).",
          "contrastTag": "Chronos-Bolt Small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "autogluon/chronos-2"
    ],
    "displayName": "AutoGluon Chronos 2",
    "extendsSubFamily": "time_series.encoder_forecaster",
    "curatedSummary": "AutoGluon Chronos 2 (autogluon/chronos-2) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via Chronos2Model (12 layers, D=768; 120,526,609 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "autogluon_chronos_2_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 2
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "AutoGluon Chronos 2 (autogluon/chronos-2) implements Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) via Chronos2Model (12 layers, D=768; 120,526,609 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "AutoGluon Chronos 2 Live Walkthrough",
          "narration": "Traces AutoGluon Chronos 2 across Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "autogluon_chronos_2_arch.spotlight",
          "title": "AutoGluon Chronos 2: Historical Time Series Context",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_{1:L} -> normalize + patchify(P_in)",
          "narration": "Univariate or multivariate context history normalized per series and sliced into non-overlapping temporal patches. Configured on AutoGluon Chronos 2 (D=768).",
          "insightCallout": "Transforms activations along SERIES INPUT inside Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai).",
          "contrastTag": "AutoGluon Chronos 2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/timesfm-1.0-200m"
    ],
    "displayName": "timesfm-1.0-200m",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "timesfm-1.0-200m (google/timesfm-1.0-200m) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (4 architectural stages, multi-stage latent tensor pipeline; 323 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "google_timesfm_1_0_200m_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Foundation Patched Seq2Seq /",
        "tooltip": "timesfm-1.0-200m (google/timesfm-1.0-200m) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (4 architectural stages, multi-stage latent tensor pipeline; 323 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "timesfm-1.0-200m Live Walkthrough",
          "narration": "Traces timesfm-1.0-200m across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_timesfm_1_0_200m_.spotlight",
          "title": "timesfm-1.0-200m: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on timesfm-1.0-200m (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "timesfm-1.0-200m",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/timesfm-2.0-500m-pytorch"
    ],
    "displayName": "Google TimesFM 2.0 500M",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "Google TimesFM 2.0 500M (google/timesfm-2.0-500m-pytorch) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via TimesFmModelForPrediction (50 layers, D=1280; 19,337 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_timesfm_2_0_500m_pytorch_arch",
      "hidden": 1280,
      "layers": 50,
      "heads": 16,
      "intermediate": 1280
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "50 layers / 16 heads",
        "tooltip": "Google TimesFM 2.0 500M (google/timesfm-2.0-500m-pytorch) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via TimesFmModelForPrediction (50 layers, D=1280; 19,337 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Google TimesFM 2.0 500M Live Walkthrough",
          "narration": "Traces Google TimesFM 2.0 500M across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (50 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_timesfm_2_0_500m_.spotlight",
          "title": "Google TimesFM 2.0 500M: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on Google TimesFM 2.0 500M (D=1280).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "Google TimesFM 2.0 500M",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/timesfm-2.5-200m-pytorch"
    ],
    "displayName": "Google TimesFM 2.0 / 2.5 / 3.0",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "Google TimesFM 2.0 / 2.5 / 3.0 (google/timesfm-2.5-200m-pytorch) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via TimesFmModelForPrediction (20 layers, D=1280; 2,062,950 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_timesfm_2_5_200m_pytorch_arch",
      "hidden": 1280,
      "layers": 20,
      "heads": 16,
      "intermediate": 1280
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "20 layers / 16 heads",
        "tooltip": "Google TimesFM 2.0 / 2.5 / 3.0 (google/timesfm-2.5-200m-pytorch) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via TimesFmModelForPrediction (20 layers, D=1280; 2,062,950 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Google TimesFM 2.0 / 2.5 / 3.0 Live Walkthrough",
          "narration": "Traces Google TimesFM 2.0 / 2.5 / 3.0 across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (20 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_timesfm_2_5_200m_.spotlight",
          "title": "Google TimesFM 2.0 / 2.5 / 3.0: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on Google TimesFM 2.0 / 2.5 / 3.0 (D=1280).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "Google TimesFM 2.0 / 2.5",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ibm-granite/granite-timeseries-patchtst"
    ],
    "displayName": "PatchTST",
    "extendsSubFamily": "time_series.patch_transformer_forecaster",
    "curatedSummary": "PatchTST (ibm-granite/granite-timeseries-patchtst) implements Channel-Independent Patch Transformer (PatchTST) via PatchTSTForPrediction (3 layers, D=128; 3,221 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ibm_granite_granite_timeseries_patchtst_arch",
      "hidden": 128,
      "layers": 3,
      "heads": 16,
      "intermediate": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3 layers / 16 heads",
        "tooltip": "PatchTST (ibm-granite/granite-timeseries-patchtst) implements Channel-Independent Patch Transformer (PatchTST) via PatchTSTForPrediction (3 layers, D=128; 3,221 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "PatchTST Live Walkthrough",
          "narration": "Traces PatchTST across Channel-Independent Patch Transformer (PatchTST) (3 layers, D=128)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_granite_granite_time.spotlight",
          "title": "PatchTST: Channel-Independent RevIN & Overlapping Patch Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0^{(c)} = PatchProj(RevIN(x^{(c)})) + LearnPos_p",
          "narration": "Splits M multivariate channels cleanly into M independent univariate patch sequences sharing transformer weights. Configured on PatchTST (D=128).",
          "insightCallout": "Transforms activations along CHANNEL-IND PATCH inside Channel-Independent Patch Transformer (PatchTST).",
          "contrastTag": "PatchTST",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ibm-granite/granite-timeseries-ttm-r2"
    ],
    "displayName": "Granite Time Series TTM R2",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "Granite Time Series TTM R2 (ibm-granite/granite-timeseries-ttm-r2) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via TinyTimeMixerForPrediction (2 layers, D=192; 86,182 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ibm_granite_granite_timeseries_ttm_r2_arch",
      "hidden": 192,
      "layers": 2
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "2 layers",
        "tooltip": "Granite Time Series TTM R2 (ibm-granite/granite-timeseries-ttm-r2) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via TinyTimeMixerForPrediction (2 layers, D=192; 86,182 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Granite Time Series TTM R2 Live Walkthrough",
          "narration": "Traces Granite Time Series TTM R2 across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (2 layers, D=192)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_granite_granite_time.spotlight",
          "title": "Granite Time Series TTM R2: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on Granite Time Series TTM R2 (D=192).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "Granite Time Series TTM ",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "time-series-foundation-models/Lag-Llama"
    ],
    "displayName": "Lag-Llama",
    "extendsSubFamily": "time_series.seq2seq_forecaster",
    "curatedSummary": "Lag-Llama (time-series-foundation-models/Lag-Llama) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "time_series_foundation_models_lag_llama_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Foundation Patched Seq2Seq /",
        "tooltip": "Lag-Llama (time-series-foundation-models/Lag-Llama) implements Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) via Foundation Patched Seq2Seq / (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Lag-Llama Live Walkthrough",
          "narration": "Traces Lag-Llama across Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "time_series_foundation_m.spotlight",
          "title": "Lag-Llama: Instance RevIN Normalization & Causal Patch Embedding",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "P_t = PatchProj(RevIN(x_{1:T})) + TimeFreqCovariates",
          "narration": "Stabilizes non-stationary time series scale via Reversible Instance Normalization and groups continuous lags into contiguous patches. Configured on Lag-Llama (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along REVIN + PATCH inside Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM).",
          "contrastTag": "Lag-Llama",
          "importance": 3
        }
      }
    ]
  }
])
