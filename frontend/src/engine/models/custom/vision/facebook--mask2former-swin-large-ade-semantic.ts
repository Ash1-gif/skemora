import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/mask2former-swin-large-ade-semantic",
  "archKey": "facebook_mask2former_swin_large_ade_semantic_arch",
  "family": "vision",
  "subfamilyId": "vision.dense_segmentation",
  "priority": "P2",
  "displayName": "Mask2Former / OneFormer",
  "paperOrFamily": "facebook - Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)",
  "summary": "Mask2Former / OneFormer (facebook/mask2former-swin-large-ade-semantic) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via Mask2FormerForUniversalSegmentation (10 layers, D=256; 356,301 HF downloads).",
  "mechanisms": [
    "Mask2FormerForUniversalSegmentation backbone (mask2former)",
    "10 layers with D=256, 8 heads",
    "Subfamily family grammar: Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)"
  ],
  "defaultDims": {
    "hidden": 256,
    "layers": 10,
    "heads": 8
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Mask2FormerForUniversalSegmentation"
      }
    ],
    "rightCallouts": [
      {
        "title": "10 layers / 8 heads",
        "detail": "D=256 - Mask2FormerForUniversalSegmentation"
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
            "sublabel": "D=256",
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
            "sublabel": "D=256",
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
    "focusLabel": "Mask2Former / OneFormer Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "m2f_bb",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "m2f_px",
        "archetype": "unet_pyramid",
        "headCount": 8
      },
      {
        "stageId": "m2f_dec",
        "archetype": "cross_attn_cond",
        "headCount": 8
      },
      {
        "stageId": "m2f_head",
        "archetype": "vision_vit",
        "headCount": 8
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Mask2Former / OneFormer Live Walkthrough",
    "focusSummary": "Traces Mask2Former / OneFormer across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (10 layers, D=256).",
    "stageNarrations": {
      "m2f_bb": {
        "headline": "Mask2Former / OneFormer: Hierarchical Vision Backbone (Swin / ConvNeXt)",
        "summary": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on Mask2Former / OneFormer (D=256).",
        "formula": "F_1..4 = HierarchicalBackbone(I)",
        "intuition": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      },
      "m2f_px": {
        "headline": "Mask2Former / OneFormer: Multi-Scale Pixel FPN / Deformable Decoder",
        "summary": "Upsamples and fuses pyramid scales via deformable attention into crisp 1/4-resolution per-pixel embeddings F_pixel. Configured on Mask2Former / OneFormer (D=256).",
        "formula": "F_pixel = MultiScaleFPN_Upsample(F_1..4)",
        "intuition": "Transforms activations along PIXEL DECODER inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      },
      "m2f_dec": {
        "headline": "Mask2Former / OneFormer: Masked-Attention Transformer Query Decoder",
        "summary": "Restricts cross-attention strictly inside predicted foreground mask regions from layer l-1 for sharp panoptic/instance boundaries. Configured on Mask2Former / OneFormer (D=256).",
        "formula": "Q_l = CrossAttn(Q_{l-1}, F_ms, attn_mask = M_{l-1} < 0.5)",
        "intuition": "Transforms activations along MASKED X-ATTN inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      },
      "m2f_head": {
        "headline": "Mask2Former / OneFormer: Universal Class + Binary Mask Dot-Product Head",
        "summary": "Multiplies refined segment query embeddings against high-res F_pixel producing unified semantic/instance/panoptic masks. Configured on Mask2Former / OneFormer (D=256).",
        "formula": "Mask_k = MaskMLP(Q_L) . F_pixel; Class_k = Linear(Q_L)",
        "intuition": "Transforms activations along PANOPTIC HEAD inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      }
    }
  }
})
