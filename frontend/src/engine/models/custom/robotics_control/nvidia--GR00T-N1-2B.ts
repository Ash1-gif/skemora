import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/GR00T-N1-2B",
  "archKey": "nvidia_gr00t_n1_2b_arch",
  "family": "robotics_control",
  "subfamilyId": "robotics_control.vla_robotics",
  "priority": "P5",
  "displayName": "NVIDIA Isaac GR00T N1 2B",
  "paperOrFamily": "nvidia - Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)",
  "summary": "NVIDIA Isaac GR00T N1 2B (nvidia/GR00T-N1-2B) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via GR00T_N1 (4 architectural stages, D=1536; 569 HF downloads).",
  "mechanisms": [
    "GR00T_N1 backbone (gr00t_n1)",
    "4 architectural stages with D=1536",
    "Subfamily family grammar: Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)"
  ],
  "defaultDims": {
    "hidden": 1536
  },
  "diagram2d": {
    "inputLabel": "Multi-camera visual obs + proprioception + instruction",
    "outputLabel": "Continuous/discrete k-step robot action trajectories",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "GR00T_N1"
      }
    ],
    "rightCallouts": [
      {
        "title": "Tokenized",
        "detail": "D=1536 - GR00T_N1"
      }
    ],
    "stageOverrides": {
      "rob_backbone": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Pretrained Vision-Language Causal Backbone Stack (OpenVLA)",
            "sublabel": "D=1536",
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
    "focusLabel": "NVIDIA Isaac GR00T N1 2B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "rob_vis",
        "archetype": "vision_vit"
      },
      {
        "stageId": "rob_obs",
        "archetype": "vision_vit"
      },
      {
        "stageId": "rob_backbone",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "rob_action",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "NVIDIA Isaac GR00T N1 2B Live Walkthrough",
    "focusSummary": "Traces NVIDIA Isaac GR00T N1 2B across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, D=1536).",
    "stageNarrations": {
      "rob_vis": {
        "headline": "NVIDIA Isaac GR00T N1 2B: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
        "summary": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on NVIDIA Isaac GR00T N1 2B (D=1536).",
        "formula": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
        "intuition": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      },
      "rob_obs": {
        "headline": "NVIDIA Isaac GR00T N1 2B: Natural-Language Instruction + Proprioceptive Joint State Stem",
        "summary": "Tokenizes open-vocabulary task commands (\"pick up the yellow bowl\") alongside robot end-effector proprioception. Configured on NVIDIA Isaac GR00T N1 2B (D=1536).",
        "formula": "E_cmd = TextEmbed(instruction) + LinearProj(q_joints)",
        "intuition": "Transforms activations along LANG + PROPRIO inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      },
      "rob_backbone": {
        "headline": "NVIDIA Isaac GR00T N1 2B: Pretrained Vision-Language Causal Backbone Stack (OpenVLA)",
        "summary": "Reuses broad semantic world reasoning and visual affordance priors from large pretrained VLM decoders. Configured on NVIDIA Isaac GR00T N1 2B (D=1536).",
        "formula": "H = CausalVLM_L(Concat(Z_vis, E_cmd))",
        "intuition": "Transforms activations along VLA LLM BACKBONE inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      },
      "rob_action": {
        "headline": "NVIDIA Isaac GR00T N1 2B: Discretized 256-Bin 7-DoF Robot Action Detokenizer Head",
        "summary": "Predicts discretized least-used vocab token IDs representing quantized 7-DoF end-effector deltas and unbins them to continuous motor commands. Configured on NVIDIA Isaac GR00T N1 2B (D=1536).",
        "formula": "a_t = Unbin256(ArgmaxLast256Vocab(LM_Head(H))) -> [dx, dy, dz, dr, dp, dyaw, grip]",
        "intuition": "Transforms activations along 7-DOF ACTION TOK inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      }
    }
  }
})
