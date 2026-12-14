import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Ultralytics/YOLOv5",
  "archKey": "ultralytics_yolov5_arch",
  "family": "vision",
  "subfamilyId": "vision.object_detection_set",
  "priority": "P4",
  "displayName": "YOLOv5",
  "paperOrFamily": "Ultralytics - Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)",
  "summary": "YOLOv5 (Ultralytics/YOLOv5) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 3,486 HF downloads).",
  "mechanisms": [
    "Set-Prediction Object Detector backbone (object_detection_set)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Set-Prediction Object Detector"
      }
    ],
    "rightCallouts": [
      {
        "title": "Set-Prediction Object",
        "detail": "Set-Prediction Object Detector"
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
            "sublabel": "[B, Sum(H_s*W_s), 256]",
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
    "focusLabel": "YOLOv5 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "detr_bb",
        "archetype": "vision_vit"
      },
      {
        "stageId": "detr_enc",
        "archetype": "vision_vit"
      },
      {
        "stageId": "detr_dec",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "detr_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "YOLOv5 Live Walkthrough",
    "focusSummary": "Traces YOLOv5 across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "detr_bb": {
        "headline": "YOLOv5: Multi-Scale Vision Backbone + FPN Neck",
        "summary": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLOv5 (multi-stage latent tensor pipeline).",
        "formula": "F_ms = FPN(Backbone(I))",
        "intuition": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_enc": {
        "headline": "YOLOv5: Multi-Scale Deformable / AIFI Encoder",
        "summary": "Attends across sparse learned deformable sampling offsets across multi-scale maps to gather context. Configured on YOLOv5 (multi-stage latent tensor pipeline).",
        "formula": "H_enc = DeformableSelfAttn(F_ms + SinePos2D)",
        "intuition": "Transforms activations along ENC ATTN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_dec": {
        "headline": "YOLOv5: Learnable Object Queries Cross-Attention Decoder",
        "summary": "N=100-300 learnable object query slots cross-attend to encoded image scales to localize distinct instances. Configured on YOLOv5 (multi-stage latent tensor pipeline).",
        "formula": "Q_obj = CrossAttn(SelfAttn(Q_obj), H_enc)",
        "intuition": "Transforms activations along OBJECT QUERIES inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_head": {
        "headline": "YOLOv5: Bipartite Class & BBox Regression FFN Heads",
        "summary": "Predicts direct normalized (cx, cy, w, h) bounding boxes and class scores in one parallel pass without NMS. Configured on YOLOv5 (multi-stage latent tensor pipeline).",
        "formula": "bbox = Sigmoid(MLP_box(Q_obj)); cls = Linear(Q_obj)",
        "intuition": "Transforms activations along BOX + CLASS inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      }
    }
  }
})
