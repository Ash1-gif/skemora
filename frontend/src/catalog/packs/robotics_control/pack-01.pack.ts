import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "SteelmanLabs/Dexter-1-0.8B"
    ],
    "displayName": "Dexter 1 0.8B",
    "extendsSubFamily": "robotics_control.vla_robotics",
    "curatedSummary": "Dexter 1 0.8B (SteelmanLabs/Dexter-1-0.8B) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 944 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "steelmanlabs_dexter_1_0_8b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Tokenized",
        "tooltip": "Dexter 1 0.8B (SteelmanLabs/Dexter-1-0.8B) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 944 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Dexter 1 0.8B Live Walkthrough",
          "narration": "Traces Dexter 1 0.8B across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "steelmanlabs_dexter_1_0_.spotlight",
          "title": "Dexter 1 0.8B: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
          "narration": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on Dexter 1 0.8B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA).",
          "contrastTag": "Dexter 1 0.8B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "edbeeching/decision-transformer-gym-hopper-medium"
    ],
    "displayName": "Decision Transformer",
    "extendsSubFamily": "robotics_control.offline_rl_policy",
    "curatedSummary": "Decision Transformer (edbeeching/decision-transformer-gym-hopper-medium) implements Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL) via DecisionTransformerModel (3 layers, D=128; 1,122 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "edbeeching_decision_transformer_gym_hopper_medium_arch",
      "hidden": 128,
      "layers": 3,
      "heads": 1,
      "vocab": 1,
      "contextLength": 1024
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "3 layers / 1 heads",
        "tooltip": "Decision Transformer (edbeeching/decision-transformer-gym-hopper-medium) implements Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL) via DecisionTransformerModel (3 layers, D=128; 1,122 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Decision Transformer Live Walkthrough",
          "narration": "Traces Decision Transformer across Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL) (3 layers, D=128)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "edbeeching_decision_tran.spotlight",
          "title": "Decision Transformer: Return-to-Go (RTG), Observation State & Action Triplet Interleave",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "T_ctx = Interleave([Embed(R_t), Embed(s_t), Embed(a_t)]_{t=1..K}) + TimestepEmb(t)",
          "narration": "Converts offline reinforcement learning into sequence modeling by interleaving desired future cumulative reward R_t alongside states and past actions. Configured on Decision Transformer (D=128).",
          "insightCallout": "Transforms activations along (R_t, S_t, A_t) TRIPLET inside Return-Conditioned Trajectory Transformer & Offline RL (Decision Transformer / IQL).",
          "contrastTag": "Decision Transformer",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lerobot/act_aloha_sim_transfer_cube_human"
    ],
    "displayName": "ACT ALOHA Transfer Cube",
    "extendsSubFamily": "robotics_control.vla_robotics",
    "curatedSummary": "ACT ALOHA Transfer Cube (lerobot/act_aloha_sim_transfer_cube_human) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 7,322 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "lerobot_act_aloha_sim_transfer_cube_human_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Tokenized",
        "tooltip": "ACT ALOHA Transfer Cube (lerobot/act_aloha_sim_transfer_cube_human) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 7,322 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ACT ALOHA Transfer Cube Live Walkthrough",
          "narration": "Traces ACT ALOHA Transfer Cube across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lerobot_act_aloha_sim_tr.spotlight",
          "title": "ACT ALOHA Transfer Cube: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
          "narration": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on ACT ALOHA Transfer Cube (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA).",
          "contrastTag": "ACT ALOHA Transfer Cube",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lerobot/pi0"
    ],
    "displayName": "Physical Intelligence pi0",
    "extendsSubFamily": "robotics_control.vla_robotics",
    "curatedSummary": "Physical Intelligence pi0 (lerobot/pi0) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 423 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "lerobot_pi0_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Tokenized",
        "tooltip": "Physical Intelligence pi0 (lerobot/pi0) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 423 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Physical Intelligence pi0 Live Walkthrough",
          "narration": "Traces Physical Intelligence pi0 across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lerobot_pi0_arch.spotlight",
          "title": "Physical Intelligence pi0: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
          "narration": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on Physical Intelligence pi0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA).",
          "contrastTag": "Physical Intelligence pi",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lerobot/pi05_libero_finetuned_v044"
    ],
    "displayName": "Physical Intelligence Pi0 / Pi0.5 (VLM + DiT Action)",
    "extendsSubFamily": "robotics_control.vla_robotics",
    "curatedSummary": "Physical Intelligence Pi0 / Pi0.5 (VLM + DiT Action) (lerobot/pi05_libero_finetuned_v044) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 44,298 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "lerobot_pi05_libero_finetuned_v044_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Tokenized",
        "tooltip": "Physical Intelligence Pi0 / Pi0.5 (VLM + DiT Action) (lerobot/pi05_libero_finetuned_v044) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 44,298 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Physical Intelligence Pi0 / Pi0.5 (VLM + DiT Action) Live Walkthrough",
          "narration": "Traces Physical Intelligence Pi0 / Pi0.5 (VLM + DiT Action) across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lerobot_pi05_libero_fine.spotlight",
          "title": "Physical Intelligence Pi0 / Pi0.5 (VLM + DiT Action): Multi-Camera Wrist + Third-Person ViT Stem & Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
          "narration": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on Physical Intelligence Pi0 / Pi0.5 (VLM + DiT Action) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA).",
          "contrastTag": "Physical Intelligence Pi",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "lerobot/smolvla_base"
    ],
    "displayName": "SmolVLA",
    "extendsSubFamily": "robotics_control.vla_robotics",
    "curatedSummary": "SmolVLA (lerobot/smolvla_base) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 81,649 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "lerobot_smolvla_base_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Tokenized",
        "tooltip": "SmolVLA (lerobot/smolvla_base) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 81,649 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SmolVLA Live Walkthrough",
          "narration": "Traces SmolVLA across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "lerobot_smolvla_base_arc.spotlight",
          "title": "SmolVLA: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
          "narration": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on SmolVLA (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA).",
          "contrastTag": "SmolVLA",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/GR00T-N1-2B"
    ],
    "displayName": "NVIDIA Isaac GR00T N1 2B",
    "extendsSubFamily": "robotics_control.vla_robotics",
    "curatedSummary": "NVIDIA Isaac GR00T N1 2B (nvidia/GR00T-N1-2B) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via GR00T_N1 (4 architectural stages, D=1536; 569 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "nvidia_gr00t_n1_2b_arch",
      "hidden": 1536
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Tokenized",
        "tooltip": "NVIDIA Isaac GR00T N1 2B (nvidia/GR00T-N1-2B) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via GR00T_N1 (4 architectural stages, D=1536; 569 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "NVIDIA Isaac GR00T N1 2B Live Walkthrough",
          "narration": "Traces NVIDIA Isaac GR00T N1 2B across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, D=1536)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_gr00t_n1_2b_arch.spotlight",
          "title": "NVIDIA Isaac GR00T N1 2B: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
          "narration": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on NVIDIA Isaac GR00T N1 2B (D=1536).",
          "insightCallout": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA).",
          "contrastTag": "NVIDIA Isaac GR00T N1 2B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "nvidia/GR00T-N1.5-3B"
    ],
    "displayName": "GR00T N1.5 3B",
    "extendsSubFamily": "robotics_control.vla_robotics",
    "curatedSummary": "GR00T N1.5 3B (nvidia/GR00T-N1.5-3B) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via GR00T_N1_5 (4 architectural stages, D=2048; 2,402 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "nvidia_gr00t_n1_5_3b_arch",
      "hidden": 2048
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Tokenized",
        "tooltip": "GR00T N1.5 3B (nvidia/GR00T-N1.5-3B) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via GR00T_N1_5 (4 architectural stages, D=2048; 2,402 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "GR00T N1.5 3B Live Walkthrough",
          "narration": "Traces GR00T N1.5 3B across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, D=2048)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "nvidia_gr00t_n1_5_3b_arc.spotlight",
          "title": "GR00T N1.5 3B: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
          "narration": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on GR00T N1.5 3B (D=2048).",
          "insightCallout": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA).",
          "contrastTag": "GR00T N1.5 3B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "openvla/openvla-7b"
    ],
    "displayName": "OpenVLA 7B",
    "extendsSubFamily": "robotics_control.vla_robotics",
    "curatedSummary": "OpenVLA 7B (openvla/openvla-7b) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via OpenVLAForActionPrediction (4 architectural stages, multi-stage latent tensor pipeline; 62,918 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "openvla_openvla_7b_arch",
      "vocab": 32064
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Tokenized",
        "tooltip": "OpenVLA 7B (openvla/openvla-7b) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via OpenVLAForActionPrediction (4 architectural stages, multi-stage latent tensor pipeline; 62,918 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "OpenVLA 7B Live Walkthrough",
          "narration": "Traces OpenVLA 7B across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "openvla_openvla_7b_arch.spotlight",
          "title": "OpenVLA 7B: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
          "narration": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on OpenVLA 7B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA).",
          "contrastTag": "OpenVLA 7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "physical-intelligence/fast"
    ],
    "displayName": "FAST",
    "extendsSubFamily": "robotics_control.vla_robotics",
    "curatedSummary": "FAST (physical-intelligence/fast) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "physical_intelligence_fast_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Tokenized",
        "tooltip": "FAST (physical-intelligence/fast) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FAST Live Walkthrough",
          "narration": "Traces FAST across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "physical_intelligence_fa.spotlight",
          "title": "FAST: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
          "narration": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on FAST (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA).",
          "contrastTag": "FAST",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "rail-berkeley/octo-base-1.5"
    ],
    "displayName": "Octo Base",
    "extendsSubFamily": "robotics_control.vla_robotics",
    "curatedSummary": "Octo Base (rail-berkeley/octo-base-1.5) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 502 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "rail_berkeley_octo_base_1_5_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Tokenized",
        "tooltip": "Octo Base (rail-berkeley/octo-base-1.5) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 502 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Octo Base Live Walkthrough",
          "narration": "Traces Octo Base across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "rail_berkeley_octo_base_.spotlight",
          "title": "Octo Base: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
          "narration": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on Octo Base (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA).",
          "contrastTag": "Octo Base",
          "importance": 3
        }
      }
    ]
  }
])
