import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "StanfordAIMI/CheXagent-8b",
  "archKey": "stanfordaimi_chexagent_8b_arch",
  "family": "medical",
  "subfamilyId": "medical.radiology_vision_language",
  "priority": "P5",
  "displayName": "CheXagent-8b",
  "paperOrFamily": "StanfordAIMI - Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)",
  "summary": "CheXagent-8b (StanfordAIMI/CheXagent-8b) implements Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent) via CheXagentForConditionalGeneration (32 layers, D=4096; 1,999 HF downloads).",
  "mechanisms": [
    "CheXagentForConditionalGeneration backbone (chexagent)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 32000,
    "contextLength": 32768,
    "resolution": "448x448"
  },
  "diagram2d": {
    "inputLabel": "2D X-ray, 3D CT/MRI volumes, WSI tiles, or EHR timelines",
    "outputLabel": "Diagnostic logits, 3D organ masks, reports, or hazard curves",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "448x448"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - CheXagentForConditionalGeneration"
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
            "sublabel": "D=4096",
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
    "focusLabel": "CheXagent-8b Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "rvl_img",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "rvl_txt",
        "archetype": "prompt_enc",
        "headCount": 32
      },
      {
        "stageId": "rvl_fuse",
        "archetype": "cross_attn_cond",
        "headCount": 32
      },
      {
        "stageId": "rvl_align",
        "archetype": "vision_vit",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "CheXagent-8b Live Walkthrough",
    "focusSummary": "Traces CheXagent-8b across Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent) (32 layers, D=4096).",
    "stageNarrations": {
      "rvl_img": {
        "headline": "CheXagent-8b: Medical Vision Tower (BiomedCLIP / CheXagent ViT) + Proj",
        "summary": "Extracts fine diagnostic radiology cues from radiographs, CT slices, or microscopy into VLM space. Configured on CheXagent-8b (D=4096).",
        "formula": "V_med = MedicalProjector(MedicalViT(Xray_or_CT))",
        "intuition": "Transforms activations along MEDICAL VISION VIT inside Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)."
      },
      "rvl_txt": {
        "headline": "CheXagent-8b: Clinical Indication, Prior Study & Terminology Prompt Stem",
        "summary": "Tokenizes structured radiology terminology, patient age/reason for exam, and clinical questions. Configured on CheXagent-8b (D=4096).",
        "formula": "T_med = ClinicalTextEmbed(Indication + PriorHistory + Questions)",
        "intuition": "Transforms activations along CLINICAL PROMPT inside Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)."
      },
      "rvl_fuse": {
        "headline": "CheXagent-8b: Cross-Modal Grounded Radiology Transformer / Causal Decoder",
        "summary": "Aligns localized radiographic anomalies directly with clinical FINDINGS and IMPRESSION wording. Configured on CheXagent-8b (D=4096).",
        "formula": "H_rad = ClinicalVLM(V_med, T_med) [Or Contrastive Similarity Score]",
        "intuition": "Transforms activations along CLINICAL VLM FUSE inside Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)."
      },
      "rvl_align": {
        "headline": "CheXagent-8b: Grounded Findings / Structured Report & Contrastive Retrieval Head",
        "summary": "Generates structured radiology impressions, answers clinician queries, or highlights findings bounding boxes. Configured on CheXagent-8b (D=4096).",
        "formula": "Report = LM_Head(H_rad); BBoxes = GroundingHead(H_rad)",
        "intuition": "Transforms activations along REPORT / GROUND HEAD inside Biomedical Contrastive & Radiology Report VLM (MedCLIP / BioViL / CheXagent)."
      }
    }
  }
})
