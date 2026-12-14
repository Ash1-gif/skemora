/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'world_models' (7 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/world_models.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const WORLD_MODELS_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "world_models.joint_embedding_predictive",
    "familyId": "world_models",
    "displayName": "Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)",
    "tensorMatch": {
      "requiredPatterns": [
        "predictor\\\\\\.",
        "encoder\\\\\\."
      ],
      "optionalPatterns": [
        "mask_tokens",
        "encoder",
        "target_encoder",
        "predictor"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "world_model_dynamics",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "ijepa",
      "vjepa",
      "vjepa2",
      "vla_jepa",
      "IJepaModel",
      "VJEPA2Model"
    ]
  },
  {
    "id": "world_models.latent_dynamics",
    "familyId": "world_models",
    "displayName": "Recurrent State-Space Imagination Model (DreamerV3 / PlaNet / TD-MPC2)",
    "tensorMatch": {
      "requiredPatterns": [
        "rssm",
        "deter"
      ],
      "optionalPatterns": [
        "stoch",
        "reward_head",
        "continue_head",
        "encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "world_model_dynamics",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "dreamerv3",
      "planet",
      "tdmpc2",
      "DreamerV3Model",
      "TDMPC2Model"
    ]
  },
  {
    "id": "world_models.pixel_autoregressive",
    "familyId": "world_models",
    "displayName": "Discrete Latent Action Interactive World Model (Genie 1–4)",
    "tensorMatch": {
      "requiredPatterns": [
        "video_tokenizer",
        "latent_action"
      ],
      "optionalPatterns": [
        "maskgit_dynamics",
        "tokenizer\\.encoder",
        "tokenizer\\.quantize",
        "latent_action_model"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "world_model_dynamics",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "genie",
      "genie2",
      "genie3",
      "genie4",
      "GenieWorldModel"
    ]
  },
  {
    "id": "world_models.video_diffusion_dynamics",
    "familyId": "world_models",
    "displayName": "Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen)",
    "tensorMatch": {
      "requiredPatterns": [
        "denoiser\\\\\\.unet",
        "action_emb"
      ],
      "optionalPatterns": [
        "edm_precond",
        "unet\\.conv_in",
        "sigma_embed",
        "action_embed"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "world_model_dynamics",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "diamond",
      "gamengen",
      "DIAMONDWorldModel",
      "GameNGenUNetModel"
    ]
  },
  {
    "id": "world_models.environment_token_model",
    "familyId": "world_models",
    "displayName": "Interleaved Observation-Action World Token Model (IRIS / TWM)",
    "tensorMatch": {
      "requiredPatterns": [
        "tokenizer\\\\\\.vq",
        "world_model"
      ],
      "optionalPatterns": [
        "reward_head",
        "tokenizer\\.encoder",
        "tokenizer\\.quantizer",
        "world_model\\.embedder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "world_model_dynamics",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "iris_world",
      "twm_world",
      "IRISWorldModel",
      "TransformerWorldModel"
    ]
  },
  {
    "id": "world_models.reward_value_dynamics",
    "familyId": "world_models",
    "displayName": "Value-Equivalent Latent Dynamics & MCTS Planner (MuZero / EfficientZero)",
    "tensorMatch": {
      "requiredPatterns": [
        "representation",
        "dynamics"
      ],
      "optionalPatterns": [
        "prediction",
        "mcts",
        "representation_network",
        "dynamics_network"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "world_model_dynamics",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "muzero",
      "efficientzero",
      "MuZeroWorldModel",
      "EfficientZeroModel"
    ]
  },
  {
    "id": "world_models.simulator_surrogate",
    "familyId": "world_models",
    "displayName": "Real-Time Neural Game/Physics Frame Emulator (GameNGen / Neural Engine)",
    "tensorMatch": {
      "requiredPatterns": [
        "noise_aug",
        "history_frames"
      ],
      "optionalPatterns": [
        "emulator_unet",
        "input_buffer",
        "vae\\.encoder",
        "dit"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "world_model_dynamics",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P6",
      "gamengen_sim",
      "neural_physics_sim",
      "GameNGenSimulatorModel",
      "NeuralEngineEmulator"
    ]
  }
]
