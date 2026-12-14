import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "lion-ai/MedImageInsights",
  "archKey": "lion_ai_medimageinsights_arch",
  "family": "medical",
  "subfamilyId": "medical.radiology_vision_language",
  "priority": "P5",
  "displayName": "MedImageInsight",
  "paperOrFamily": "lion-ai - Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)",
  "summary": "MedImageInsight (lion-ai/MedImageInsights) implements Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent) via Biomedical Contrastive & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Biomedical Contrastive & backbone (radiology_vision_language)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)"
  ],
  "diagram2d": {
    "inputLabel": "2D X-ray, 3D CT/MRI volumes, WSI tiles, or EHR timelines",
    "outputLabel": "Diagnostic logits, 3D organ masks, reports, or hazard curves",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Biomedical Contrastive &"
      }
    ],
    "rightCallouts": [
      {
        "title": "Biomedical Contrastive &",
        "detail": "Biomedical Contrastive &"
      }
    ],
    "stageOverrides": {
      "rvl_fuse": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Cross-Modal Grounded Radiology Transformer / Causal Decoder",
            "sublabel": "[B, S, D]",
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
    "focusLabel": "MedImageInsight Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "rvl_img",
        "archetype": "vision_vit"
      },
      {
        "stageId": "rvl_txt",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "rvl_fuse",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "rvl_align",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "MedImageInsight Live Walkthrough",
    "focusSummary": "Traces MedImageInsight across Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "rvl_img": {
        "headline": "MedImageInsight: Medical Vision Tower (BiomedCLIP / CheXagent ViT) + Proj",
        "summary": "Extracts fine diagnostic radiology cues from radiographs, CT slices, or microscopy into VLM space. Configured on MedImageInsight (multi-stage latent tensor pipeline).",
        "formula": "V_med = MedicalProjector(MedicalViT(Xray_or_CT))",
        "intuition": "Transforms activations along MEDICAL VISION VIT inside Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)."
      },
      "rvl_txt": {
        "headline": "MedImageInsight: Clinical Indication, Prior Study & Terminology Prompt Stem",
        "summary": "Tokenizes structured radiology terminology, patient age/reason for exam, and clinical questions. Configured on MedImageInsight (multi-stage latent tensor pipeline).",
        "formula": "T_med = ClinicalTextEmbed(Indication + PriorHistory + Questions)",
        "intuition": "Transforms activations along CLINICAL PROMPT inside Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)."
      },
      "rvl_fuse": {
        "headline": "MedImageInsight: Cross-Modal Grounded Radiology Transformer / Causal Decoder",
        "summary": "Aligns localized radiographic anomalies directly with clinical FINDINGS and IMPRESSION wording. Configured on MedImageInsight (multi-stage latent tensor pipeline).",
        "formula": "H_rad = ClinicalVLM(V_med, T_med) [Or Contrastive Similarity Score]",
        "intuition": "Transforms activations along CLINICAL VLM FUSE inside Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)."
      },
      "rvl_align": {
        "headline": "MedImageInsight: Grounded Findings / Structured Report & Contrastive Retrieval Head",
        "summary": "Generates structured radiology impressions, answers clinician queries, or highlights findings bounding boxes. Configured on MedImageInsight (multi-stage latent tensor pipeline).",
        "formula": "Report = LM_Head(H_rad); BBoxes = GroundingHead(H_rad)",
        "intuition": "Transforms activations along REPORT / GROUND HEAD inside Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)."
      }
    }
  }
})
