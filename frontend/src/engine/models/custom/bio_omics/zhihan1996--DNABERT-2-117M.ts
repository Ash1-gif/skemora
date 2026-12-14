import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "zhihan1996/DNABERT-2-117M",
  "archKey": "zhihan1996_dnabert_2_117m_arch",
  "family": "bio_omics",
  "subfamilyId": "bio_omics.dna_genomic_language_model",
  "priority": "P3",
  "displayName": "DNABERT-2",
  "paperOrFamily": "zhihan1996 - Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)",
  "summary": "DNABERT-2 (zhihan1996/DNABERT-2-117M) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Long-Context & RC-Equivariant (12 layers, D=768; 118,144 HF downloads).",
  "mechanisms": [
    "Long-Context & RC-Equivariant backbone (dna_genomic_language_model)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 4096,
    "contextLength": 512
  },
  "diagram2d": {
    "inputLabel": "Amino-acid, nucleotide, molecular graph, or gene counts",
    "outputLabel": "Per-residue embeddings, 3D structures, or molecule designs",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "512 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - Long-Context & RC-Equivariant"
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
            "sublabel": "D=768",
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
    "focusLabel": "DNABERT-2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "dna_tok",
        "archetype": "pairformer",
        "headCount": 12
      },
      {
        "stageId": "dna_hyena",
        "archetype": "ssm_scan",
        "headCount": 12
      },
      {
        "stageId": "dna_attn",
        "archetype": "pairformer",
        "headCount": 12
      },
      {
        "stageId": "dna_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "DNABERT-2 Live Walkthrough",
    "focusSummary": "Traces DNABERT-2 across Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) (12 layers, D=768).",
    "stageNarrations": {
      "dna_tok": {
        "headline": "DNABERT-2: Single-Nucleotide (A,C,G,T,N) / K-Mer / Genomic BPE Tokenizer",
        "summary": "Embeds up to 1-million base-pair chromosomal tracks without quadratic attention bottlenecks (Evo 2 / HyenaDNA / NucleotideTransformer). Configured on DNABERT-2 (D=768).",
        "formula": "E_0 = NucleotideEmbed(seq_dna) [+ ReverseComplementNorm]",
        "intuition": "Transforms activations along DNA / RNA STEM inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_hyena": {
        "headline": "DNABERT-2: Implicit Long-Convolution StripedHyena / Mamba Genomic Operators",
        "summary": "Uses exponentially decaying FFT-parameterized implicit filters and data-controlled gating to sweep entire operons and enhancers at single-bp resolution. Configured on DNABERT-2 (D=768).",
        "formula": "y = (x *_FFT h_implicit(t))_gate * x_proj [O(L log L) across 1M bp]",
        "intuition": "Transforms activations along HYENA / SSM GENOME inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_attn": {
        "headline": "DNABERT-2: Sparse Global Rotary Attention Interleaved Anchors",
        "summary": "Interleaves periodic rotary self-attention layers every few Hyena/SSM stages for exact long-range enhancer-promoter loop recall. Configured on DNABERT-2 (D=768).",
        "formula": "H_attn = RoPE_GQA_Periodic(H_hyena)",
        "intuition": "Transforms activations along GLOBAL ROPE ANCHOR inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_head": {
        "headline": "DNABERT-2: Base-Resolution Nucleotide Generation, Variant & Chromatin Head",
        "summary": "Generates synthetic genomes/promoters or predicts splice sites, variant pathogenicity, and transcription factor binding. Configured on DNABERT-2 (D=768).",
        "formula": "logits = Linear(H); Epigenetics = TaskHead(H)",
        "intuition": "Transforms activations along GENOME / CHROMATIN inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      }
    }
  }
})
