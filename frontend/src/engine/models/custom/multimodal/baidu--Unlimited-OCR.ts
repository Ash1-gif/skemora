import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "baidu/Unlimited-OCR",
  "archKey": "baidu_unlimited_ocr_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.multi_vision_backbone",
  "priority": "P1",
  "displayName": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower)",
  "paperOrFamily": "baidu - Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)",
  "summary": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) (baidu/Unlimited-OCR) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via UnlimitedOCRForCausalLM (12 layers, D=1280; 3,907,073 HF downloads).",
  "mechanisms": [
    "UnlimitedOCRForCausalLM backbone (unlimited_ocr)",
    "12 layers with D=1280, 10 heads",
    "Subfamily family grammar: Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)",
    "Mixture-of-Experts routing (6/64 experts active)"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 12,
    "heads": 10,
    "kvHeads": 10,
    "intermediate": 6848,
    "vocab": 129280,
    "contextLength": 32768,
    "experts": 64,
    "activeExperts": 6,
    "resolution": "1024x1024"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "1024x1024"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 10 heads (10 KV)",
        "detail": "D=1280 - UnlimitedOCRForCausalLM"
      }
    ],
    "stageOverrides": {
      "mv_sem": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Semantic ViT Tower (SigLIP / CLIP High-Level Semantics)",
            "sublabel": "D=1280",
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
      "mv_fuse": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Cross-Tower Feature Concatenation & Causal LLM Decoder",
            "sublabel": "D=1280",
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
    "focusLabel": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "mv_sem",
        "archetype": "transformer_gqa",
        "headCount": 10
      },
      {
        "stageId": "mv_det",
        "archetype": "vision_vit",
        "headCount": 10
      },
      {
        "stageId": "mv_fuse",
        "archetype": "transformer_gqa",
        "headCount": 10
      },
      {
        "stageId": "mv_head",
        "archetype": "vision_vit",
        "headCount": 10
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) Live Walkthrough",
    "focusSummary": "Traces Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) across Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) (12 layers, D=1280).",
    "stageNarrations": {
      "mv_sem": {
        "headline": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower): Semantic ViT Tower (SigLIP / CLIP High-Level Semantics)",
        "summary": "Extracts global object semantics, OCR concepts, and world-knowledge alignment from coarse visual patches. Configured on Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) (D=1280).",
        "formula": "F_sem = SigLIP_ViT(Resize_384(I))",
        "intuition": "Transforms activations along SEMANTIC VIT inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      },
      "mv_det": {
        "headline": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower): High-Res Local Vision Tower (SAM-ViT / ConvNeXt)",
        "summary": "Captures dense fine-grained edge detail, small text, and dense charts at 1024px+ without blurring details. Configured on Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) (D=1280).",
        "formula": "F_det = HighResBackbone(Image_1024)",
        "intuition": "Transforms activations along HIGH-RES DETAIL inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      },
      "mv_fuse": {
        "headline": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower): Cross-Tower Feature Concatenation & Causal LLM Decoder",
        "summary": "Projects and concatenates channel-aligned dual vision features into one compact visual token sequence for causal LLM reasoning. Configured on Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) (D=1280).",
        "formula": "H = LLM(Concat(Proj([F_sem ; F_det]), E_txt))",
        "intuition": "Transforms activations along TOWER FUSION LLM inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      },
      "mv_head": {
        "headline": "Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower): Multimodal OCR & Fine-Detail LM Head",
        "summary": "Generates fine-grained OCR transcriptions, chart parses, and grounded spatial descriptions. Configured on Unlimited-OCR / DeepSeek-OCR (Dual Vision Tower) (D=1280).",
        "formula": "logits = RMSNorm(H) * W_lm",
        "intuition": "Transforms activations along OUTPUT HEAD inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      }
    }
  }
})
