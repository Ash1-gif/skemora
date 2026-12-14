import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "usyd-community/vitpose-base-simple",
  "archKey": "usyd_community_vitpose_base_simple_arch",
  "family": "vision",
  "subfamilyId": "vision.pose_keypoint",
  "priority": "P2",
  "displayName": "ViTPose Base",
  "paperOrFamily": "usyd-community - Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet)",
  "summary": "ViTPose Base (usyd-community/vitpose-base-simple) implements Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet) via VitPoseForPoseEstimation (4 architectural stages, multi-stage latent tensor pipeline; 287,515 HF downloads).",
  "mechanisms": [
    "VitPoseForPoseEstimation backbone (vitpose)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "VitPoseForPoseEstimation"
      }
    ],
    "rightCallouts": [
      {
        "title": "Human Pose & Keypoint",
        "detail": "VitPoseForPoseEstimation"
      }
    ],
    "stageOverrides": {
      "pose_bb": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "ViTPose / Sapiens Per-Layer KV Vision Backbone",
            "sublabel": "[B, N_p, D_enc]",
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
      },
      "pose_up": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "2x/4x Transposed-Conv Heatmap Deconv Decoder",
            "sublabel": "[B, 256, H/4, W/4]",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "ViTPose Base Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "pose_in",
        "archetype": "vision_vit"
      },
      {
        "stageId": "pose_bb",
        "archetype": "vision_vit"
      },
      {
        "stageId": "pose_up",
        "archetype": "vae_causal_3d"
      },
      {
        "stageId": "pose_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "ViTPose Base Live Walkthrough",
    "focusSummary": "Traces ViTPose Base across Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "pose_in": {
        "headline": "ViTPose Base: High-Res Human/Body Crop Patchify",
        "summary": "Embeds detected person bounding crops at fine spatial granularity. Configured on ViTPose Base (multi-stage latent tensor pipeline).",
        "formula": "X_0 = PatchEmbed(I_person_crop) + Pos2D",
        "intuition": "Transforms activations along CROP EMBED inside Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet)."
      },
      "pose_bb": {
        "headline": "ViTPose Base: ViTPose / Sapiens Per-Layer KV Vision Backbone",
        "summary": "Preserves fine anatomical joint symmetry and occlusion context across 16-40 transformer blocks. Configured on ViTPose Base (multi-stage latent tensor pipeline).",
        "formula": "F_pose = ViT_or_Sapiens(X_0)",
        "intuition": "Transforms activations along POSE VIT inside Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet)."
      },
      "pose_up": {
        "headline": "ViTPose Base: 2x/4x Transposed-Conv Heatmap Deconv Decoder",
        "summary": "Upsamples ViT patch grid smoothly via transposed 4x4 convolutions to recover sub-pixel spatial resolution. Configured on ViTPose Base (multi-stage latent tensor pipeline).",
        "formula": "H_up = ConvTranspose2d_up(BN_ReLU(Reshape2D(F_pose)))",
        "intuition": "Transforms activations along DECONV HEATMAP inside Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet)."
      },
      "pose_head": {
        "headline": "ViTPose Base: K-Joint Gaussian 2D Keypoint Heatmap Head",
        "summary": "Predicts one 2D spatial Gaussian probability map per anatomical skeletal keypoint. Configured on ViTPose Base (multi-stage latent tensor pipeline).",
        "formula": "Heatmaps = Conv1x1(H_up); (x_k, y_k) = SoftArgmax(Heatmaps[k])",
        "intuition": "Transforms activations along KEYPOINT MAP inside Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet)."
      }
    }
  }
})
