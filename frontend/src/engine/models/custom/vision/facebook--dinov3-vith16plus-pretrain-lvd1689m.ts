import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/dinov3-vith16plus-pretrain-lvd1689m",
  "archKey": "facebook_dinov3_vith16plus_pretrain_lvd1689m_arch",
  "family": "vision",
  "subfamilyId": "vision.masked_image_reconstruction",
  "priority": "P3",
  "displayName": "DINOv3 ViT-H/16+",
  "paperOrFamily": "facebook - Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)",
  "summary": "DINOv3 ViT-H/16+ (facebook/dinov3-vith16plus-pretrain-lvd1689m) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via DINOv3ViTModel (4 architectural stages, multi-stage latent tensor pipeline; 52,165 HF downloads).",
  "mechanisms": [
    "DINOv3ViTModel backbone (dinov3_vit)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "DINOv3ViTModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "Masked Image Modeling",
        "detail": "DINOv3ViTModel"
      }
    ],
    "stageOverrides": {
      "mae_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Asymmetric Visible-Patch ViT Encoder",
            "sublabel": "[B, 0.25*N_p, D_enc]",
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
      "mae_dec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Shared [MASK] Insert + Lightweight Pixel Decoder",
            "sublabel": "[B, N_p, D_dec]",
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
    "focusLabel": "DINOv3 ViT-H/16+ Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "mae_mask",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mae_enc",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mae_dec",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mae_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "DINOv3 ViT-H/16+ Live Walkthrough",
    "focusSummary": "Traces DINOv3 ViT-H/16+ across Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "mae_mask": {
        "headline": "DINOv3 ViT-H/16+: Patchify + Random High-Ratio Masking (75%)",
        "summary": "Drops 75% of image patches completely so only visible 25% enter the heavy ViT encoder. Configured on DINOv3 ViT-H/16+ (multi-stage latent tensor pipeline).",
        "formula": "X_vis = KeepUnmasked(PatchEmbed(I) + Pos, keep=25%)",
        "intuition": "Transforms activations along MASK 75% inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)."
      },
      "mae_enc": {
        "headline": "DINOv3 ViT-H/16+: Asymmetric Visible-Patch ViT Encoder",
        "summary": "Processes visible 25% tokens deeply using full bidirectional self-attention. Configured on DINOv3 ViT-H/16+ (multi-stage latent tensor pipeline).",
        "formula": "H_vis = ViTEncoder(X_vis)",
        "intuition": "Transforms activations along VISIBLE VIT inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)."
      },
      "mae_dec": {
        "headline": "DINOv3 ViT-H/16+: Shared [MASK] Insert + Lightweight Pixel Decoder",
        "summary": "Re-inserts learned mask tokens at original 2D coordinates and decodes missing pixel structures across shallow decoder layers. Configured on DINOv3 ViT-H/16+ (multi-stage latent tensor pipeline).",
        "formula": "H_all = LightweightDecoder(Unshuffle([H_vis; MaskTokens] + DecPos))",
        "intuition": "Transforms activations along PIXEL DECODER inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)."
      },
      "mae_head": {
        "headline": "DINOv3 ViT-H/16+: Normalized Patch Pixel Reconstruction Head",
        "summary": "Reconstructs raw RGB pixel patches (MAE) or discrete dVAE codebook IDs (BEiT). Configured on DINOv3 ViT-H/16+ (multi-stage latent tensor pipeline).",
        "formula": "Pixels_hat = Linear(Norm(H_all))",
        "intuition": "Transforms activations along PIXEL RECON inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)."
      }
    }
  }
})
