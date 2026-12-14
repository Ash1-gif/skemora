import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openvla/openvla-7b",
  "archKey": "openvla_openvla_7b_arch",
  "family": "robotics_control",
  "subfamilyId": "robotics_control.vla_robotics",
  "priority": "P3",
  "displayName": "OpenVLA 7B",
  "paperOrFamily": "openvla - Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)",
  "summary": "OpenVLA 7B (openvla/openvla-7b) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via OpenVLAForActionPrediction (4 architectural stages, multi-stage latent tensor pipeline; 62,918 HF downloads).",
  "mechanisms": [
    "OpenVLAForActionPrediction backbone (openvla)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)"
  ],
  "defaultDims": {
    "vocab": 32064
  },
  "diagram2d": {
    "inputLabel": "Multi-camera visual obs + proprioception + instruction",
    "outputLabel": "Continuous/discrete k-step robot action trajectories",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "OpenVLAForActionPrediction"
      }
    ],
    "rightCallouts": [
      {
        "title": "Tokenized",
        "detail": "OpenVLAForActionPrediction"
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
            "sublabel": "[B, S, D]",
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
    "focusLabel": "OpenVLA 7B Tensor Flow",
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
    "tourTitle": "OpenVLA 7B Live Walkthrough",
    "focusSummary": "Traces OpenVLA 7B across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "rob_vis": {
        "headline": "OpenVLA 7B: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
        "summary": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on OpenVLA 7B (multi-stage latent tensor pipeline).",
        "formula": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
        "intuition": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      },
      "rob_obs": {
        "headline": "OpenVLA 7B: Natural-Language Instruction + Proprioceptive Joint State Stem",
        "summary": "Tokenizes open-vocabulary task commands (\"pick up the yellow bowl\") alongside robot end-effector proprioception. Configured on OpenVLA 7B (multi-stage latent tensor pipeline).",
        "formula": "E_cmd = TextEmbed(instruction) + LinearProj(q_joints)",
        "intuition": "Transforms activations along LANG + PROPRIO inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      },
      "rob_backbone": {
        "headline": "OpenVLA 7B: Pretrained Vision-Language Causal Backbone Stack (OpenVLA)",
        "summary": "Reuses broad semantic world reasoning and visual affordance priors from large pretrained VLM decoders. Configured on OpenVLA 7B (multi-stage latent tensor pipeline).",
        "formula": "H = CausalVLM_L(Concat(Z_vis, E_cmd))",
        "intuition": "Transforms activations along VLA LLM BACKBONE inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      },
      "rob_action": {
        "headline": "OpenVLA 7B: Discretized 256-Bin 7-DoF Robot Action Detokenizer Head",
        "summary": "Predicts discretized least-used vocab token IDs representing quantized 7-DoF end-effector deltas and unbins them to continuous motor commands. Configured on OpenVLA 7B (multi-stage latent tensor pipeline).",
        "formula": "a_t = Unbin256(ArgmaxLast256Vocab(LM_Head(H))) -> [dx, dy, dz, dr, dp, dyaw, grip]",
        "intuition": "Transforms activations along 7-DOF ACTION TOK inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      }
    }
  }
})
