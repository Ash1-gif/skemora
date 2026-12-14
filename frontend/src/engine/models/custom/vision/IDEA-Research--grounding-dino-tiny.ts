import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "IDEA-Research/grounding-dino-tiny",
  "archKey": "idea_research_grounding_dino_tiny_arch",
  "family": "vision",
  "subfamilyId": "vision.open_vocab_detection",
  "priority": "P2",
  "displayName": "grounding-dino-tiny",
  "paperOrFamily": "IDEA-Research - Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)",
  "summary": "grounding-dino-tiny (IDEA-Research/grounding-dino-tiny) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via GroundingDinoForObjectDetection (6 layers, D=256; 635,987 HF downloads).",
  "mechanisms": [
    "GroundingDinoForObjectDetection backbone (grounding-dino)",
    "6 layers with D=256, 8 heads",
    "Subfamily family grammar: Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)"
  ],
  "defaultDims": {
    "hidden": 256,
    "layers": 6,
    "heads": 8,
    "intermediate": 2048
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "GroundingDinoForObjectDetection"
      }
    ],
    "rightCallouts": [
      {
        "title": "6 layers / 8 heads",
        "detail": "D=256 - GroundingDinoForObjectDetection"
      }
    ],
    "stageOverrides": {
      "ovd_vis": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Multi-Scale Vision Encoder & Spatial Features",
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
      "ovd_fuse": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Bi-Directional Vision-Text Grounding Fusion",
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
    "focusLabel": "grounding-dino-tiny Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "ovd_vis",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "ovd_txt",
        "archetype": "prompt_enc",
        "headCount": 8
      },
      {
        "stageId": "ovd_fuse",
        "archetype": "cross_attn_cond",
        "headCount": 8
      },
      {
        "stageId": "ovd_head",
        "archetype": "vision_vit",
        "headCount": 8
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "grounding-dino-tiny Live Walkthrough",
    "focusSummary": "Traces grounding-dino-tiny across Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) (6 layers, D=256).",
    "stageNarrations": {
      "ovd_vis": {
        "headline": "grounding-dino-tiny: Multi-Scale Vision Encoder & Spatial Features",
        "summary": "Extracts dense visual region embeddings across scales. Configured on grounding-dino-tiny (D=256).",
        "formula": "F_img = Backbone_ViT_Swin(I)",
        "intuition": "Transforms activations along VISION ENC inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      },
      "ovd_txt": {
        "headline": "grounding-dino-tiny: Text Prompt Class Phrase Encoder (CLIP/BERT)",
        "summary": "Encodes open-vocabulary object category phrases into semantic queries. Configured on grounding-dino-tiny (D=256).",
        "formula": "F_txt = TextEncoder(category_prompt_tokens)",
        "intuition": "Transforms activations along TEXT ENC inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      },
      "ovd_fuse": {
        "headline": "grounding-dino-tiny: Bi-Directional Vision-Text Grounding Fusion",
        "summary": "Early bi-directional image-text cross-attention aligns detected object queries with open-vocabulary text tokens. Configured on grounding-dino-tiny (D=256).",
        "formula": "Q_grounded = CrossAttn(VisQueries, F_txt)",
        "intuition": "Transforms activations along VL FUSE inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      },
      "ovd_head": {
        "headline": "grounding-dino-tiny: Contrastive Text-Region Logits & Box Head",
        "summary": "Scores candidate boxes via dot product similarity against open-vocabulary text phrases. Configured on grounding-dino-tiny (D=256).",
        "formula": "score = Q_obj . F_txt^T; box = MLP(Q_obj)",
        "intuition": "Transforms activations along CONTRAST BOX inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      }
    }
  }
})
