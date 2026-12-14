import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "arcinstitute/evo2_40b",
  "archKey": "arcinstitute_evo2_40b_arch",
  "family": "bio_omics",
  "subfamilyId": "bio_omics.dna_genomic_language_model",
  "priority": "P3",
  "displayName": "Evo 2 40B",
  "paperOrFamily": "arcinstitute - Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)",
  "summary": "Evo 2 40B (arcinstitute/evo2_40b) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Long-Context & RC-Equivariant (4 architectural stages, multi-stage latent tensor pipeline; 84,750 HF downloads).",
  "mechanisms": [
    "Long-Context & RC-Equivariant backbone (dna_genomic_language_model)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)"
  ],
  "diagram2d": {
    "inputLabel": "Amino-acid, nucleotide, molecular graph, or gene counts",
    "outputLabel": "Per-residue embeddings, 3D structures, or molecule designs",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Long-Context & RC-Equivariant"
      }
    ],
    "rightCallouts": [
      {
        "title": "Long-Context &",
        "detail": "Long-Context & RC-Equivariant"
      }
    ],
    "stageOverrides": {
      "dna_hyena": {
        "innerBlocks": [
          {
            "idSuffix": "norm",
            "label": "Pre-RMSNorm + InProj",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Implicit Long-Convolution StripedHyena / Mamba Genomic Operators",
            "sublabel": "[B, L_bp, D]",
            "kind": "ssm",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      },
      "dna_attn": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Sparse Global Rotary Attention Interleaved Anchors",
            "sublabel": "[B, L_bp, D]",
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
    "focusLabel": "Evo 2 40B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "dna_tok",
        "archetype": "pairformer"
      },
      {
        "stageId": "dna_hyena",
        "archetype": "ssm_scan"
      },
      {
        "stageId": "dna_attn",
        "archetype": "pairformer"
      },
      {
        "stageId": "dna_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Evo 2 40B Live Walkthrough",
    "focusSummary": "Traces Evo 2 40B across Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "dna_tok": {
        "headline": "Evo 2 40B: Single-Nucleotide (A,C,G,T,N) / K-Mer / Genomic BPE Tokenizer",
        "summary": "Embeds up to 1-million base-pair chromosomal tracks without quadratic attention bottlenecks (Evo 2 / HyenaDNA / NucleotideTransformer). Configured on Evo 2 40B (multi-stage latent tensor pipeline).",
        "formula": "E_0 = NucleotideEmbed(seq_dna) [+ ReverseComplementNorm]",
        "intuition": "Transforms activations along DNA / RNA STEM inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_hyena": {
        "headline": "Evo 2 40B: Implicit Long-Convolution StripedHyena / Mamba Genomic Operators",
        "summary": "Uses exponentially decaying FFT-parameterized implicit filters and data-controlled gating to sweep entire operons and enhancers at single-bp resolution. Configured on Evo 2 40B (multi-stage latent tensor pipeline).",
        "formula": "y = (x *_FFT h_implicit(t))_gate * x_proj [O(L log L) across 1M bp]",
        "intuition": "Transforms activations along HYENA / SSM GENOME inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_attn": {
        "headline": "Evo 2 40B: Sparse Global Rotary Attention Interleaved Anchors",
        "summary": "Interleaves periodic rotary self-attention layers every few Hyena/SSM stages for exact long-range enhancer-promoter loop recall. Configured on Evo 2 40B (multi-stage latent tensor pipeline).",
        "formula": "H_attn = RoPE_GQA_Periodic(H_hyena)",
        "intuition": "Transforms activations along GLOBAL ROPE ANCHOR inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_head": {
        "headline": "Evo 2 40B: Base-Resolution Nucleotide Generation, Variant & Chromatin Head",
        "summary": "Generates synthetic genomes/promoters or predicts splice sites, variant pathogenicity, and transcription factor binding. Configured on Evo 2 40B (multi-stage latent tensor pipeline).",
        "formula": "logits = Linear(H); Epigenetics = TaskHead(H)",
        "intuition": "Transforms activations along GENOME / CHROMATIN inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      }
    }
  }
})
