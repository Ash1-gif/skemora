import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "vidore/colpali-v1.2",
  "archKey": "vidore_colpali_v1_2_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.late_interaction_retrieval",
  "priority": "P4",
  "displayName": "ColPali v1.2",
  "paperOrFamily": "vidore - Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT)",
  "summary": "ColPali v1.2 (vidore/colpali-v1.2) implements Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) via Visual Document Multi-Vector (4 architectural stages, multi-stage latent tensor pipeline; 9,458 HF downloads).",
  "mechanisms": [
    "Visual Document Multi-Vector backbone (late_interaction_retrieval)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT)"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Visual Document Multi-Vector"
      }
    ],
    "rightCallouts": [
      {
        "title": "Visual Document Multi-Vector",
        "detail": "Visual Document Multi-Vector"
      }
    ],
    "stageOverrides": {
      "col_doc_vec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Dense Document Multi-Vector Projection (D=128 per Patch)",
            "sublabel": "[B, N_doc, 128]",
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
    "focusLabel": "ColPali v1.2 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "col_doc_stem",
        "archetype": "vision_vit"
      },
      {
        "stageId": "col_doc_vec",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "col_q_vec",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "col_maxsim",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "ColPali v1.2 Live Walkthrough",
    "focusSummary": "Traces ColPali v1.2 across Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "col_doc_stem": {
        "headline": "ColPali v1.2: Document Page VLM Encoder Backbone (PaliGemma / Qwen2-VL)",
        "summary": "Encodes full PDF/document pages directly as raw high-res images preserving tables, equations, and figures without OCR. Configured on ColPali v1.2 (multi-stage latent tensor pipeline).",
        "formula": "Z_doc_p = PatchVisionEncoder(DocumentPageImage)",
        "intuition": "Transforms activations along PAGE VLM BACKBONE inside Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT)."
      },
      "col_doc_vec": {
        "headline": "ColPali v1.2: Dense Document Multi-Vector Projection (D=128 per Patch)",
        "summary": "Maps every document patch token through a compact 128-d linear head rather than pooling to 1 coarse vector. Configured on ColPali v1.2 (multi-stage latent tensor pipeline).",
        "formula": "E_doc = L2Norm(Proj_128(VLM(Z_doc_p)))",
        "intuition": "Transforms activations along MULTI-VEC DOC inside Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT)."
      },
      "col_q_vec": {
        "headline": "ColPali v1.2: Query Multi-Vector Per-Token Transformer Encoder",
        "summary": "Produces an independent normalized 128-d embedding for every token in the user search query. Configured on ColPali v1.2 (multi-stage latent tensor pipeline).",
        "formula": "E_q = L2Norm(Proj_128(VLM(QueryTokens)))",
        "intuition": "Transforms activations along MULTI-VEC QUERY inside Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT)."
      },
      "col_maxsim": {
        "headline": "ColPali v1.2: ColBERT-Style Cross-Token Late Interaction MaxSim Scorer",
        "summary": "For every query token i, finds its maximum cosine dot product across all document page patches j and sums exact evidence scores. Configured on ColPali v1.2 (multi-stage latent tensor pipeline).",
        "formula": "S(q, d) = sum_{i in q} max_{j in d} (e_{q,i} . e_{d,j})",
        "intuition": "Transforms activations along MAXSIM SCORER inside Visual Document Multi-Vector MaxSim Retriever (ColPali / ColQwen2 / ColModernVBERT)."
      }
    }
  }
})
