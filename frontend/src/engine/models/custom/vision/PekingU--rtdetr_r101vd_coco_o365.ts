import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "PekingU/rtdetr_r101vd_coco_o365",
  "archKey": "pekingu_rtdetr_r101vd_coco_o365_arch",
  "family": "vision",
  "subfamilyId": "vision.object_detection_set",
  "priority": "P1",
  "displayName": "RT-DETR R101",
  "paperOrFamily": "PekingU - Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)",
  "summary": "RT-DETR R101 (PekingU/rtdetr_r101vd_coco_o365) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via RTDetrForObjectDetection (1 layers, D=256; 961,425 HF downloads).",
  "mechanisms": [
    "RTDetrForObjectDetection backbone (rt_detr)",
    "1 layers with D=256, 8 heads",
    "Subfamily family grammar: Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)"
  ],
  "defaultDims": {
    "hidden": 256,
    "layers": 1,
    "heads": 8,
    "intermediate": 2048
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "RTDetrForObjectDetection"
      }
    ],
    "rightCallouts": [
      {
        "title": "1 layers / 8 heads",
        "detail": "D=256 - RTDetrForObjectDetection"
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
            "sublabel": "D=256",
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
    "focusLabel": "RT-DETR R101 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "detr_bb",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "detr_enc",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "detr_dec",
        "archetype": "cross_attn_cond",
        "headCount": 8
      },
      {
        "stageId": "detr_head",
        "archetype": "vision_vit",
        "headCount": 8
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "RT-DETR R101 Live Walkthrough",
    "focusSummary": "Traces RT-DETR R101 across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (1 layers, D=256).",
    "stageNarrations": {
      "detr_bb": {
        "headline": "RT-DETR R101: Multi-Scale Vision Backbone + FPN Neck",
        "summary": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on RT-DETR R101 (D=256).",
        "formula": "F_ms = FPN(Backbone(I))",
        "intuition": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_enc": {
        "headline": "RT-DETR R101: Multi-Scale Deformable / AIFI Encoder",
        "summary": "Attends across sparse learned deformable sampling offsets across multi-scale maps to gather context. Configured on RT-DETR R101 (D=256).",
        "formula": "H_enc = DeformableSelfAttn(F_ms + SinePos2D)",
        "intuition": "Transforms activations along ENC ATTN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_dec": {
        "headline": "RT-DETR R101: Learnable Object Queries Cross-Attention Decoder",
        "summary": "N=100-300 learnable object query slots cross-attend to encoded image scales to localize distinct instances. Configured on RT-DETR R101 (D=256).",
        "formula": "Q_obj = CrossAttn(SelfAttn(Q_obj), H_enc)",
        "intuition": "Transforms activations along OBJECT QUERIES inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_head": {
        "headline": "RT-DETR R101: Bipartite Class & BBox Regression FFN Heads",
        "summary": "Predicts direct normalized (cx, cy, w, h) bounding boxes and class scores in one parallel pass without NMS. Configured on RT-DETR R101 (D=256).",
        "formula": "bbox = Sigmoid(MLP_box(Q_obj)); cls = Linear(Q_obj)",
        "intuition": "Transforms activations along BOX + CLASS inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      }
    }
  }
})
