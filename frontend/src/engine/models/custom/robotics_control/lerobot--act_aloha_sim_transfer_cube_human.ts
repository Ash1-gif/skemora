import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "lerobot/act_aloha_sim_transfer_cube_human",
  "archKey": "lerobot_act_aloha_sim_transfer_cube_human_arch",
  "family": "robotics_control",
  "subfamilyId": "robotics_control.vla_robotics",
  "priority": "P4",
  "displayName": "ACT ALOHA Transfer Cube",
  "paperOrFamily": "lerobot - Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)",
  "summary": "ACT ALOHA Transfer Cube (lerobot/act_aloha_sim_transfer_cube_human) implements Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) via Tokenized Vision-Language-Action (4 architectural stages, multi-stage latent tensor pipeline; 7,322 HF downloads).",
  "mechanisms": [
    "Tokenized Vision-Language-Action backbone (vla_robotics)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)"
  ],
  "diagram2d": {
    "inputLabel": "Multi-camera visual obs + proprioception + instruction",
    "outputLabel": "Continuous/discrete k-step robot action trajectories",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Tokenized Vision-Language-Action"
      }
    ],
    "rightCallouts": [
      {
        "title": "Tokenized",
        "detail": "Tokenized"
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
    "focusLabel": "ACT ALOHA Transfer Cube Tensor Flow",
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
    "tourTitle": "ACT ALOHA Transfer Cube Live Walkthrough",
    "focusSummary": "Traces ACT ALOHA Transfer Cube across Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "rob_vis": {
        "headline": "ACT ALOHA Transfer Cube: Multi-Camera Wrist + Third-Person ViT Stem & Projector",
        "summary": "Encodes egocentric wrist and workspace camera observations cleanly via SigLIP/CLIP towers into VLM width D. Configured on ACT ALOHA Transfer Cube (multi-stage latent tensor pipeline).",
        "formula": "Z_vis = Projector(ViT_Concat([WristCam, FrontCam]))",
        "intuition": "Transforms activations along MULTI-CAM VIT inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      },
      "rob_obs": {
        "headline": "ACT ALOHA Transfer Cube: Natural-Language Instruction + Proprioceptive Joint State Stem",
        "summary": "Tokenizes open-vocabulary task commands (\"pick up the yellow bowl\") alongside robot end-effector proprioception. Configured on ACT ALOHA Transfer Cube (multi-stage latent tensor pipeline).",
        "formula": "E_cmd = TextEmbed(instruction) + LinearProj(q_joints)",
        "intuition": "Transforms activations along LANG + PROPRIO inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      },
      "rob_backbone": {
        "headline": "ACT ALOHA Transfer Cube: Pretrained Vision-Language Causal Backbone Stack (OpenVLA)",
        "summary": "Reuses broad semantic world reasoning and visual affordance priors from large pretrained VLM decoders. Configured on ACT ALOHA Transfer Cube (multi-stage latent tensor pipeline).",
        "formula": "H = CausalVLM_L(Concat(Z_vis, E_cmd))",
        "intuition": "Transforms activations along VLA LLM BACKBONE inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      },
      "rob_action": {
        "headline": "ACT ALOHA Transfer Cube: Discretized 256-Bin 7-DoF Robot Action Detokenizer Head",
        "summary": "Predicts discretized least-used vocab token IDs representing quantized 7-DoF end-effector deltas and unbins them to continuous motor commands. Configured on ACT ALOHA Transfer Cube (multi-stage latent tensor pipeline).",
        "formula": "a_t = Unbin256(ArgmaxLast256Vocab(LM_Head(H))) -> [dx, dy, dz, dr, dp, dyaw, grip]",
        "intuition": "Transforms activations along 7-DOF ACTION TOK inside Tokenized Vision-Language-Action Backbone (OpenVLA / RT-2 / Octo / SmolVLA)."
      }
    }
  }
})
