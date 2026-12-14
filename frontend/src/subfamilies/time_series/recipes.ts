/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'time_series' (15 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/time_series.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const TIME_SERIES_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "time_series.encoder_forecaster",
    "familyId": "time_series",
    "displayName": "Time-Series Patch Encoder Forecaster (Chronos-2 / Moirai)",
    "tensorMatch": {
      "requiredPatterns": [
        "input_patch_embedding",
        "encoder\\\\\\.block"
      ],
      "optionalPatterns": [
        "SelfAttention",
        "GroupSelfAttention",
        "output_patch_embedding"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P1",
      "moirai",
      "Chronos2Model",
      "MoiraiForecast"
    ]
  },
  {
    "id": "time_series.seq2seq_forecaster",
    "familyId": "time_series",
    "displayName": "Foundation Patched Seq2Seq / Decoder Forecaster (TimesFM / Lag-Llama / TTM)",
    "tensorMatch": {
      "requiredPatterns": [
        "input_ff_layer",
        "horizon_ff_layer"
      ],
      "optionalPatterns": [
        "stacked_transformer",
        "tokenizer",
        "input_patch_embedding",
        "revin"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "timesfm",
      "timesfm2_5",
      "lag_llama",
      "ttm",
      "TimesFMModel",
      "TimesFM25Model"
    ]
  },
  {
    "id": "time_series.patch_transformer_forecaster",
    "familyId": "time_series",
    "displayName": "Channel-Independent Patch Transformer (PatchTST)",
    "tensorMatch": {
      "requiredPatterns": [
        "patch_embedding",
        "encoder\\\\\\.layers"
      ],
      "optionalPatterns": [
        "head\\\\\\.projection",
        "revin",
        "embed_conv",
        "encoder\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "patchtst",
      "PatchTSTForPrediction",
      "PatchTSTForClassification"
    ]
  },
  {
    "id": "time_series.vanilla_probabilistic",
    "familyId": "time_series",
    "displayName": "Lagged Probabilistic Time-Series Transformer (HF TimeSeriesTransformer)",
    "tensorMatch": {
      "requiredPatterns": [
        "value_embedding",
        "parameter_projection"
      ],
      "optionalPatterns": [
        "distribution_output",
        "embedder",
        "encoder\\.layers",
        "decoder\\.layers"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "time_series_transformer",
      "TimeSeriesTransformerForPrediction",
      "TimeSeriesTransformerModel"
    ]
  },
  {
    "id": "time_series.informer_probsparse",
    "familyId": "time_series",
    "displayName": "ProbSparse Top-u Distilling Transformer (Informer)",
    "tensorMatch": {
      "requiredPatterns": [
        "distil_layer",
        "prob_sparse"
      ],
      "optionalPatterns": [
        "conv_layers",
        "enc_embedding",
        "encoder\\.attns",
        "prob_attention"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "informer",
      "InformerForPrediction",
      "InformerModel"
    ]
  },
  {
    "id": "time_series.autoformer_decomp",
    "familyId": "time_series",
    "displayName": "Series Decomposition & FFT Auto-Correlation (Autoformer)",
    "tensorMatch": {
      "requiredPatterns": [
        "decomp",
        "autocorrelation"
      ],
      "optionalPatterns": [
        "moving_avg",
        "auto_correlation",
        "decoder\\.layers",
        "projection"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.layernorm",
        "attention": "seasonal_trend_decomp",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "autoformer",
      "AutoformerForPrediction",
      "AutoformerModel"
    ]
  },
  {
    "id": "time_series.mlp_mixer_forecaster",
    "familyId": "time_series",
    "displayName": "All-MLP & Linear Decomposition Forecaster (PatchTSMixer / N-BEATS / DLinear)",
    "tensorMatch": {
      "requiredPatterns": [
        "patch_mixer",
        "feature_mixer"
      ],
      "optionalPatterns": [
        "backcast",
        "forecast",
        "encoder\\.patch_embedding",
        "revin"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "patchtsmixer",
      "nbeats",
      "nhits",
      "dlinear",
      "PatchTSMixerForPrediction",
      "PatchTSMixerModel"
    ]
  },
  {
    "id": "time_series.inverted_transformer",
    "familyId": "time_series",
    "displayName": "Variate-Token Inverted Transformer (iTransformer)",
    "tensorMatch": {
      "requiredPatterns": [
        "enc_embedding",
        "variate_tokens"
      ],
      "optionalPatterns": [
        "projector",
        "encoder\\.attn_layers",
        "conv1",
        "conv2"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "itransformer",
      "ITransformerForPrediction",
      "ITransformerModel"
    ]
  },
  {
    "id": "time_series.temporal_cnn",
    "familyId": "time_series",
    "displayName": "Dilated Causal Temporal ConvNet (TCN / WaveNet Forecaster / TimesNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "tcn\\\\\\.network",
        "dilated_conv"
      ],
      "optionalPatterns": [
        "timesblock",
        "conv_in",
        "enc_embedding",
        "network"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "tcn_forecaster",
      "wavenet_forecaster",
      "timesnet",
      "TCNForForecasting",
      "TimesNetModel"
    ]
  },
  {
    "id": "time_series.recurrent_forecaster",
    "familyId": "time_series",
    "displayName": "Autoregressive Probabilistic RNN (DeepAR / LSTM Forecaster)",
    "tensorMatch": {
      "requiredPatterns": [
        "rnn\\\\\\.weight_ih",
        "rnn\\\\\\.weight_hh"
      ],
      "optionalPatterns": [
        "distr_args",
        "embedding",
        "scaler",
        "rnn"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "deepar",
      "lstm_forecaster",
      "DeepARModel",
      "LSTMForForecasting"
    ]
  },
  {
    "id": "time_series.state_space_forecaster",
    "familyId": "time_series",
    "displayName": "Structured & Selective SSM Forecaster (S4 / SpaceTime / Time-Mamba)",
    "tensorMatch": {
      "requiredPatterns": [
        "ssm\\\\\\.A",
        "hippo"
      ],
      "optionalPatterns": [
        "dt_proj",
        "embedding",
        "revin",
        "ssm"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "s4_forecaster",
      "dss_forecaster",
      "time_mamba",
      "TimeMambaModel",
      "S4ForecasterModel"
    ]
  },
  {
    "id": "time_series.imputation_reconstruction",
    "familyId": "time_series",
    "displayName": "Masked Self-Attention & Diffusion Imputer (SAITS / CSDI)",
    "tensorMatch": {
      "requiredPatterns": [
        "dmsa",
        "mask_indicator"
      ],
      "optionalPatterns": [
        "residual_layers",
        "input_projection",
        "mask_embed",
        "diffusion_embedding"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "saits",
      "csdi",
      "SAITSModel",
      "CSDIForImputation"
    ]
  },
  {
    "id": "time_series.anomaly_detection",
    "familyId": "time_series",
    "displayName": "Association-Discrepancy & Reconstruction Anomaly Net (AnomalyTransformer / TranAD)",
    "tensorMatch": {
      "requiredPatterns": [
        "prior_association",
        "series_association"
      ],
      "optionalPatterns": [
        "sigma",
        "embedding",
        "encoder\\.attn_layers",
        "sigma_projection"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "anomaly_transformer",
      "tranad",
      "usad",
      "AnomalyTransformerModel",
      "TranADModel"
    ]
  },
  {
    "id": "time_series.event_point_process",
    "familyId": "time_series",
    "displayName": "Irregular-Time Neural Hawkes Point Process (THP / Neural Hawkes)",
    "tensorMatch": {
      "requiredPatterns": [
        "intensity",
        "event_emb"
      ],
      "optionalPatterns": [
        "decay",
        "temporal_enc",
        "encoder\\.layer_stack",
        "intensity_net"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "neural_hawkes",
      "transformer_hawkes",
      "TransformerHawkesModel",
      "NeuralHawkesModel"
    ]
  },
  {
    "id": "time_series.spatiotemporal_graph",
    "familyId": "time_series",
    "displayName": "Spatio-Temporal Graph Forecaster (STGCN / GraphWaveNet / DCRNN)",
    "tensorMatch": {
      "requiredPatterns": [
        "gconv",
        "adaptive_adj"
      ],
      "optionalPatterns": [
        "tconv",
        "dconv",
        "start_conv",
        "nodevec1"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "time_series_patcher",
        "norm": "norm.rmsnorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P4",
      "dcrnn",
      "stgcn",
      "graph_wavenet",
      "gman",
      "STGCNModel",
      "GraphWaveNetModel"
    ]
  }
]
