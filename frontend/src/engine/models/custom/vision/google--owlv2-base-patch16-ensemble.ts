import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/owlv2-base-patch16-ensemble",
  "archKey": "google_owlv2_base_patch16_ensemble_arch",
  "family": "vision",
  "subfamilyId": "vision.open_vocab_detection",
  "priority": "P1",
  "displayName": "OWLv2",
  "paperOrFamily": "google - Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)",
  "summary": "OWLv2 (google/owlv2-base-patch16-ensemble) implements Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) via Owlv2ForObjectDetection (4 architectural stages, multi-stage latent tensor pipeline; 1,204,555 HF downloads).",
  "mechanisms": [
    "Owlv2ForObjectDetection backbone (owlv2)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)"
  ],
  "defaultDims": {
    "resolution": "960x960"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "960x960"
      }
    ],
    "rightCallouts": [
      {
        "title": "Open-Vocabulary Grounding",
        "detail": "Owlv2ForObjectDetection"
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
            "sublabel": "[B, Sum(H_s*W_s), D]",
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
            "sublabel": "[B, N_q, D]",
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
    "focusLabel": "OWLv2 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "ovd_vis",
        "archetype": "vision_vit"
      },
      {
        "stageId": "ovd_txt",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "ovd_fuse",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "ovd_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "OWLv2 Live Walkthrough",
    "focusSummary": "Traces OWLv2 across Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "ovd_vis": {
        "headline": "OWLv2: Multi-Scale Vision Encoder & Spatial Features",
        "summary": "Extracts dense visual region embeddings across scales. Configured on OWLv2 (multi-stage latent tensor pipeline).",
        "formula": "F_img = Backbone_ViT_Swin(I)",
        "intuition": "Transforms activations along VISION ENC inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      },
      "ovd_txt": {
        "headline": "OWLv2: Text Prompt Class Phrase Encoder (CLIP/BERT)",
        "summary": "Encodes open-vocabulary object category phrases into semantic queries. Configured on OWLv2 (multi-stage latent tensor pipeline).",
        "formula": "F_txt = TextEncoder(category_prompt_tokens)",
        "intuition": "Transforms activations along TEXT ENC inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      },
      "ovd_fuse": {
        "headline": "OWLv2: Bi-Directional Vision-Text Grounding Fusion",
        "summary": "Early bi-directional image-text cross-attention aligns detected object queries with open-vocabulary text tokens. Configured on OWLv2 (multi-stage latent tensor pipeline).",
        "formula": "Q_grounded = CrossAttn(VisQueries, F_txt)",
        "intuition": "Transforms activations along VL FUSE inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      },
      "ovd_head": {
        "headline": "OWLv2: Contrastive Text-Region Logits & Box Head",
        "summary": "Scores candidate boxes via dot product similarity against open-vocabulary text phrases. Configured on OWLv2 (multi-stage latent tensor pipeline).",
        "formula": "score = Q_obj . F_txt^T; box = MLP(Q_obj)",
        "intuition": "Transforms activations along CONTRAST BOX inside Open-Vocabulary Grounding Detector (GroundingDINO / OWLv2)."
      }
    }
  }
})
