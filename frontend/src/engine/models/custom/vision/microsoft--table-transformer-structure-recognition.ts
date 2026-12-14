import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/table-transformer-structure-recognition",
  "archKey": "microsoft_table_transformer_structure_recognition_arch",
  "family": "vision",
  "subfamilyId": "vision.object_detection_set",
  "priority": "P1",
  "displayName": "Table Transformer Structure Recognition",
  "paperOrFamily": "microsoft - Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)",
  "summary": "Table Transformer Structure Recognition (microsoft/table-transformer-structure-recognition) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via TableTransformerForObjectDetection (6 layers, D=256; 1,135,513 HF downloads).",
  "mechanisms": [
    "TableTransformerForObjectDetection backbone (table-transformer)",
    "6 layers with D=256, 8 heads",
    "Subfamily family grammar: Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)"
  ],
  "defaultDims": {
    "hidden": 256,
    "layers": 6,
    "heads": 8,
    "intermediate": 2048,
    "contextLength": 1024
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,024 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "6 layers / 8 heads",
        "detail": "D=256 - TableTransformerForObjectDetection"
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
    "focusLabel": "Table Transformer Structure Recognition Tensor Flow",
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
    "tourTitle": "Table Transformer Structure Recognition Live Walkthrough",
    "focusSummary": "Traces Table Transformer Structure Recognition across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (6 layers, D=256).",
    "stageNarrations": {
      "detr_bb": {
        "headline": "Table Transformer Structure Recognition: Multi-Scale Vision Backbone + FPN Neck",
        "summary": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on Table Transformer Structure Recognition (D=256).",
        "formula": "F_ms = FPN(Backbone(I))",
        "intuition": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_enc": {
        "headline": "Table Transformer Structure Recognition: Multi-Scale Deformable / AIFI Encoder",
        "summary": "Attends across sparse learned deformable sampling offsets across multi-scale maps to gather context. Configured on Table Transformer Structure Recognition (D=256).",
        "formula": "H_enc = DeformableSelfAttn(F_ms + SinePos2D)",
        "intuition": "Transforms activations along ENC ATTN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_dec": {
        "headline": "Table Transformer Structure Recognition: Learnable Object Queries Cross-Attention Decoder",
        "summary": "N=100-300 learnable object query slots cross-attend to encoded image scales to localize distinct instances. Configured on Table Transformer Structure Recognition (D=256).",
        "formula": "Q_obj = CrossAttn(SelfAttn(Q_obj), H_enc)",
        "intuition": "Transforms activations along OBJECT QUERIES inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      },
      "detr_head": {
        "headline": "Table Transformer Structure Recognition: Bipartite Class & BBox Regression FFN Heads",
        "summary": "Predicts direct normalized (cx, cy, w, h) bounding boxes and class scores in one parallel pass without NMS. Configured on Table Transformer Structure Recognition (D=256).",
        "formula": "bbox = Sigmoid(MLP_box(Q_obj)); cls = Linear(Q_obj)",
        "intuition": "Transforms activations along BOX + CLASS inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE)."
      }
    }
  }
})
