import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/esm2_t33_650M_UR50D",
  "archKey": "facebook_esm2_t33_650m_ur50d_arch",
  "family": "bio_omics",
  "subfamilyId": "bio_omics.protein_language_model",
  "priority": "P2",
  "displayName": "ESM-2 650M",
  "paperOrFamily": "facebook - Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)",
  "summary": "ESM-2 650M (facebook/esm2_t33_650M_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (33 layers, D=1280; 630,891 HF downloads).",
  "mechanisms": [
    "EsmForMaskedLM backbone (esm)",
    "33 layers with D=1280, 20 heads",
    "Subfamily family grammar: Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 33,
    "heads": 20,
    "intermediate": 5120,
    "vocab": 33,
    "contextLength": 1026
  },
  "diagram2d": {
    "inputLabel": "Amino-acid, nucleotide, molecular graph, or gene counts",
    "outputLabel": "Per-residue embeddings, 3D structures, or molecule designs",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,026 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "33 layers / 20 heads",
        "detail": "D=1280 - EsmForMaskedLM"
      }
    ],
    "stageOverrides": {
      "bio_trunk": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Bidirectional Evolutionary Protein Transformer (ESM-2 / ESM-C)",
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
    "focusLabel": "ESM-2 650M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "bio_embed",
        "archetype": "pairformer",
        "headCount": 20
      },
      {
        "stageId": "bio_trunk",
        "archetype": "pairformer",
        "headCount": 20
      },
      {
        "stageId": "bio_contact",
        "archetype": "fno_spectral",
        "headCount": 20
      },
      {
        "stageId": "bio_head",
        "archetype": "vision_vit",
        "headCount": 20
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "ESM-2 650M Live Walkthrough",
    "focusSummary": "Traces ESM-2 650M across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (33 layers, D=1280).",
    "stageNarrations": {
      "bio_embed": {
        "headline": "ESM-2 650M: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
        "summary": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ESM-2 650M (D=1280).",
        "formula": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
        "intuition": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_trunk": {
        "headline": "ESM-2 650M: Bidirectional Evolutionary Protein Transformer (ESM-2 / ESM-C)",
        "summary": "Captures co-evolutionary residue couplings across hundreds of amino acids, implicitly learning secondary helices and 3D folding contacts. Configured on ESM-2 650M (D=1280).",
        "formula": "H_L = BidirRoPE_SwiGLU_L(H_0)",
        "intuition": "Transforms activations along ESM-2 TRANSFORMER inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_contact": {
        "headline": "ESM-2 650M: Symmetric Attention Contact-Map & Epistatic Context Bridge",
        "summary": "Symmetrizes and applies Average Product Correction (APC) across attention maps to expose pairwise 3D spatial residue proximities. Configured on ESM-2 650M (D=1280).",
        "formula": "P_contact = SymmetricAPC(Linear(AttnHeads_{1..L, 1..H}))",
        "intuition": "Transforms activations along CONTACT BRIDGE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_head": {
        "headline": "ESM-2 650M: Masked Amino-Acid Logits, Variant Fitness & Function Readout Head",
        "summary": "Scores zero-shot mutation fitness effects, evolutionary likelihoods, and per-residue/protein property predictions. Configured on ESM-2 650M (D=1280).",
        "formula": "P(AA_i | seq) = Softmax(LM_Head(H_L)); dFitness = logP(mut) - logP(wt)",
        "intuition": "Transforms activations along AA LOGITS / FITNESS inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      }
    }
  }
})
