import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "OpenGVLab/InternVideo2-Stage2_1B-224p-f4",
  "archKey": "opengvlab_internvideo2_stage2_1b_224p_f4_arch",
  "family": "video",
  "subfamilyId": "video.joint_spatiotemporal_transformer",
  "priority": "P5",
  "displayName": "InternVideo2",
  "paperOrFamily": "OpenGVLab - Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP)",
  "summary": "InternVideo2 (OpenGVLab/InternVideo2-Stage2_1B-224p-f4) implements Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP) via Joint Spatiotemporal Tubelet (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Joint Spatiotemporal Tubelet backbone (joint_spatiotemporal_transformer)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP)"
  ],
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Joint Spatiotemporal Tubelet"
      }
    ],
    "rightCallouts": [
      {
        "title": "Joint Spatiotemporal Tubelet",
        "detail": "Joint Spatiotemporal Tubelet"
      }
    ],
    "stageOverrides": {
      "vid_joint": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Joint 3D Spatio-Temporal Multi-Head Attention Stack",
            "sublabel": "[B, N_3d, D_enc]",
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
    "focusLabel": "InternVideo2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "vid_input",
        "archetype": "vae_causal_3d"
      },
      {
        "stageId": "vid_joint",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "vid_pool",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "vid_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "InternVideo2 Live Walkthrough",
    "focusSummary": "Traces InternVideo2 across Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "vid_input": {
        "headline": "InternVideo2: 3D Spatio-Temporal Tubelet Conv3D Stem",
        "summary": "Extracts non-overlapping 3D volumetric tubelets directly across consecutive video frames. Configured on InternVideo2 (multi-stage latent tensor pipeline).",
        "formula": "X_0 = Conv3d(Video, kernel=(p_t, p_h, p_w)) + Pos3D",
        "intuition": "Transforms activations along TUBELET 3D inside Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP)."
      },
      "vid_joint": {
        "headline": "InternVideo2: Joint 3D Spatio-Temporal Multi-Head Attention Stack",
        "summary": "Lets every 3D tubelet token attend freely across both spatial neighbors and every timestamp simultaneously. Configured on InternVideo2 (multi-stage latent tensor pipeline).",
        "formula": "H = JointTransformer3D(X_0)",
        "intuition": "Transforms activations along JOINT 3D ATTN inside Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP)."
      },
      "vid_pool": {
        "headline": "InternVideo2: Attentive / Mean Spatio-Temporal Token Pooler",
        "summary": "Pools 3D tubelet representations via learnable probe queries into compact video-level vectors. Configured on InternVideo2 (multi-stage latent tensor pipeline).",
        "formula": "z_vid = CrossAttn(q_probe, K = H, V = H)",
        "intuition": "Transforms activations along ATTN POOL inside Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP)."
      },
      "vid_head": {
        "headline": "InternVideo2: Action / Contrastive Video-Text Align Head",
        "summary": "Outputs video action categories or contrastive video-language alignment vectors. Configured on InternVideo2 (multi-stage latent tensor pipeline).",
        "formula": "logits = Head(z_vid)",
        "intuition": "Transforms activations along VIDEO HEAD inside Joint Spatiotemporal Tubelet Transformer (ViViT / VideoPrism / XCLIP)."
      }
    }
  }
})
