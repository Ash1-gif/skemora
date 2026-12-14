import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "LongSafari/hyenadna-large-1m-seqlen-hf",
  "archKey": "longsafari_hyenadna_large_1m_seqlen_hf_arch",
  "family": "bio_omics",
  "subfamilyId": "bio_omics.dna_genomic_language_model",
  "priority": "P4",
  "displayName": "hyenadna-large-1m-seqlen-hf",
  "paperOrFamily": "LongSafari - Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)",
  "summary": "hyenadna-large-1m-seqlen-hf (LongSafari/hyenadna-large-1m-seqlen-hf) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via HyenaDNAForCausalLM (8 layers, D=256; 2,079 HF downloads).",
  "mechanisms": [
    "HyenaDNAForCausalLM backbone (hyenadna)",
    "8 layers with D=256",
    "Subfamily family grammar: Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)"
  ],
  "defaultDims": {
    "hidden": 256,
    "layers": 8,
    "vocab": 12,
    "contextLength": 1000002
  },
  "diagram2d": {
    "inputLabel": "Amino-acid, nucleotide, molecular graph, or gene counts",
    "outputLabel": "Per-residue embeddings, 3D structures, or molecule designs",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,000,002 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "8 layers",
        "detail": "D=256 - HyenaDNAForCausalLM"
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
            "sublabel": "D=256",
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
            "sublabel": "D=256",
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
    "focusLabel": "hyenadna-large-1m-seqlen-hf Tensor Flow",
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
    "tourTitle": "hyenadna-large-1m-seqlen-hf Live Walkthrough",
    "focusSummary": "Traces hyenadna-large-1m-seqlen-hf across Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) (8 layers, D=256).",
    "stageNarrations": {
      "dna_tok": {
        "headline": "hyenadna-large-1m-seqlen-hf: Single-Nucleotide (A,C,G,T,N) / K-Mer / Genomic BPE Tokenizer",
        "summary": "Embeds up to 1-million base-pair chromosomal tracks without quadratic attention bottlenecks (Evo 2 / HyenaDNA / NucleotideTransformer). Configured on hyenadna-large-1m-seqlen-hf (D=256).",
        "formula": "E_0 = NucleotideEmbed(seq_dna) [+ ReverseComplementNorm]",
        "intuition": "Transforms activations along DNA / RNA STEM inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_hyena": {
        "headline": "hyenadna-large-1m-seqlen-hf: Implicit Long-Convolution StripedHyena / Mamba Genomic Operators",
        "summary": "Uses exponentially decaying FFT-parameterized implicit filters and data-controlled gating to sweep entire operons and enhancers at single-bp resolution. Configured on hyenadna-large-1m-seqlen-hf (D=256).",
        "formula": "y = (x *_FFT h_implicit(t))_gate * x_proj [O(L log L) across 1M bp]",
        "intuition": "Transforms activations along HYENA / SSM GENOME inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_attn": {
        "headline": "hyenadna-large-1m-seqlen-hf: Sparse Global Rotary Attention Interleaved Anchors",
        "summary": "Interleaves periodic rotary self-attention layers every few Hyena/SSM stages for exact long-range enhancer-promoter loop recall. Configured on hyenadna-large-1m-seqlen-hf (D=256).",
        "formula": "H_attn = RoPE_GQA_Periodic(H_hyena)",
        "intuition": "Transforms activations along GLOBAL ROPE ANCHOR inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      },
      "dna_head": {
        "headline": "hyenadna-large-1m-seqlen-hf: Base-Resolution Nucleotide Generation, Variant & Chromatin Head",
        "summary": "Generates synthetic genomes/promoters or predicts splice sites, variant pathogenicity, and transcription factor binding. Configured on hyenadna-large-1m-seqlen-hf (D=256).",
        "formula": "logits = Linear(H); Epigenetics = TaskHead(H)",
        "intuition": "Transforms activations along GENOME / CHROMATIN inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)."
      }
    }
  }
})
