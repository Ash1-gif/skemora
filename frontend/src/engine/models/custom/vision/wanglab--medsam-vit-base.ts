import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "wanglab/medsam-vit-base",
  "archKey": "wanglab_medsam_vit_base_arch",
  "family": "vision",
  "subfamilyId": "vision.promptable_segmentation",
  "priority": "P4",
  "displayName": "medsam-vit-base",
  "paperOrFamily": "wanglab - Promptable Two-Way Mask Transformer (SAM 1-3)",
  "summary": "medsam-vit-base (wanglab/medsam-vit-base) implements Promptable Two-Way Mask Transformer (SAM 1-3) via SamModel (12 layers, D=768; 14,584 HF downloads).",
  "mechanisms": [
    "SamModel backbone (sam)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Promptable Two-Way Mask Transformer (SAM 1-3)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 6144,
    "resolution": "1024x1024"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "1024x1024"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - SamModel"
      }
    ],
    "stageOverrides": {
      "sam_img": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "High-Res ViT / Hiera Image Encoder (Window+Global)",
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
      "sam_twoway": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Two-Way Bidirectional Prompt<->Image Cross-Attn",
            "sublabel": "D=768",
            "kind": "cross_attn",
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
    "focusLabel": "medsam-vit-base Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "sam_img",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "sam_prompt",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "sam_twoway",
        "archetype": "cross_attn_cond",
        "headCount": 12
      },
      {
        "stageId": "sam_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "medsam-vit-base Live Walkthrough",
    "focusSummary": "Traces medsam-vit-base across Promptable Two-Way Mask Transformer (SAM 1-3) (12 layers, D=768).",
    "stageNarrations": {
      "sam_img": {
        "headline": "medsam-vit-base: High-Res ViT / Hiera Image Encoder (Window+Global)",
        "summary": "Encodes high-resolution 1024px frames using windowed local self-attention with periodic global cross-patch blocks into [64, 64] spatial neck embeddings. Configured on medsam-vit-base (D=768).",
        "formula": "F_img = NeckConv(WindowGlobalViT(PatchEmbed(I_1024)))",
        "intuition": "Transforms activations along IMAGE ENC inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      },
      "sam_prompt": {
        "headline": "medsam-vit-base: Point / Box Coords & Mask Dense Prompt Encoder",
        "summary": "Projects interactive points, bounding boxes, and coarse mask hints into shared 256-dim prompt tokens. Configured on medsam-vit-base (D=768).",
        "formula": "P_sp = FourierPos(x, y) + LabelTypeEmb; M_dense = DownConv(mask_in)",
        "intuition": "Transforms activations along PROMPT ENC inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      },
      "sam_twoway": {
        "headline": "medsam-vit-base: Two-Way Bidirectional Prompt<->Image Cross-Attn",
        "summary": "Alternates Prompt-to-Image and Image-to-Prompt cross-attention so output mask queries pinpoint object boundaries precisely. Configured on medsam-vit-base (D=768).",
        "formula": "Prompt <-> F_img via bidirectional cross-attention + 2x2 ConvTranspose mask upsample",
        "intuition": "Transforms activations along 2-WAY DECODER inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      },
      "sam_head": {
        "headline": "medsam-vit-base: Multi-Mask Hypernetwork MLP & IoU Score Head",
        "summary": "Synthesizes nested candidate masks (whole/part/subpart) alongside calibrated IoU quality scores. Configured on medsam-vit-base (D=768).",
        "formula": "Mask_k = MLP_k(q_out) . F_upscaled; IoU_k = Head(q_iou)",
        "intuition": "Transforms activations along MASK + IOU inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      }
    }
  }
})
