import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "hustvl/yolos-small",
  "archKey": "hustvl_yolos_small_arch",
  "family": "vision",
  "subfamilyId": "vision.object_detection_set",
  "priority": "P1",
  "displayName": "YOLOS Small",
  "paperOrFamily": "hustvl - Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)",
  "summary": "YOLOS Small (hustvl/yolos-small) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via YolosForObjectDetection (12 layers, D=384; 760,799 HF downloads).",
  "mechanisms": [
    "YolosForObjectDetection backbone (yolos)",
    "12 layers with D=384, 6 heads",
    "Subfamily family grammar: Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)"
  ],
  "defaultDims": {
    "hidden": 384,
    "layers": 12,
    "heads": 6,
    "intermediate": 1536,
    "resolution": "512x512"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "512x512"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 6 heads",
        "detail": "D=384 - YolosForObjectDetection"
      }
    ],
    "stageOverrides": {
      "detr_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Multi-Scale Deformable / AIFI Encoder",
            "sublabel": "D=384",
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
      "detr_dec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Learnable Object Queries Cross-Attention Decoder",
            "sublabel": "D=384",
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
    "focusLabel": "YOLOS Small Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "detr_bb",
        "archetype": "vision_vit",
        "headCount": 6
      },
      {
        "stageId": "detr_enc",
        "archetype": "vision_vit",
        "headCount": 6
      },
      {
        "stageId": "detr_dec",
        "archetype": "cross_attn_cond",
        "headCount": 6
      },
      {
        "stageId": "detr_head",
        "archetype": "vision_vit",
        "headCount": 6
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "YOLOS Small Live Walkthrough",
    "focusSummary": "Traces YOLOS Small across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (12 layers, D=384).",
    "stageNarrations": {
      "detr_bb": {
        "headline": "YOLOS Small: Multi-Scale Vision Backbone + FPN Neck",
        "summary": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLOS Small (D=384).",
        "formula": "F_ms = FPN(Backbone(I))",
        "intuition": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_enc": {
        "headline": "YOLOS Small: Multi-Scale Deformable / AIFI Encoder",
        "summary": "Attends across sparse learned deformable sampling offsets across multi-scale maps to gather context. Configured on YOLOS Small (D=384).",
        "formula": "H_enc = DeformableSelfAttn(F_ms + SinePos2D)",
        "intuition": "Transforms activations along ENC ATTN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_dec": {
        "headline": "YOLOS Small: Learnable Object Queries Cross-Attention Decoder",
        "summary": "N=100-300 learnable object query slots cross-attend to encoded image scales to localize distinct instances. Configured on YOLOS Small (D=384).",
        "formula": "Q_obj = CrossAttn(SelfAttn(Q_obj), H_enc)",
        "intuition": "Transforms activations along OBJECT QUERIES inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_head": {
        "headline": "YOLOS Small: Bipartite Class & BBox Regression FFN Heads",
        "summary": "Predicts direct normalized (cx, cy, w, h) bounding boxes and class scores in one parallel pass without NMS. Configured on YOLOS Small (D=384).",
        "formula": "bbox = Sigmoid(MLP_box(Q_obj)); cls = Linear(Q_obj)",
        "intuition": "Transforms activations along BOX + CLASS inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      }
    }
  }
})
