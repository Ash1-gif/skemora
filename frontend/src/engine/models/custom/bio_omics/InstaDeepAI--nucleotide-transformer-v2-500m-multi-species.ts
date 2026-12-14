import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "InstaDeepAI/nucleotide-transformer-v2-500m-multi-species",
  "archKey": "instadeepai_nucleotide_transformer_v2_500m_multi_species_arch",
  "family": "bio_omics",
  "subfamilyId": "bio_omics.protein_language_model",
  "priority": "P4",
  "displayName": "Nucleotide Transformer v2",
  "paperOrFamily": "InstaDeepAI - Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)",
  "summary": "Nucleotide Transformer v2 (InstaDeepAI/nucleotide-transformer-v2-500m-multi-species) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (29 layers, D=1024; 9,254 HF downloads).",
  "mechanisms": [
    "EsmForMaskedLM backbone (protein_language_model)",
    "29 layers with D=1024, 16 heads",
    "Subfamily family grammar: Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 29,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 4107,
    "contextLength": 2050
  },
  "diagram2d": {
    "inputLabel": "Amino-acid, nucleotide, molecular graph, or gene counts",
    "outputLabel": "Per-residue embeddings, 3D structures, or molecule designs",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "2,050 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "29 layers / 16 heads",
        "detail": "D=1024 - EsmForMaskedLM"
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
            "sublabel": "D=1024",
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
    "focusLabel": "Nucleotide Transformer v2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "bio_embed",
        "archetype": "pairformer",
        "headCount": 16
      },
      {
        "stageId": "bio_trunk",
        "archetype": "pairformer",
        "headCount": 16
      },
      {
        "stageId": "bio_contact",
        "archetype": "fno_spectral",
        "headCount": 16
      },
      {
        "stageId": "bio_head",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Nucleotide Transformer v2 Live Walkthrough",
    "focusSummary": "Traces Nucleotide Transformer v2 across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (29 layers, D=1024).",
    "stageNarrations": {
      "bio_embed": {
        "headline": "Nucleotide Transformer v2: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
        "summary": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on Nucleotide Transformer v2 (D=1024).",
        "formula": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
        "intuition": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_trunk": {
        "headline": "Nucleotide Transformer v2: Bidirectional Evolutionary Protein Transformer (ESM-2 / ESM-C)",
        "summary": "Captures co-evolutionary residue couplings across hundreds of amino acids, implicitly learning secondary helices and 3D folding contacts. Configured on Nucleotide Transformer v2 (D=1024).",
        "formula": "H_L = BidirRoPE_SwiGLU_L(H_0)",
        "intuition": "Transforms activations along ESM-2 TRANSFORMER inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_contact": {
        "headline": "Nucleotide Transformer v2: Symmetric Attention Contact-Map & Epistatic Context Bridge",
        "summary": "Symmetrizes and applies Average Product Correction (APC) across attention maps to expose pairwise 3D spatial residue proximities. Configured on Nucleotide Transformer v2 (D=1024).",
        "formula": "P_contact = SymmetricAPC(Linear(AttnHeads_{1..L, 1..H}))",
        "intuition": "Transforms activations along CONTACT BRIDGE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_head": {
        "headline": "Nucleotide Transformer v2: Masked Amino-Acid Logits, Variant Fitness & Function Readout Head",
        "summary": "Scores zero-shot mutation fitness effects, evolutionary likelihoods, and per-residue/protein property predictions. Configured on Nucleotide Transformer v2 (D=1024).",
        "formula": "P(AA_i | seq) = Softmax(LM_Head(H_L)); dFitness = logP(mut) - logP(wt)",
        "intuition": "Transforms activations along AA LOGITS / FITNESS inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      }
    }
  }
})
