/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'biosignal' (6 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/biosignal.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const BIOSIGNAL_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "biosignal.ecg_encoder",
    "familyId": "biosignal",
    "displayName": "12-Lead Cardiac ECG Masked/ResNet Encoder (ECG-FM)",
    "tensorMatch": {
      "requiredPatterns": [
        "lead_conv",
        "wav2vec_ecg"
      ],
      "optionalPatterns": [
        "classifier",
        "patch_embed",
        "conv_stem",
        "resnet"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "biosignal_temporal_conv",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "ecg_fm",
      "ecg_resnet",
      "ECGFMModel",
      "ECGResNet1D"
    ]
  },
  {
    "id": "biosignal.eeg_encoder",
    "familyId": "biosignal",
    "displayName": "Spatial-Electrode Brain BCI Transformer (EEGNet / EEG-Conformer / BENDR)",
    "tensorMatch": {
      "requiredPatterns": [
        "spatial_conv",
        "temporal_conv"
      ],
      "optionalPatterns": [
        "electrode_pos",
        "patch_embed",
        "pos_embed",
        "blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "biosignal_temporal_conv",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "eegnet",
      "eeg_conformer",
      "bendr",
      "labram",
      "EEGNetModel",
      "EEGConformerModel"
    ]
  },
  {
    "id": "biosignal.emg_encoder",
    "familyId": "biosignal",
    "displayName": "Surface Myoelectric Gesture & Torque Conv/TCN (EMGNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "emg_conv",
        "tcn"
      ],
      "optionalPatterns": [
        "envelope_stem",
        "stem",
        "conv_in",
        "blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "biosignal_temporal_conv",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "emgnet",
      "EMGNetModel"
    ]
  },
  {
    "id": "biosignal.multichannel_temporal_fusion",
    "familyId": "biosignal",
    "displayName": "Wearable Multi-Sensor Health Foundation (PPG / EDA / Temp / Resp)",
    "tensorMatch": {
      "requiredPatterns": [
        "channel_enc",
        "cross_signal_attn"
      ],
      "optionalPatterns": [
        "daily_summary",
        "modality_encoders",
        "sensor_graph",
        "fusion_transformer"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "biosignal_temporal_conv",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "ppg_foundation",
      "wearable_fusion",
      "WearableHealthFoundationModel",
      "PPGFoundationEncoder"
    ]
  },
  {
    "id": "biosignal.sleep_stage_sequence",
    "familyId": "biosignal",
    "displayName": "Dual-Scale Epoch CNN + Overnight PSG Sequence Net (DeepSleepNet / U-Sleep)",
    "tensorMatch": {
      "requiredPatterns": [
        "small_cnn",
        "large_cnn"
      ],
      "optionalPatterns": [
        "epoch_bilstm",
        "time_cnn",
        "freq_cnn",
        "sequence_encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "biosignal_temporal_conv",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "deepsleepnet",
      "usleep",
      "DeepSleepNetModel",
      "USleepModel"
    ]
  },
  {
    "id": "biosignal.activity_recognition",
    "familyId": "biosignal",
    "displayName": "6-Axis IMU Accelerometer + Gyroscope HAR Net (Wearable HAR)",
    "tensorMatch": {
      "requiredPatterns": [
        "imu_conv",
        "gyro_proj"
      ],
      "optionalPatterns": [
        "accel_proj",
        "conv1",
        "conv_blocks",
        "transformer"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "biosignal_temporal_conv",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "wearable_har",
      "imu_har",
      "IMUHARMotionModel",
      "WearableHARNet"
    ]
  }
]
