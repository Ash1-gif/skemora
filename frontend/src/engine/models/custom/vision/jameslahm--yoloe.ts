import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "jameslahm/yoloe",
  "archKey": "jameslahm_yoloe_arch",
  "family": "vision",
  "subfamilyId": "vision.object_detection_set",
  "priority": "P3",
  "displayName": "YOLOE",
  "paperOrFamily": "jameslahm - Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)",
  "summary": "YOLOE (jameslahm/yoloe) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 19,065 HF downloads).",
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
    "focusLabel": "YOLOE Tensor Flow",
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
    "tourTitle": "YOLOE Live Walkthrough",
    "focusSummary": "Traces YOLOE across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "detr_bb": {
        "headline": "YOLOE: Multi-Scale Vision Backbone + FPN Neck",
        "summary": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLOE (multi-stage latent tensor pipeline).",
        "formula": "F_ms = FPN(Backbone(I))",
        "intuition": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_enc": {
        "headline": "YOLOE: Multi-Scale Deformable / AIFI Encoder",
        "summary": "Attends across sparse learned deformable sampling offsets across multi-scale maps to gather context. Configured on YOLOE (multi-stage latent tensor pipeline).",
        "formula": "H_enc = DeformableSelfAttn(F_ms + SinePos2D)",
        "intuition": "Transforms activations along ENC ATTN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_dec": {
        "headline": "YOLOE: Learnable Object Queries Cross-Attention Decoder",
        "summary": "N=100-300 learnable object query slots cross-attend to encoded image scales to localize distinct instances. Configured on YOLOE (multi-stage latent tensor pipeline).",
        "formula": "Q_obj = CrossAttn(SelfAttn(Q_obj), H_enc)",
        "intuition": "Transforms activations along OBJECT QUERIES inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_head": {
        "headline": "YOLOE: Bipartite Class & BBox Regression FFN Heads",
        "summary": "Predicts direct normalized (cx, cy, w, h) bounding boxes and class scores in one parallel pass without NMS. Configured on YOLOE (multi-stage latent tensor pipeline).",
        "formula": "bbox = Sigmoid(MLP_box(Q_obj)); cls = Linear(Q_obj)",
        "intuition": "Transforms activations along BOX + CLASS inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      }
    }
  }
})
