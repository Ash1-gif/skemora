import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "yunyangx/EfficientSAM",
  "archKey": "yunyangx_efficientsam_arch",
  "family": "vision",
  "subfamilyId": "vision.promptable_segmentation",
  "priority": "P5",
  "displayName": "EfficientSAM",
  "paperOrFamily": "yunyangx - Promptable Two-Way Mask Transformer (SAM 1-3)",
  "summary": "EfficientSAM (yunyangx/EfficientSAM) implements Promptable Two-Way Mask Transformer (SAM 1-3) via Promptable Two-Way Mask (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Promptable Two-Way Mask backbone (promptable_segmentation)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Promptable Two-Way Mask Transformer (SAM 1-3)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Promptable Two-Way Mask"
      }
    ],
    "rightCallouts": [
      {
        "title": "Promptable Two-Way Mask",
        "detail": "Promptable Two-Way Mask"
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
            "sublabel": "[B, 64, 64, 256]",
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
            "sublabel": "[B, N_tokens, 256]",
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
    "focusLabel": "EfficientSAM Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "sam_img",
        "archetype": "vision_vit"
      },
      {
        "stageId": "sam_prompt",
        "archetype": "vision_vit"
      },
      {
        "stageId": "sam_twoway",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "sam_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "EfficientSAM Live Walkthrough",
    "focusSummary": "Traces EfficientSAM across Promptable Two-Way Mask Transformer (SAM 1-3) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "sam_img": {
        "headline": "EfficientSAM: High-Res ViT / Hiera Image Encoder (Window+Global)",
        "summary": "Encodes high-resolution 1024px frames using windowed local self-attention with periodic global cross-patch blocks into [64, 64] spatial neck embeddings. Configured on EfficientSAM (multi-stage latent tensor pipeline).",
        "formula": "F_img = NeckConv(WindowGlobalViT(PatchEmbed(I_1024)))",
        "intuition": "Transforms activations along IMAGE ENC inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      },
      "sam_prompt": {
        "headline": "EfficientSAM: Point / Box Coords & Mask Dense Prompt Encoder",
        "summary": "Projects interactive points, bounding boxes, and coarse mask hints into shared 256-dim prompt tokens. Configured on EfficientSAM (multi-stage latent tensor pipeline).",
        "formula": "P_sp = FourierPos(x, y) + LabelTypeEmb; M_dense = DownConv(mask_in)",
        "intuition": "Transforms activations along PROMPT ENC inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      },
      "sam_twoway": {
        "headline": "EfficientSAM: Two-Way Bidirectional Prompt<->Image Cross-Attn",
        "summary": "Alternates Prompt-to-Image and Image-to-Prompt cross-attention so output mask queries pinpoint object boundaries precisely. Configured on EfficientSAM (multi-stage latent tensor pipeline).",
        "formula": "Prompt <-> F_img via bidirectional cross-attention + 2x2 ConvTranspose mask upsample",
        "intuition": "Transforms activations along 2-WAY DECODER inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      },
      "sam_head": {
        "headline": "EfficientSAM: Multi-Mask Hypernetwork MLP & IoU Score Head",
        "summary": "Synthesizes nested candidate masks (whole/part/subpart) alongside calibrated IoU quality scores. Configured on EfficientSAM (multi-stage latent tensor pipeline).",
        "formula": "Mask_k = MLP_k(q_out) . F_upscaled; IoU_k = Head(q_iou)",
        "intuition": "Transforms activations along MASK + IOU inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      }
    }
  }
})
