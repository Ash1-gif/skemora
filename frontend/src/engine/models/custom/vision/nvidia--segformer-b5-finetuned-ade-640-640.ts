import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/segformer-b5-finetuned-ade-640-640",
  "archKey": "nvidia_segformer_b5_finetuned_ade_640_640_arch",
  "family": "vision",
  "subfamilyId": "vision.dense_segmentation",
  "priority": "P3",
  "displayName": "segformer-b5-finetuned-ade-640-640",
  "paperOrFamily": "nvidia - Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)",
  "summary": "segformer-b5-finetuned-ade-640-640 (nvidia/segformer-b5-finetuned-ade-640-640) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via SegformerForSemanticSegmentation (4 architectural stages, multi-stage latent tensor pipeline; 63,208 HF downloads).",
  "mechanisms": [
    "SegformerForSemanticSegmentation backbone (segformer)",
    "4 architectural stages with multi-stage latent tensor pipeline, 1 heads",
    "Subfamily family grammar: Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)"
  ],
  "defaultDims": {
    "heads": 1,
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
        "title": "Universal / 1 heads",
        "detail": "multi-stage latent tensor pipeline - SegformerForSemanticSegmentation"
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
    "focusLabel": "segformer-b5-finetuned-ade-640-640 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "m2f_bb",
        "archetype": "vision_vit",
        "headCount": 1
      },
      {
        "stageId": "m2f_px",
        "archetype": "unet_pyramid",
        "headCount": 1
      },
      {
        "stageId": "m2f_dec",
        "archetype": "cross_attn_cond",
        "headCount": 1
      },
      {
        "stageId": "m2f_head",
        "archetype": "vision_vit",
        "headCount": 1
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "segformer-b5-finetuned-ade-640-640 Live Walkthrough",
    "focusSummary": "Traces segformer-b5-finetuned-ade-640-640 across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "m2f_bb": {
        "headline": "segformer-b5-finetuned-ade-640-640: Hierarchical Vision Backbone (Swin / ConvNeXt)",
        "summary": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on segformer-b5-finetuned-ade-640-640 (multi-stage latent tensor pipeline).",
        "formula": "F_1..4 = HierarchicalBackbone(I)",
        "intuition": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      },
      "m2f_px": {
        "headline": "segformer-b5-finetuned-ade-640-640: Multi-Scale Pixel FPN / Deformable Decoder",
        "summary": "Upsamples and fuses pyramid scales via deformable attention into crisp 1/4-resolution per-pixel embeddings F_pixel. Configured on segformer-b5-finetuned-ade-640-640 (multi-stage latent tensor pipeline).",
        "formula": "F_pixel = MultiScaleFPN_Upsample(F_1..4)",
        "intuition": "Transforms activations along PIXEL DECODER inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      },
      "m2f_dec": {
        "headline": "segformer-b5-finetuned-ade-640-640: Masked-Attention Transformer Query Decoder",
        "summary": "Restricts cross-attention strictly inside predicted foreground mask regions from layer l-1 for sharp panoptic/instance boundaries. Configured on segformer-b5-finetuned-ade-640-640 (multi-stage latent tensor pipeline).",
        "formula": "Q_l = CrossAttn(Q_{l-1}, F_ms, attn_mask = M_{l-1} < 0.5)",
        "intuition": "Transforms activations along MASKED X-ATTN inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      },
      "m2f_head": {
        "headline": "segformer-b5-finetuned-ade-640-640: Universal Class + Binary Mask Dot-Product Head",
        "summary": "Multiplies refined segment query embeddings against high-res F_pixel producing unified semantic/instance/panoptic masks. Configured on segformer-b5-finetuned-ade-640-640 (multi-stage latent tensor pipeline).",
        "formula": "Mask_k = MaskMLP(Q_L) . F_pixel; Class_k = Linear(Q_L)",
        "intuition": "Transforms activations along PANOPTIC HEAD inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer)."
      }
    }
  }
})
