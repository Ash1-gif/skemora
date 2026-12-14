import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/layoutxlm-base",
  "archKey": "microsoft_layoutxlm_base_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.layout_aware_document",
  "priority": "P4",
  "displayName": "LayoutXLM Base",
  "paperOrFamily": "microsoft - 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT)",
  "summary": "LayoutXLM Base (microsoft/layoutxlm-base) implements 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT) via 2D Document Layout Transformer (12 layers, D=768; 5,587 HF downloads).",
  "mechanisms": [
    "2D Document Layout Transformer backbone (layoutlmv2)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 250002,
    "contextLength": 514
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "514 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - 2D Document Layout Transformer"
      }
    ],
    "stageOverrides": {
      "doc_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Spatial Relative-Bias Multimodal Document Transformer",
            "sublabel": "D=768",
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
    "focusLabel": "LayoutXLM Base Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "doc_tok",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "doc_vis",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "doc_enc",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "doc_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "LayoutXLM Base Live Walkthrough",
    "focusSummary": "Traces LayoutXLM Base across 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT) (12 layers, D=768).",
    "stageNarrations": {
      "doc_tok": {
        "headline": "LayoutXLM Base: Text Token + Normalized 2D BBox (x0,y0,x1,y1) Embeddings",
        "summary": "Combines OCR subword tokens with four discretized 2D OCR bounding-box coordinate and box-dimension embeddings. Configured on LayoutXLM Base (D=768).",
        "formula": "E = TokEmb(text) + Emb_x(x0,x1) + Emb_y(y0,y1) + Emb_w_h",
        "intuition": "Transforms activations along 2D BBOX EMBED inside 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT)."
      },
      "doc_vis": {
        "headline": "LayoutXLM Base: Document Page Visual Patch Pyramid",
        "summary": "Tokenizes scanned page textures, tables, signatures, and fonts into visual tokens concatenated with OCR text tokens. Configured on LayoutXLM Base (D=768).",
        "formula": "V = Linear(ImagePatches_16x16) + 2D_GridPos",
        "intuition": "Transforms activations along DOC VISUAL inside 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT)."
      },
      "doc_enc": {
        "headline": "LayoutXLM Base: Spatial Relative-Bias Multimodal Document Transformer",
        "summary": "Computes joint layout-text self-attention biased by pairwise 1D sequence distance and 2D (dx, dy) reading distances. Configured on LayoutXLM Base (D=768).",
        "formula": "Attn = Softmax((Q*K^T)/sqrt(d) + B_1D + B_2Dx + B_2Dy) * V",
        "intuition": "Transforms activations along SPATIAL 2D ATTN inside 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT)."
      },
      "doc_head": {
        "headline": "LayoutXLM Base: Document BIO Key-Value / VQA Span Head",
        "summary": "Outputs entity extraction BIO tags, table structure spans, or document visual QA answers. Configured on LayoutXLM Base (D=768).",
        "formula": "p_bio = Softmax(Classifier(H_txt))",
        "intuition": "Transforms activations along DOC TASK HEAD inside 2D Document Layout Transformer (LayoutLMv3 / UDOP / LiLT)."
      }
    }
  }
})
