import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "PaddlePaddle/PP-DocLayoutV3_safetensors",
  "archKey": "paddlepaddle_pp_doclayoutv3_safetensors_arch",
  "family": "vision",
  "subfamilyId": "vision.ocr_pipeline_models",
  "priority": "P2",
  "displayName": "PP-DocLayout V3 (Document Layout Analysis)",
  "paperOrFamily": "PaddlePaddle - Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout)",
  "summary": "PP-DocLayout V3 (Document Layout Analysis) (PaddlePaddle/PP-DocLayoutV3_safetensors) implements Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout) via PPDocLayoutV3ForObjectDetection (1 layers, D=256; 311,161 HF downloads).",
  "mechanisms": [
    "PPDocLayoutV3ForObjectDetection backbone (pp_doclayout_v3)",
    "1 layers with D=256, 8 heads",
    "Subfamily family grammar: Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout)"
  ],
  "defaultDims": {
    "hidden": 256,
    "layers": 1,
    "heads": 8,
    "intermediate": 1024
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "PPDocLayoutV3ForObjectDetection"
      }
    ],
    "rightCallouts": [
      {
        "title": "1 layers / 8 heads",
        "detail": "D=256 - PPDocLayoutV3ForObjectDetection"
      }
    ],
    "stageOverrides": {
      "pocr_neck": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "CTCL / Transformer Feature Sequence & Layout FPN",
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
      }
    }
  },
  "atlas3d": {
    "focusLabel": "PP-DocLayout V3 (Document Layout Analysis) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "pocr_bb",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "pocr_neck",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "pocr_head",
        "archetype": "vision_vit",
        "headCount": 8
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "PP-DocLayout V3 (Document Layout Analysis) Live Walkthrough",
    "focusSummary": "Traces PP-DocLayout V3 (Document Layout Analysis) across Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout) (1 layers, D=256).",
    "stageNarrations": {
      "pocr_bb": {
        "headline": "PP-DocLayout V3 (Document Layout Analysis): Lightweight HGNetV2 / PP-LCNet Document Backbone",
        "summary": "Fast CPU/GPU document CNN extracting multi-scale line, formula, table, and layout glyph cues. Configured on PP-DocLayout V3 (Document Layout Analysis) (D=256).",
        "formula": "F_doc = LightweightConvStages(DewarpOrRawImg)",
        "intuition": "Transforms activations along DOC BACKBONE inside Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout)."
      },
      "pocr_neck": {
        "headline": "PP-DocLayout V3 (Document Layout Analysis): CTCL / Transformer Feature Sequence & Layout FPN",
        "summary": "Captures long horizontal text lines, bounding box relations, and mathematical symbol grouping. Configured on PP-DocLayout V3 (Document Layout Analysis) (D=256).",
        "formula": "H_seq = TransformerEncoder(FlattenH(FPN(F_doc)))",
        "intuition": "Transforms activations along SEQ + FPN NECK inside Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout)."
      },
      "pocr_head": {
        "headline": "PP-DocLayout V3 (Document Layout Analysis): CTC Character Decode / Table Structure / Layout Head",
        "summary": "Decodes recognized character strings, HTML table markup tokens, or 2D layout boxes cleanly. Configured on PP-DocLayout V3 (Document Layout Analysis) (D=256).",
        "formula": "chars = Argmax_CTC(H_seq); tree = SLANet(H_seq)",
        "intuition": "Transforms activations along OCR + TABLE inside Modular Document OCR & Layout Suite (PP-OCRv5 / DocLayout)."
      }
    }
  }
})
