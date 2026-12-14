/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'robotics_control' (13 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/robotics_control.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const ROBOTICS_CONTROL_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "robotics_control.vla_robotics",
    "familyId": "robotics_control",
    "displayName": "Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)",
    "tensorMatch": {
      "requiredPatterns": [
        "vision_backbone",
        "projector"
      ],
      "optionalPatterns": [
        "language_model",
        "action_bins",
        "embed_tokens",
        "proprio_proj"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P5",
      "openvla",
      "rt2",
      "octo",
      "smolvla",
      "OpenVLAForActionPrediction",
      "OctoModel"
    ]
  },
  {
    "id": "robotics_control.vla_flow_expert",
    "familyId": "robotics_control",
    "displayName": "VLM + Continuous Flow-Matching Action Expert (Pi0 / Pi0.5)",
    "tensorMatch": {
      "requiredPatterns": [
        "paligemma_with_expert",
        "gemma_expert"
      ],
      "optionalPatterns": [
        "action_in_proj",
        "action_out_proj",
        "paligemma_with_expert\\.paligemma",
        "state_proj"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P5",
      "pi0",
      "pi05",
      "Pi0Policy",
      "Pi05Policy"
    ]
  },
  {
    "id": "robotics_control.action_chunking_transformer",
    "familyId": "robotics_control",
    "displayName": "Action Chunking CVAE Transformer (ACT / Mobile ALOHA)",
    "tensorMatch": {
      "requiredPatterns": [
        "vae_encoder",
        "encoder\\\\\\.layers"
      ],
      "optionalPatterns": [
        "decoder\\\\\\.layers",
        "action_head",
        "encoder",
        "latent_out_proj"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P5",
      "act",
      "aloha_act",
      "ACTPolicy",
      "ACTModel"
    ]
  },
  {
    "id": "robotics_control.diffusion_action_policy",
    "familyId": "robotics_control",
    "displayName": "Conditional 1D U-Net / DiT Diffusion Policy (Diffusion Policy)",
    "tensorMatch": {
      "requiredPatterns": [
        "rgb_encoder",
        "unet\\\\\\.down_modules"
      ],
      "optionalPatterns": [
        "film",
        "final_conv",
        "obs_encoder",
        "diffusion_step_encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P5",
      "diffusion_policy",
      "DiffusionPolicy",
      "DiffusionUnetHybridPolicy"
    ]
  },
  {
    "id": "robotics_control.offline_rl_policy",
    "familyId": "robotics_control",
    "displayName": "Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL)",
    "tensorMatch": {
      "requiredPatterns": [
        "embed_return",
        "embed_state"
      ],
      "optionalPatterns": [
        "embed_action",
        "predict_action",
        "embed_timestep",
        "transformer\\.h"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P5",
      "decision_transformer",
      "cql",
      "iql",
      "DecisionTransformerModel",
      "DecisionTransformerGPT2Model"
    ]
  },
  {
    "id": "robotics_control.hierarchical_policy",
    "familyId": "robotics_control",
    "displayName": "Dual-Rate Hierarchical Planner + Low-Level Controller (SayCan / System1-2 VLA)",
    "tensorMatch": {
      "requiredPatterns": [
        "high_level_vlm",
        "low_level_policy"
      ],
      "optionalPatterns": [
        "affordance_value",
        "vision_encoder",
        "lang_encoder",
        "system2_vlm"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P6",
      "saycan",
      "hierarchical_vla",
      "HierarchicalVLAPolicy",
      "SayCanPlannerController"
    ]
  },
  {
    "id": "robotics_control.model_predictive_policy",
    "familyId": "robotics_control",
    "displayName": "Learned Dynamics Rollout & CEM/MPPI MPC Planner (PETS / Learned MPC)",
    "tensorMatch": {
      "requiredPatterns": [
        "dynamics_ensemble",
        "cost_fn"
      ],
      "optionalPatterns": [
        "mppi_sampler",
        "encoder",
        "dynamics",
        "reward"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P6",
      "pets_mpc",
      "learned_mpc",
      "PETSMPCModel",
      "LearnedMPCPolicy"
    ]
  },
  {
    "id": "robotics_control.behavior_cloning_policy",
    "familyId": "robotics_control",
    "displayName": "Visuomotor Supervised Imitation Policy (Behavior Cloning / GMM-BC)",
    "tensorMatch": {
      "requiredPatterns": [
        "obs_encoder",
        "policy_mlp"
      ],
      "optionalPatterns": [
        "gmm_head",
        "backbone",
        "normalizer",
        "mlp"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P6",
      "bc_policy",
      "visuomotor_bc",
      "BehaviorCloningPolicy",
      "GMMBCPolicy"
    ]
  },
  {
    "id": "robotics_control.autoregressive_action_tokens",
    "familyId": "robotics_control",
    "displayName": "TokenLearner EfficientNet + Causal Robotics Transformer (RT-1)",
    "tensorMatch": {
      "requiredPatterns": [
        "token_learner",
        "film_efficientnet"
      ],
      "optionalPatterns": [
        "action_tokenizer",
        "image_tokenizer",
        "film",
        "transformer"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P6",
      "rt1_robotics",
      "RT1RoboticsTransformer"
    ]
  },
  {
    "id": "robotics_control.tactile_manipulation",
    "familyId": "robotics_control",
    "displayName": "Visuotactile GelSight + Force/Proprioception Policy (Tactile VLA)",
    "tensorMatch": {
      "requiredPatterns": [
        "tactile_encoder",
        "force_torque"
      ],
      "optionalPatterns": [
        "visuotactile_fusion",
        "vision_encoder",
        "gelsight_net",
        "fusion_transformer"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P6",
      "tactile_vla",
      "gelsight_policy",
      "TactileVLAPolicy",
      "GelSightManipulationNet"
    ]
  },
  {
    "id": "robotics_control.robot_navigation",
    "familyId": "robotics_control",
    "displayName": "Goal-Conditioned Topological & Diffusion Waypoint Nav (ViNT / NoMaD / OmniVLA)",
    "tensorMatch": {
      "requiredPatterns": [
        "obs_encoder",
        "goal_encoder"
      ],
      "optionalPatterns": [
        "dist_pred_net",
        "traj_diff",
        "sa_encoder",
        "goal_attn"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P6",
      "omnivla",
      "vint_nav",
      "nomad_nav",
      "ViNTNavigationModel",
      "NoMaDDiffusionPolicy"
    ]
  },
  {
    "id": "robotics_control.visual_servoing",
    "familyId": "robotics_control",
    "displayName": "Differentiable Image-Feature Jacobian Controller (IBVS-Net / Deep Visual Servo)",
    "tensorMatch": {
      "requiredPatterns": [
        "siamese_feat",
        "interaction_matrix"
      ],
      "optionalPatterns": [
        "twist_head",
        "siamese_enc",
        "corr_block",
        "flow_head"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P6",
      "visual_servo",
      "ibvs_net",
      "DeepVisualServoModel"
    ]
  },
  {
    "id": "robotics_control.multi_agent_policy",
    "familyId": "robotics_control",
    "displayName": "CTDE Graph-Attention / Monotonic Mixing Multi-Agent RL (QMIX / MAPPO)",
    "tensorMatch": {
      "requiredPatterns": [
        "agent_rnn",
        "qmix_hypernet"
      ],
      "optionalPatterns": [
        "central_critic",
        "agent_net",
        "critic",
        "comm_attn"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "tower": "mm.vit_encoder",
        "norm": "norm.rmsnorm",
        "attention": "attn.gqa",
        "ffn": "robotics_action_chunk_head"
      }
    },
    "tags": [
      "P6",
      "qmix",
      "mappo",
      "QMIXMultiAgentModel",
      "MAPPOPolicyModel"
    ]
  }
]
