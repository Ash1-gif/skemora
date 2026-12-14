import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "MCG-NJU/videomae-base",
  "archKey": "mcg_nju_videomae_base_arch",
  "family": "video",
  "subfamilyId": "video.masked_video_pretraining",
  "priority": "P3",
  "displayName": "VideoMAE",
  "paperOrFamily": "MCG-NJU - Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat)",
  "summary": "VideoMAE (MCG-NJU/videomae-base) implements Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat) via VideoMAEForPreTraining (12 layers, D=768; 24,518 HF downloads).",
  "mechanisms": [
    "VideoMAEForPreTraining backbone (videomae)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "resolution": "224x224"
  },
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "224x224"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - VideoMAEForPreTraining"
      }
    ],
    "stageOverrides": {
      "vmae_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Asymmetric Deep 3D ViT Visible Encoder",
            "sublabel": "D=768",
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
      "vmae_dec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Shallow Masked Tube Reconstruction Decoder",
            "sublabel": "D=768",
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
    "focusLabel": "VideoMAE Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "vmae_in",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "vmae_enc",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "vmae_dec",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "vmae_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "VideoMAE Live Walkthrough",
    "focusSummary": "Traces VideoMAE across Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat) (12 layers, D=768).",
    "stageNarrations": {
      "vmae_in": {
        "headline": "VideoMAE: 3D Tube Masking Stem (Keep ~10% Unmasked)",
        "summary": "Drops 90% of spatiotemporal tubes consistently across frames preventing trivial adjacent-frame leakage. Configured on VideoMAE (D=768).",
        "formula": "X_vis = Keep10Pct(TubeletEmbed(V) + Sincos3D)",
        "intuition": "Transforms activations along 90% TUBE MASK inside Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat)."
      },
      "vmae_enc": {
        "headline": "VideoMAE: Asymmetric Deep 3D ViT Visible Encoder",
        "summary": "Processes remaining 10% visible tubelets deeply across ViT layers. Configured on VideoMAE (D=768).",
        "formula": "H_vis = Joint3DViT(X_vis)",
        "intuition": "Transforms activations along VISIBLE 3D ENC inside Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat)."
      },
      "vmae_dec": {
        "headline": "VideoMAE: Shallow Masked Tube Reconstruction Decoder",
        "summary": "Inserts shared [MASK] tube tokens and reconstructs missing motion trajectories cleanly. Configured on VideoMAE (D=768).",
        "formula": "H_all = Shallow3DDec(Concat(H_vis, MaskTokens))",
        "intuition": "Transforms activations along MASK DECODER inside Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat)."
      },
      "vmae_head": {
        "headline": "VideoMAE: RGB Cube / Motion Pixel Regression Head",
        "summary": "Predicts normalized pixel values inside all masked 3D video cubes. Configured on VideoMAE (D=768).",
        "formula": "Pixels_hat = Linear(H_all[masked])",
        "intuition": "Transforms activations along TUBE RECON inside Masked Tube Video Pretraining (VideoMAE / VideoMAE-v2 / MaskFeat)."
      }
    }
  }
})
