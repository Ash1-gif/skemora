import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/beit-base-patch16-224-pt22k-ft22k",
  "archKey": "microsoft_beit_base_patch16_224_pt22k_ft22k_arch",
  "family": "vision",
  "subfamilyId": "vision.masked_image_reconstruction",
  "priority": "P4",
  "displayName": "BEiT",
  "paperOrFamily": "microsoft - Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)",
  "summary": "BEiT (microsoft/beit-base-patch16-224-pt22k-ft22k) implements Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) via BeitForImageClassification (12 layers, D=768; 12,010 HF downloads).",
  "mechanisms": [
    "BeitForImageClassification backbone (beit)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 8192,
    "resolution": "224x224"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "224x224"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - BeitForImageClassification"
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
    "focusLabel": "BEiT Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "mae_mask",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "mae_enc",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "mae_dec",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "mae_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "BEiT Live Walkthrough",
    "focusSummary": "Traces BEiT across Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3) (12 layers, D=768).",
    "stageNarrations": {
      "mae_mask": {
        "headline": "BEiT: Patchify + Random High-Ratio Masking (75%)",
        "summary": "Drops 75% of image patches completely so only visible 25% enter the heavy ViT encoder. Configured on BEiT (D=768).",
        "formula": "X_vis = KeepUnmasked(PatchEmbed(I) + Pos, keep=25%)",
        "intuition": "Transforms activations along MASK 75% inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)."
      },
      "mae_enc": {
        "headline": "BEiT: Asymmetric Visible-Patch ViT Encoder",
        "summary": "Processes visible 25% tokens deeply using full bidirectional self-attention. Configured on BEiT (D=768).",
        "formula": "H_vis = ViTEncoder(X_vis)",
        "intuition": "Transforms activations along VISIBLE VIT inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)."
      },
      "mae_dec": {
        "headline": "BEiT: Shared [MASK] Insert + Lightweight Pixel Decoder",
        "summary": "Re-inserts learned mask tokens at original 2D coordinates and decodes missing pixel structures across shallow decoder layers. Configured on BEiT (D=768).",
        "formula": "H_all = LightweightDecoder(Unshuffle([H_vis; MaskTokens] + DecPos))",
        "intuition": "Transforms activations along PIXEL DECODER inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)."
      },
      "mae_head": {
        "headline": "BEiT: Normalized Patch Pixel Reconstruction Head",
        "summary": "Reconstructs raw RGB pixel patches (MAE) or discrete dVAE codebook IDs (BEiT). Configured on BEiT (D=768).",
        "formula": "Pixels_hat = Linear(Norm(H_all))",
        "intuition": "Transforms activations along PIXEL RECON inside Masked Image Modeling Encoder-Decoder (MAE / BEiT / DINOv3)."
      }
    }
  }
})
