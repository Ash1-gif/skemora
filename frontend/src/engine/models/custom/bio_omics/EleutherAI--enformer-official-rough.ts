import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "EleutherAI/enformer-official-rough",
  "archKey": "eleutherai_enformer_official_rough_arch",
  "family": "bio_omics",
  "subfamilyId": "bio_omics.dna_genomic_language_model",
  "priority": "P3",
  "displayName": "Enformer",
  "paperOrFamily": "EleutherAI - Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)",
  "summary": "Enformer (EleutherAI/enformer-official-rough) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Enformer (11 layers, D=1536; 20,951 HF downloads).",
  "mechanisms": [
    "Enformer backbone (enformer)",
    "11 layers with D=1536",
    "Subfamily family grammar: Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)"
  ],
  "defaultDims": {
    "hidden": 1536,
    "layers": 11
  },
  "diagram2d": {
    "inputLabel": "Amino-acid, nucleotide, molecular graph, or gene counts",
    "outputLabel": "Per-residue embeddings, 3D structures, or molecule designs",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Enformer"
      }
    ],
    "rightCallouts": [
      {
        "title": "11 layers",
        "detail": "D=1536 - Enformer"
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
            "sublabel": "D=1536",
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
            "sublabel": "D=1536",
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
    "focusLabel": "Enformer Tensor Flow",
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
    "tourTitle": "Enformer Live Walkthrough",
    "focusSummary": "Traces Enformer across Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) (11 layers, D=1536).",
    "stageNarrations": {
      "dna_tok": {
        "headline": "Enformer: Single-Nucleotide (A,C,G,T,N) / K-Mer / Genomic BPE Tokenizer",
        "summary": "Embeds up to 1-million base-pair chromosomal tracks without quadratic attention bottlenecks (Evo 2 / HyenaDNA / NucleotideTransformer). Configured on Enformer (D=1536).",
        "formula": "E_0 = NucleotideEmbed(seq_dna) [+ ReverseComplementNorm]",
        "intuition": "Transforms activations along DNA / RNA STEM inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_hyena": {
        "headline": "Enformer: Implicit Long-Convolution StripedHyena / Mamba Genomic Operators",
        "summary": "Uses exponentially decaying FFT-parameterized implicit filters and data-controlled gating to sweep entire operons and enhancers at single-bp resolution. Configured on Enformer (D=1536).",
        "formula": "y = (x *_FFT h_implicit(t))_gate * x_proj [O(L log L) across 1M bp]",
        "intuition": "Transforms activations along HYENA / SSM GENOME inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_attn": {
        "headline": "Enformer: Sparse Global Rotary Attention Interleaved Anchors",
        "summary": "Interleaves periodic rotary self-attention layers every few Hyena/SSM stages for exact long-range enhancer-promoter loop recall. Configured on Enformer (D=1536).",
        "formula": "H_attn = RoPE_GQA_Periodic(H_hyena)",
        "intuition": "Transforms activations along GLOBAL ROPE ANCHOR inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_head": {
        "headline": "Enformer: Base-Resolution Nucleotide Generation, Variant & Chromatin Head",
        "summary": "Generates synthetic genomes/promoters or predicts splice sites, variant pathogenicity, and transcription factor binding. Configured on Enformer (D=1536).",
        "formula": "logits = Linear(H); Epigenetics = TaskHead(H)",
        "intuition": "Transforms activations along GENOME / CHROMATIN inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      }
    }
  }
})
