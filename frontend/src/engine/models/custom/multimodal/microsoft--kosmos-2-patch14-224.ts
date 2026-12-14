import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/kosmos-2-patch14-224",
  "archKey": "microsoft_kosmos_2_patch14_224_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.fusion_encoder_vl",
  "priority": "P4",
  "displayName": "Kosmos-2",
  "paperOrFamily": "microsoft - Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower)",
  "summary": "Kosmos-2 (microsoft/kosmos-2-patch14-224) implements Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower) via Kosmos2ForConditionalGeneration (24 layers, D=1024; 7,562 HF downloads).",
  "mechanisms": [
    "Kosmos2ForConditionalGeneration backbone (kosmos-2)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 65037,
    "contextLength": 2048,
    "resolution": "224x224"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "224x224"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - Kosmos2ForConditionalGeneration"
      }
    ],
    "stageOverrides": {
      "fvl_fuse": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Co-Attention / Merged Multimodal Fusion Encoder Stack",
            "sublabel": "D=1024",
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
    "focusLabel": "Kosmos-2 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "fvl_vis",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "fvl_txt",
        "archetype": "prompt_enc",
        "headCount": 16
      },
      {
        "stageId": "fvl_fuse",
        "archetype": "cross_attn_cond",
        "headCount": 16
      },
      {
        "stageId": "fvl_head",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Kosmos-2 Live Walkthrough",
    "focusSummary": "Traces Kosmos-2 across Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower) (24 layers, D=1024).",
    "stageNarrations": {
      "fvl_vis": {
        "headline": "Kosmos-2: Unimodal Vision ViT / Patch Feature Encoder",
        "summary": "Encodes raw RGB patches or ConvNeXt/ViT maps with visual modality type embeddings. Configured on Kosmos-2 (D=1024).",
        "formula": "H_v = VisualEncoder(ImagePatches)",
        "intuition": "Transforms activations along VISION ENCODER inside Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower)."
      },
      "fvl_txt": {
        "headline": "Kosmos-2: Unimodal Text Tokenizer & Early Text Encoder Stack",
        "summary": "Encodes text subwords through initial unimodal Transformer layers before cross-modal interaction. Configured on Kosmos-2 (D=1024).",
        "formula": "H_t = TextEncoder(TextTokens)",
        "intuition": "Transforms activations along TEXT ENCODER inside Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower)."
      },
      "fvl_fuse": {
        "headline": "Kosmos-2: Co-Attention / Merged Multimodal Fusion Encoder Stack",
        "summary": "Bidirectional cross-attention (ViLBERT/BridgeTower) or merged self-attention (FLAVA/ViLT) binds fine-grained visual regions to words. Configured on Kosmos-2 (D=1024).",
        "formula": "Z_vl = CoAttentionBridge(H_v, H_t)",
        "intuition": "Transforms activations along CO-ATTN FUSION inside Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower)."
      },
      "fvl_head": {
        "headline": "Kosmos-2: Multitask ITM / MLM / Grounded BBox Classification Head",
        "summary": "Predicts Image-Text Matching (ITM), Masked Language/Image modeling, or grounded visual span boxes. Configured on Kosmos-2 (D=1024).",
        "formula": "y = TaskHeads(Z_vl[CLS], Z_vl[spans])",
        "intuition": "Transforms activations along ITM / MLM HEAD inside Pre-LLM Co-Attention / Merged Vision-Language Encoder (FLAVA / ViLT / Kosmos-2 / BridgeTower)."
      }
    }
  }
})
