import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "hugohrban/progen2-large",
  "archKey": "hugohrban_progen2_large_arch",
  "family": "bio_omics",
  "subfamilyId": "bio_omics.protein_language_model",
  "priority": "P5",
  "displayName": "ProGen2 Large",
  "paperOrFamily": "hugohrban - Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)",
  "summary": "ProGen2 Large (hugohrban/progen2-large) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via ProGenForCausalLM (32 layers, D=2560; 1,214 HF downloads).",
  "mechanisms": [
    "ProGenForCausalLM backbone (progen)",
    "32 layers with D=2560, 32 heads",
    "Subfamily family grammar: Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 32,
    "heads": 32,
    "vocab": 51200,
    "contextLength": 1024
  },
  "diagram2d": {
    "inputLabel": "Amino-acid, nucleotide, molecular graph, or gene counts",
    "outputLabel": "Per-residue embeddings, 3D structures, or molecule designs",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,024 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads",
        "detail": "D=2560 - ProGenForCausalLM"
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
            "sublabel": "D=2560",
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
    "focusLabel": "ProGen2 Large Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "bio_embed",
        "archetype": "pairformer",
        "headCount": 32
      },
      {
        "stageId": "bio_trunk",
        "archetype": "pairformer",
        "headCount": 32
      },
      {
        "stageId": "bio_contact",
        "archetype": "fno_spectral",
        "headCount": 32
      },
      {
        "stageId": "bio_head",
        "archetype": "vision_vit",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "ProGen2 Large Live Walkthrough",
    "focusSummary": "Traces ProGen2 Large across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (32 layers, D=2560).",
    "stageNarrations": {
      "bio_embed": {
        "headline": "ProGen2 Large: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
        "summary": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ProGen2 Large (D=2560).",
        "formula": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
        "intuition": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_trunk": {
        "headline": "ProGen2 Large: Bidirectional Evolutionary Protein Transformer (ESM-2 / ESM-C)",
        "summary": "Captures co-evolutionary residue couplings across hundreds of amino acids, implicitly learning secondary helices and 3D folding contacts. Configured on ProGen2 Large (D=2560).",
        "formula": "H_L = BidirRoPE_SwiGLU_L(H_0)",
        "intuition": "Transforms activations along ESM-2 TRANSFORMER inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_contact": {
        "headline": "ProGen2 Large: Symmetric Attention Contact-Map & Epistatic Context Bridge",
        "summary": "Symmetrizes and applies Average Product Correction (APC) across attention maps to expose pairwise 3D spatial residue proximities. Configured on ProGen2 Large (D=2560).",
        "formula": "P_contact = SymmetricAPC(Linear(AttnHeads_{1..L, 1..H}))",
        "intuition": "Transforms activations along CONTACT BRIDGE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      },
      "bio_head": {
        "headline": "ProGen2 Large: Masked Amino-Acid Logits, Variant Fitness & Function Readout Head",
        "summary": "Scores zero-shot mutation fitness effects, evolutionary likelihoods, and per-residue/protein property predictions. Configured on ProGen2 Large (D=2560).",
        "formula": "P(AA_i | seq) = Softmax(LM_Head(H_L)); dFitness = logP(mut) - logP(wt)",
        "intuition": "Transforms activations along AA LOGITS / FITNESS inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)."
      }
    }
  }
})
