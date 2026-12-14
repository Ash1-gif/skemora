import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/owlvit-base-patch32",
  "archKey": "google_owlvit_base_patch32_arch",
  "family": "vision",
  "subfamilyId": "vision.open_vocab_detection",
  "priority": "P2",
  "displayName": "OWL-ViT",
  "paperOrFamily": "google - Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)",
  "summary": "OWL-ViT (google/owlvit-base-patch32) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via OwlViTForObjectDetection (12 layers, D=512; 135,582 HF downloads).",
  "mechanisms": [
    "OwlViTForObjectDetection backbone (owlvit)",
    "12 layers with D=512, 8 heads",
    "Subfamily family grammar: Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)"
  ],
  "defaultDims": {
    "hidden": 512,
    "layers": 12,
    "heads": 8,
    "intermediate": 2048,
    "vocab": 49408,
    "contextLength": 16,
    "resolution": "768x768"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "768x768"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 8 heads",
        "detail": "D=512 - OwlViTForObjectDetection"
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
            "sublabel": "D=512",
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
            "sublabel": "D=512",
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
    "focusLabel": "OWL-ViT Tensor Flow",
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
    "tourTitle": "OWL-ViT Live Walkthrough",
    "focusSummary": "Traces OWL-ViT across Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) (12 layers, D=512).",
    "stageNarrations": {
      "ovd_vis": {
        "headline": "OWL-ViT: Multi-Scale Vision Encoder & Spatial Features",
        "summary": "Extracts dense visual region embeddings across scales. Configured on OWL-ViT (D=512).",
        "formula": "F_img = Backbone_ViT_Swin(I)",
        "intuition": "Transforms activations along VISION ENC inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      },
      "ovd_txt": {
        "headline": "OWL-ViT: Text Prompt Class Phrase Encoder (CLIP/BERT)",
        "summary": "Encodes open-vocabulary object category phrases into semantic queries. Configured on OWL-ViT (D=512).",
        "formula": "F_txt = TextEncoder(category_prompt_tokens)",
        "intuition": "Transforms activations along TEXT ENC inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      },
      "ovd_fuse": {
        "headline": "OWL-ViT: Bi-Directional Vision-Text Grounding Fusion",
        "summary": "Early bi-directional image-text cross-attention aligns detected object queries with open-vocabulary text tokens. Configured on OWL-ViT (D=512).",
        "formula": "Q_grounded = CrossAttn(VisQueries, F_txt)",
        "intuition": "Transforms activations along VL FUSE inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      },
      "ovd_head": {
        "headline": "OWL-ViT: Contrastive Text-Region Logits & Box Head",
        "summary": "Scores candidate boxes via dot product similarity against open-vocabulary text phrases. Configured on OWL-ViT (D=512).",
        "formula": "score = Q_obj . F_txt^T; box = MLP(Q_obj)",
        "intuition": "Transforms activations along CONTRAST BOX inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      }
    }
  }
})
