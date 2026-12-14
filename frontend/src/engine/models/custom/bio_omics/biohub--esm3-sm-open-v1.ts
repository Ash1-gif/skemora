import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "biohub/esm3-sm-open-v1",
  "archKey": "biohub_esm3_sm_open_v1_arch",
  "family": "bio_omics",
  "subfamilyId": "bio_omics.protein_language_model",
  "priority": "P4",
  "displayName": "ESM-3 (Generative Multimodal Protein Model)",
  "paperOrFamily": "biohub - Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)",
  "summary": "ESM-3 (Generative Multimodal Protein Model) (biohub/esm3-sm-open-v1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via Evolutionary Protein Sequence & (4 architectural stages, multi-stage latent tensor pipeline; 2,572 HF downloads).",
  "mechanisms": [
    "Evolutionary Protein Sequence & backbone (protein_language_model)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)"
  ],
  "diagram2d": {
    "inputLabel": "Amino-acid, nucleotide, molecular graph, or gene counts",
    "outputLabel": "Per-residue embeddings, 3D structures, or molecule designs",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Evolutionary Protein Sequence &"
      }
    ],
    "rightCallouts": [
      {
        "title": "Evolutionary Protein",
        "detail": "Evolutionary Protein Sequence"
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
            "sublabel": "[B, L_aa, D]",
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
    "focusLabel": "ESM-3 (Generative Multimodal Protein Model) Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "bio_embed",
        "archetype": "pairformer"
      },
      {
        "stageId": "bio_trunk",
        "archetype": "pairformer"
      },
      {
        "stageId": "bio_contact",
        "archetype": "fno_spectral"
      },
      {
        "stageId": "bio_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "ESM-3 (Generative Multimodal Protein Model) Live Walkthrough",
    "focusSummary": "Traces ESM-3 (Generative Multimodal Protein Model) across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "bio_embed": {
        "headline": "ESM-3 (Generative Multimodal Protein Model): Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
        "summary": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ESM-3 (Generative Multimodal Protein Model) (multi-stage latent tensor pipeline).",
        "formula": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
        "intuition": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_trunk": {
        "headline": "ESM-3 (Generative Multimodal Protein Model): Bidirectional Evolutionary Protein Transformer (ESM-2 / ESM-C)",
        "summary": "Captures co-evolutionary residue couplings across hundreds of amino acids, implicitly learning secondary helices and 3D folding contacts. Configured on ESM-3 (Generative Multimodal Protein Model) (multi-stage latent tensor pipeline).",
        "formula": "H_L = BidirRoPE_SwiGLU_L(H_0)",
        "intuition": "Transforms activations along ESM-2 TRANSFORMER inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_contact": {
        "headline": "ESM-3 (Generative Multimodal Protein Model): Symmetric Attention Contact-Map & Epistatic Context Bridge",
        "summary": "Symmetrizes and applies Average Product Correction (APC) across attention maps to expose pairwise 3D spatial residue proximities. Configured on ESM-3 (Generative Multimodal Protein Model) (multi-stage latent tensor pipeline).",
        "formula": "P_contact = SymmetricAPC(Linear(AttnHeads_{1..L, 1..H}))",
        "intuition": "Transforms activations along CONTACT BRIDGE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_head": {
        "headline": "ESM-3 (Generative Multimodal Protein Model): Masked Amino-Acid Logits, Variant Fitness & Function Readout Head",
        "summary": "Scores zero-shot mutation fitness effects, evolutionary likelihoods, and per-residue/protein property predictions. Configured on ESM-3 (Generative Multimodal Protein Model) (multi-stage latent tensor pipeline).",
        "formula": "P(AA_i | seq) = Softmax(LM_Head(H_L)); dFitness = logP(mut) - logP(wt)",
        "intuition": "Transforms activations along AA LOGITS / FITNESS inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      }
    }
  }
})
