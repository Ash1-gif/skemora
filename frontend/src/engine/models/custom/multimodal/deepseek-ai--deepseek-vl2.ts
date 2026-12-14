import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/deepseek-vl2",
  "archKey": "deepseek_ai_deepseek_vl2_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.multi_vision_backbone",
  "priority": "P5",
  "displayName": "DeepSeek-VL2",
  "paperOrFamily": "deepseek-ai - Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)",
  "summary": "DeepSeek-VL2 (deepseek-ai/deepseek-vl2) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via Dual/Multi-Vision Tower VLM (4 architectural stages, multi-stage latent tensor pipeline; 1,653 HF downloads).",
  "mechanisms": [
    "Dual/Multi-Vision Tower VLM backbone (deepseek_vl_v2)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Dual/Multi-Vision Tower VLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Dual/Multi-Vision Tower VLM",
        "detail": "Dual/Multi-Vision Tower VLM"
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
            "sublabel": "[B, N_sem, D_s]",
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
            "sublabel": "[B, S_vis+txt, D_llm]",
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
    "focusLabel": "DeepSeek-VL2 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "mv_sem",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "mv_det",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mv_fuse",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "mv_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "DeepSeek-VL2 Live Walkthrough",
    "focusSummary": "Traces DeepSeek-VL2 across Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "mv_sem": {
        "headline": "DeepSeek-VL2: Semantic ViT Tower (SigLIP / CLIP High-Level Semantics)",
        "summary": "Extracts global object semantics, OCR concepts, and world-knowledge alignment from coarse visual patches. Configured on DeepSeek-VL2 (multi-stage latent tensor pipeline).",
        "formula": "F_sem = SigLIP_ViT(Resize_384(I))",
        "intuition": "Transforms activations along SEMANTIC VIT inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      },
      "mv_det": {
        "headline": "DeepSeek-VL2: High-Res Local Vision Tower (SAM-ViT / ConvNeXt)",
        "summary": "Captures dense fine-grained edge detail, small text, and dense charts at 1024px+ without blurring details. Configured on DeepSeek-VL2 (multi-stage latent tensor pipeline).",
        "formula": "F_det = HighResBackbone(Image_1024)",
        "intuition": "Transforms activations along HIGH-RES DETAIL inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      },
      "mv_fuse": {
        "headline": "DeepSeek-VL2: Cross-Tower Feature Concatenation & Causal LLM Decoder",
        "summary": "Projects and concatenates channel-aligned dual vision features into one compact visual token sequence for causal LLM reasoning. Configured on DeepSeek-VL2 (multi-stage latent tensor pipeline).",
        "formula": "H = LLM(Concat(Proj([F_sem ; F_det]), E_txt))",
        "intuition": "Transforms activations along TOWER FUSION LLM inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      },
      "mv_head": {
        "headline": "DeepSeek-VL2: Multimodal OCR & Fine-Detail LM Head",
        "summary": "Generates fine-grained OCR transcriptions, chart parses, and grounded spatial descriptions. Configured on DeepSeek-VL2 (multi-stage latent tensor pipeline).",
        "formula": "logits = RMSNorm(H) * W_lm",
        "intuition": "Transforms activations along OUTPUT HEAD inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      }
    }
  }
})
