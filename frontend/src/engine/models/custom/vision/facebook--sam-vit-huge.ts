import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/sam-vit-huge",
  "archKey": "facebook_sam_vit_huge_arch",
  "family": "vision",
  "subfamilyId": "vision.promptable_segmentation",
  "priority": "P2",
  "displayName": "SAM (Segment Anything)",
  "paperOrFamily": "facebook - Promptable Two-Way Mask Transformer (SAM 1-3)",
  "summary": "SAM (Segment Anything) (facebook/sam-vit-huge) implements Promptable Two-Way Mask Transformer (SAM 1-3) via SamModel (32 layers, D=1280; 218,339 HF downloads).",
  "mechanisms": [
    "SamModel backbone (sam)",
    "32 layers with D=1280, 16 heads",
    "Subfamily family grammar: Promptable Two-Way Mask Transformer (SAM 1-3)"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 32,
    "heads": 16,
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
        "title": "32 layers / 16 heads",
        "detail": "D=1280 - SamModel"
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
            "sublabel": "D=1280",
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
            "sublabel": "D=1280",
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
    "focusLabel": "SAM (Segment Anything) Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "sam_img",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "sam_prompt",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "sam_twoway",
        "archetype": "cross_attn_cond",
        "headCount": 16
      },
      {
        "stageId": "sam_head",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "SAM (Segment Anything) Live Walkthrough",
    "focusSummary": "Traces SAM (Segment Anything) across Promptable Two-Way Mask Transformer (SAM 1-3) (32 layers, D=1280).",
    "stageNarrations": {
      "sam_img": {
        "headline": "SAM (Segment Anything): High-Res ViT / Hiera Image Encoder (Window+Global)",
        "summary": "Encodes high-resolution 1024px frames using windowed local self-attention with periodic global cross-patch blocks into [64, 64] spatial neck embeddings. Configured on SAM (Segment Anything) (D=1280).",
        "formula": "F_img = NeckConv(WindowGlobalViT(PatchEmbed(I_1024)))",
        "intuition": "Transforms activations along IMAGE ENC inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      },
      "sam_prompt": {
        "headline": "SAM (Segment Anything): Point / Box Coords & Mask Dense Prompt Encoder",
        "summary": "Projects interactive points, bounding boxes, and coarse mask hints into shared 256-dim prompt tokens. Configured on SAM (Segment Anything) (D=1280).",
        "formula": "P_sp = FourierPos(x, y) + LabelTypeEmb; M_dense = DownConv(mask_in)",
        "intuition": "Transforms activations along PROMPT ENC inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      },
      "sam_twoway": {
        "headline": "SAM (Segment Anything): Two-Way Bidirectional Prompt<->Image Cross-Attn",
        "summary": "Alternates Prompt-to-Image and Image-to-Prompt cross-attention so output mask queries pinpoint object boundaries precisely. Configured on SAM (Segment Anything) (D=1280).",
        "formula": "Prompt <-> F_img via bidirectional cross-attention + 2x2 ConvTranspose mask upsample",
        "intuition": "Transforms activations along 2-WAY DECODER inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      },
      "sam_head": {
        "headline": "SAM (Segment Anything): Multi-Mask Hypernetwork MLP & IoU Score Head",
        "summary": "Synthesizes nested candidate masks (whole/part/subpart) alongside calibrated IoU quality scores. Configured on SAM (Segment Anything) (D=1280).",
        "formula": "Mask_k = MLP_k(q_out) . F_upscaled; IoU_k = Head(q_iou)",
        "intuition": "Transforms activations along MASK + IOU inside Promptable Two-Way Mask Transformer (SAM 1-3)."
      }
    }
  }
})
