import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "briaai/RMBG-1.4",
  "archKey": "briaai_rmbg_1_4_arch",
  "family": "vision",
  "subfamilyId": "vision.dense_segmentation",
  "priority": "P2",
  "displayName": "BRIA RMBG-1.4",
  "paperOrFamily": "briaai - Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)",
  "summary": "BRIA RMBG-1.4 (briaai/RMBG-1.4) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via BriaRMBG (4 architectural stages, multi-stage latent tensor pipeline; 203,835 HF downloads).",
  "mechanisms": [
    "BriaRMBG backbone (SegformerForSemanticSegmentation)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "BriaRMBG"
      }
    ],
    "rightCallouts": [
      {
        "title": "Universal Pixel-Decoder",
        "detail": "BriaRMBG"
      }
    ],
    "stageOverrides": {
      "m2f_px": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Multi-Scale Pixel FPN / Deformable Decoder",
            "sublabel": "[B, 256, H/4, W/4]",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "sattn",
            "label": "Spatial Self & Cross-Attn",
            "kind": "attn"
          },
          {
            "idSuffix": "resample",
            "label": "2x Nearest Upsample + Skip",
            "kind": "pool"
          }
        ]
      },
      "m2f_dec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Masked-Attention Transformer Query Decoder",
            "sublabel": "[B, N_queries, 256]",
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
    "focusLabel": "BRIA RMBG-1.4 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "m2f_bb",
        "archetype": "vision_vit"
      },
      {
        "stageId": "m2f_px",
        "archetype": "unet_pyramid"
      },
      {
        "stageId": "m2f_dec",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "m2f_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "BRIA RMBG-1.4 Live Walkthrough",
    "focusSummary": "Traces BRIA RMBG-1.4 across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "m2f_bb": {
        "headline": "BRIA RMBG-1.4: Hierarchical Vision Backbone (Swin / ConvNeXt)",
        "summary": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on BRIA RMBG-1.4 (multi-stage latent tensor pipeline).",
        "formula": "F_1..4 = HierarchicalBackbone(I)",
        "intuition": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      },
      "m2f_px": {
        "headline": "BRIA RMBG-1.4: Multi-Scale Pixel FPN / Deformable Decoder",
        "summary": "Upsamples and fuses pyramid scales via deformable attention into crisp 1/4-resolution per-pixel embeddings F_pixel. Configured on BRIA RMBG-1.4 (multi-stage latent tensor pipeline).",
        "formula": "F_pixel = MultiScaleFPN_Upsample(F_1..4)",
        "intuition": "Transforms activations along PIXEL DECODER inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      },
      "m2f_dec": {
        "headline": "BRIA RMBG-1.4: Masked-Attention Transformer Query Decoder",
        "summary": "Restricts cross-attention strictly inside predicted foreground mask regions from layer l-1 for sharp panoptic/instance boundaries. Configured on BRIA RMBG-1.4 (multi-stage latent tensor pipeline).",
        "formula": "Q_l = CrossAttn(Q_{l-1}, F_ms, attn_mask = M_{l-1} < 0.5)",
        "intuition": "Transforms activations along MASKED X-ATTN inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      },
      "m2f_head": {
        "headline": "BRIA RMBG-1.4: Universal Class + Binary Mask Dot-Product Head",
        "summary": "Multiplies refined segment query embeddings against high-res F_pixel producing unified semantic/instance/panoptic masks. Configured on BRIA RMBG-1.4 (multi-stage latent tensor pipeline).",
        "formula": "Mask_k = MaskMLP(Q_L) . F_pixel; Class_k = Linear(Q_L)",
        "intuition": "Transforms activations along PANOPTIC HEAD inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      }
    }
  }
})
