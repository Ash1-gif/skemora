import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nyu-visionx/cambrian-8b",
  "archKey": "nyu_visionx_cambrian_8b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.multi_vision_backbone",
  "priority": "P5",
  "displayName": "Cambrian-1 8B",
  "paperOrFamily": "nyu-visionx - Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)",
  "summary": "Cambrian-1 8B (nyu-visionx/cambrian-8b) implements Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) via CambrianLlamaForCausalLM (32 layers, D=4096; 156 HF downloads).",
  "mechanisms": [
    "CambrianLlamaForCausalLM backbone (cambrian_llama)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 128256,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - CambrianLlamaForCausalLM"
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
            "sublabel": "D=4096",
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
            "sublabel": "D=4096",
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
    "focusLabel": "Cambrian-1 8B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "mv_sem",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "mv_det",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "mv_fuse",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "mv_head",
        "archetype": "vision_vit",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Cambrian-1 8B Live Walkthrough",
    "focusSummary": "Traces Cambrian-1 8B across Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2) (32 layers, D=4096).",
    "stageNarrations": {
      "mv_sem": {
        "headline": "Cambrian-1 8B: Semantic ViT Tower (SigLIP / CLIP High-Level Semantics)",
        "summary": "Extracts global object semantics, OCR concepts, and world-knowledge alignment from coarse visual patches. Configured on Cambrian-1 8B (D=4096).",
        "formula": "F_sem = SigLIP_ViT(Resize_384(I))",
        "intuition": "Transforms activations along SEMANTIC VIT inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      },
      "mv_det": {
        "headline": "Cambrian-1 8B: High-Res Local Vision Tower (SAM-ViT / ConvNeXt)",
        "summary": "Captures dense fine-grained edge detail, small text, and dense charts at 1024px+ without blurring details. Configured on Cambrian-1 8B (D=4096).",
        "formula": "F_det = HighResBackbone(Image_1024)",
        "intuition": "Transforms activations along HIGH-RES DETAIL inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      },
      "mv_fuse": {
        "headline": "Cambrian-1 8B: Cross-Tower Feature Concatenation & Causal LLM Decoder",
        "summary": "Projects and concatenates channel-aligned dual vision features into one compact visual token sequence for causal LLM reasoning. Configured on Cambrian-1 8B (D=4096).",
        "formula": "H = LLM(Concat(Proj([F_sem ; F_det]), E_txt))",
        "intuition": "Transforms activations along TOWER FUSION LLM inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      },
      "mv_head": {
        "headline": "Cambrian-1 8B: Multimodal OCR & Fine-Detail LM Head",
        "summary": "Generates fine-grained OCR transcriptions, chart parses, and grounded spatial descriptions. Configured on Cambrian-1 8B (D=4096).",
        "formula": "logits = RMSNorm(H) * W_lm",
        "intuition": "Transforms activations along OUTPUT HEAD inside Dual/Multi-Vision Tower VLM (Unlimited-OCR / DeepSeek-VL2)."
      }
    }
  }
})
