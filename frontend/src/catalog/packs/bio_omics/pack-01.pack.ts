import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "EleutherAI/enformer-official-rough"
    ],
    "displayName": "Enformer",
    "extendsSubFamily": "bio_omics.dna_genomic_language_model",
    "curatedSummary": "Enformer (EleutherAI/enformer-official-rough) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Enformer (11 layers, D=1536; 20,951 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "eleutherai_enformer_official_rough_arch",
      "hidden": 1536,
      "layers": 11
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "11 layers",
        "tooltip": "Enformer (EleutherAI/enformer-official-rough) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Enformer (11 layers, D=1536; 20,951 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Enformer Live Walkthrough",
          "narration": "Traces Enformer across Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) (11 layers, D=1536)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "eleutherai_enformer_offi.spotlight",
          "title": "Enformer: Single-Nucleotide (A,C,G,T,N) / K-Mer / Genomic BPE Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = NucleotideEmbed(seq_dna) [+ ReverseComplementNorm]",
          "narration": "Embeds up to 1-million base-pair chromosomal tracks without quadratic attention bottlenecks (Evo 2 / HyenaDNA / NucleotideTransformer). Configured on Enformer (D=1536).",
          "insightCallout": "Transforms activations along DNA / RNA STEM inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus).",
          "contrastTag": "Enformer",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "EvolutionaryScale/esm3-sm-open-v1"
    ],
    "displayName": "ESM3 Open Small",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "ESM3 Open Small (EvolutionaryScale/esm3-sm-open-v1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via Evolutionary Protein Sequence & (4 architectural stages, multi-stage latent tensor pipeline; 2,572 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "evolutionaryscale_esm3_sm_open_v1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Evolutionary Protein",
        "tooltip": "ESM3 Open Small (EvolutionaryScale/esm3-sm-open-v1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via Evolutionary Protein Sequence & (4 architectural stages, multi-stage latent tensor pipeline; 2,572 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ESM3 Open Small Live Walkthrough",
          "narration": "Traces ESM3 Open Small across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "evolutionaryscale_esm3_s.spotlight",
          "title": "ESM3 Open Small: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ESM3 Open Small (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "ESM3 Open Small",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "EvolutionaryScale/esmc-300m-2024-12"
    ],
    "displayName": "esmc-300m-2024-12",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "esmc-300m-2024-12 (EvolutionaryScale/esmc-300m-2024-12) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via Evolutionary Protein Sequence & (4 architectural stages, multi-stage latent tensor pipeline; 3,786 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "evolutionaryscale_esmc_300m_2024_12_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Evolutionary Protein",
        "tooltip": "esmc-300m-2024-12 (EvolutionaryScale/esmc-300m-2024-12) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via Evolutionary Protein Sequence & (4 architectural stages, multi-stage latent tensor pipeline; 3,786 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "esmc-300m-2024-12 Live Walkthrough",
          "narration": "Traces esmc-300m-2024-12 across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "evolutionaryscale_esmc_3.spotlight",
          "title": "esmc-300m-2024-12: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on esmc-300m-2024-12 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "esmc-300m-2024-12",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "EvolutionaryScale/esmc-600m-2024-12"
    ],
    "displayName": "esmc-600m-2024-12",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "esmc-600m-2024-12 (EvolutionaryScale/esmc-600m-2024-12) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via Evolutionary Protein Sequence & (4 architectural stages, multi-stage latent tensor pipeline; 1,550 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "evolutionaryscale_esmc_600m_2024_12_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Evolutionary Protein",
        "tooltip": "esmc-600m-2024-12 (EvolutionaryScale/esmc-600m-2024-12) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via Evolutionary Protein Sequence & (4 architectural stages, multi-stage latent tensor pipeline; 1,550 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "esmc-600m-2024-12 Live Walkthrough",
          "narration": "Traces esmc-600m-2024-12 across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "evolutionaryscale_esmc_6.spotlight",
          "title": "esmc-600m-2024-12: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on esmc-600m-2024-12 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "esmc-600m-2024-12",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "InstaDeepAI/nucleotide-transformer-v2-500m-multi-species"
    ],
    "displayName": "Nucleotide Transformer v2",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "Nucleotide Transformer v2 (InstaDeepAI/nucleotide-transformer-v2-500m-multi-species) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (29 layers, D=1024; 9,254 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "instadeepai_nucleotide_transformer_v2_500m_multi_species_arch",
      "hidden": 1024,
      "layers": 29,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 4107,
      "contextLength": 2050
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "29 layers / 16 heads",
        "tooltip": "Nucleotide Transformer v2 (InstaDeepAI/nucleotide-transformer-v2-500m-multi-species) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (29 layers, D=1024; 9,254 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Nucleotide Transformer v2 Live Walkthrough",
          "narration": "Traces Nucleotide Transformer v2 across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (29 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "instadeepai_nucleotide_t.spotlight",
          "title": "Nucleotide Transformer v2: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on Nucleotide Transformer v2 (D=1024).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "Nucleotide Transformer v",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "LongSafari/hyenadna-large-1m-seqlen-hf"
    ],
    "displayName": "hyenadna-large-1m-seqlen-hf",
    "extendsSubFamily": "bio_omics.dna_genomic_language_model",
    "curatedSummary": "hyenadna-large-1m-seqlen-hf (LongSafari/hyenadna-large-1m-seqlen-hf) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via HyenaDNAForCausalLM (8 layers, D=256; 2,079 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "longsafari_hyenadna_large_1m_seqlen_hf_arch",
      "hidden": 256,
      "layers": 8,
      "vocab": 12,
      "contextLength": 1000002
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "8 layers",
        "tooltip": "hyenadna-large-1m-seqlen-hf (LongSafari/hyenadna-large-1m-seqlen-hf) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via HyenaDNAForCausalLM (8 layers, D=256; 2,079 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "hyenadna-large-1m-seqlen-hf Live Walkthrough",
          "narration": "Traces hyenadna-large-1m-seqlen-hf across Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) (8 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "longsafari_hyenadna_larg.spotlight",
          "title": "hyenadna-large-1m-seqlen-hf: Single-Nucleotide (A,C,G,T,N) / K-Mer / Genomic BPE Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = NucleotideEmbed(seq_dna) [+ ReverseComplementNorm]",
          "narration": "Embeds up to 1-million base-pair chromosomal tracks without quadratic attention bottlenecks (Evo 2 / HyenaDNA / NucleotideTransformer). Configured on hyenadna-large-1m-seqlen-hf (D=256).",
          "insightCallout": "Transforms activations along DNA / RNA STEM inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus).",
          "contrastTag": "hyenadna-large-1m-seqlen",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "LongSafari/hyenadna-medium-160k-seqlen-hf"
    ],
    "displayName": "HyenaDNA",
    "extendsSubFamily": "bio_omics.dna_genomic_language_model",
    "curatedSummary": "HyenaDNA (LongSafari/hyenadna-medium-160k-seqlen-hf) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via HyenaDNAForCausalLM (8 layers, D=256; 913 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "longsafari_hyenadna_medium_160k_seqlen_hf_arch",
      "hidden": 256,
      "layers": 8,
      "vocab": 12,
      "contextLength": 160002
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "8 layers",
        "tooltip": "HyenaDNA (LongSafari/hyenadna-medium-160k-seqlen-hf) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via HyenaDNAForCausalLM (8 layers, D=256; 913 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "HyenaDNA Live Walkthrough",
          "narration": "Traces HyenaDNA across Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) (8 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "longsafari_hyenadna_medi.spotlight",
          "title": "HyenaDNA: Single-Nucleotide (A,C,G,T,N) / K-Mer / Genomic BPE Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = NucleotideEmbed(seq_dna) [+ ReverseComplementNorm]",
          "narration": "Embeds up to 1-million base-pair chromosomal tracks without quadratic attention bottlenecks (Evo 2 / HyenaDNA / NucleotideTransformer). Configured on HyenaDNA (D=256).",
          "insightCallout": "Transforms activations along DNA / RNA STEM inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus).",
          "contrastTag": "HyenaDNA",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Rostlab/prot_bert"
    ],
    "displayName": "prot_bert",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "prot_bert (Rostlab/prot_bert) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via BertForMaskedLM (30 layers, D=1024; 97,369 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "rostlab_prot_bert_arch",
      "hidden": 1024,
      "layers": 30,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 30,
      "contextLength": 40000
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "30 layers / 16 heads",
        "tooltip": "prot_bert (Rostlab/prot_bert) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via BertForMaskedLM (30 layers, D=1024; 97,369 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "prot_bert Live Walkthrough",
          "narration": "Traces prot_bert across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (30 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "rostlab_prot_bert_arch.spotlight",
          "title": "prot_bert: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on prot_bert (D=1024).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "prot_bert",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "arcinstitute/evo2_40b"
    ],
    "displayName": "Evo 2 40B",
    "extendsSubFamily": "bio_omics.dna_genomic_language_model",
    "curatedSummary": "Evo 2 40B (arcinstitute/evo2_40b) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Long-Context & RC-Equivariant (4 architectural stages, multi-stage latent tensor pipeline; 84,750 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "arcinstitute_evo2_40b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Long-Context &",
        "tooltip": "Evo 2 40B (arcinstitute/evo2_40b) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Long-Context & RC-Equivariant (4 architectural stages, multi-stage latent tensor pipeline; 84,750 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Evo 2 40B Live Walkthrough",
          "narration": "Traces Evo 2 40B across Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "arcinstitute_evo2_40b_ar.spotlight",
          "title": "Evo 2 40B: Single-Nucleotide (A,C,G,T,N) / K-Mer / Genomic BPE Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = NucleotideEmbed(seq_dna) [+ ReverseComplementNorm]",
          "narration": "Embeds up to 1-million base-pair chromosomal tracks without quadratic attention bottlenecks (Evo 2 / HyenaDNA / NucleotideTransformer). Configured on Evo 2 40B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DNA / RNA STEM inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus).",
          "contrastTag": "Evo 2 40B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "arcinstitute/evo2_7b"
    ],
    "displayName": "Evo 2 7B",
    "extendsSubFamily": "bio_omics.dna_genomic_language_model",
    "curatedSummary": "Evo 2 7B (arcinstitute/evo2_7b) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Long-Context & RC-Equivariant (4 architectural stages, multi-stage latent tensor pipeline; 1,913 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "arcinstitute_evo2_7b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Long-Context &",
        "tooltip": "Evo 2 7B (arcinstitute/evo2_7b) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Long-Context & RC-Equivariant (4 architectural stages, multi-stage latent tensor pipeline; 1,913 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Evo 2 7B Live Walkthrough",
          "narration": "Traces Evo 2 7B across Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "arcinstitute_evo2_7b_arc.spotlight",
          "title": "Evo 2 7B: Single-Nucleotide (A,C,G,T,N) / K-Mer / Genomic BPE Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = NucleotideEmbed(seq_dna) [+ ReverseComplementNorm]",
          "narration": "Embeds up to 1-million base-pair chromosomal tracks without quadratic attention bottlenecks (Evo 2 / HyenaDNA / NucleotideTransformer). Configured on Evo 2 7B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DNA / RNA STEM inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus).",
          "contrastTag": "Evo 2 7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "biohub/esm3-sm-open-v1"
    ],
    "displayName": "ESM-3 (Generative Multimodal Protein Model)",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "ESM-3 (Generative Multimodal Protein Model) (biohub/esm3-sm-open-v1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via Evolutionary Protein Sequence & (4 architectural stages, multi-stage latent tensor pipeline; 2,572 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "biohub_esm3_sm_open_v1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Evolutionary Protein",
        "tooltip": "ESM-3 (Generative Multimodal Protein Model) (biohub/esm3-sm-open-v1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via Evolutionary Protein Sequence & (4 architectural stages, multi-stage latent tensor pipeline; 2,572 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ESM-3 (Generative Multimodal Protein Model) Live Walkthrough",
          "narration": "Traces ESM-3 (Generative Multimodal Protein Model) across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "biohub_esm3_sm_open_v1_a.spotlight",
          "title": "ESM-3 (Generative Multimodal Protein Model): Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ESM-3 (Generative Multimodal Protein Model) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "ESM-3 (Generative Multim",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "biohub/esmfold_v1"
    ],
    "displayName": "ESM-2 / ESMFold (Protein Language & Folding)",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "ESM-2 / ESMFold (Protein Language & Folding) (biohub/esmfold_v1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForProteinFolding (36 layers, D=2560; 195,226 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "biohub_esmfold_v1_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 40,
      "intermediate": 10240,
      "vocab": 33,
      "contextLength": 1026
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "36 layers / 40 heads",
        "tooltip": "ESM-2 / ESMFold (Protein Language & Folding) (biohub/esmfold_v1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForProteinFolding (36 layers, D=2560; 195,226 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ESM-2 / ESMFold (Protein Language & Folding) Live Walkthrough",
          "narration": "Traces ESM-2 / ESMFold (Protein Language & Folding) across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (36 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "biohub_esmfold_v1_arch.spotlight",
          "title": "ESM-2 / ESMFold (Protein Language & Folding): Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ESM-2 / ESMFold (Protein Language & Folding) (D=2560).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "ESM-2 / ESMFold (Protein",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "boltz-community/boltz-1"
    ],
    "displayName": "Boltz-1",
    "extendsSubFamily": "bio_omics.protein_structure_prediction",
    "curatedSummary": "Boltz-1 (boltz-community/boltz-1) implements Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) via Pairformer & SE All-Atom Protein (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "boltz_community_boltz_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Pairformer & SE All-Atom",
        "tooltip": "Boltz-1 (boltz-community/boltz-1) implements Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) via Pairformer & SE All-Atom Protein (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Boltz-1 Live Walkthrough",
          "narration": "Traces Boltz-1 across Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "boltz_community_boltz_1_.spotlight",
          "title": "Boltz-1: Single Sequence / MSA Representation + Pairwise Residue Matrix Init",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "s_i, z_{ij} = Emb(seq) + RelPos(i - j) [+ TemplateTorsion]",
          "narration": "Constructs 1D sequence representations AND the 2D N x N pairwise distance-orientation grid z_{ij} encoding residue pairs. Configured on Boltz-1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SINGLE + PAIR INIT inside Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1).",
          "contrastTag": "Boltz-1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "boltz-community/boltz-2"
    ],
    "displayName": "Boltz-2",
    "extendsSubFamily": "bio_omics.protein_structure_prediction",
    "curatedSummary": "Boltz-2 (boltz-community/boltz-2) implements Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) via Pairformer & SE All-Atom Protein (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "boltz_community_boltz_2_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Pairformer & SE All-Atom",
        "tooltip": "Boltz-2 (boltz-community/boltz-2) implements Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) via Pairformer & SE All-Atom Protein (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Boltz-2 Live Walkthrough",
          "narration": "Traces Boltz-2 across Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "boltz_community_boltz_2_.spotlight",
          "title": "Boltz-2: Single Sequence / MSA Representation + Pairwise Residue Matrix Init",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "s_i, z_{ij} = Emb(seq) + RelPos(i - j) [+ TemplateTorsion]",
          "narration": "Constructs 1D sequence representations AND the 2D N x N pairwise distance-orientation grid z_{ij} encoding residue pairs. Configured on Boltz-2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SINGLE + PAIR INIT inside Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1).",
          "contrastTag": "Boltz-2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "chaidiscovery/chai-1"
    ],
    "displayName": "Chai-1",
    "extendsSubFamily": "bio_omics.protein_structure_prediction",
    "curatedSummary": "Chai-1 (chaidiscovery/chai-1) implements Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) via Pairformer & SE All-Atom Protein (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "chaidiscovery_chai_1_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Pairformer & SE All-Atom",
        "tooltip": "Chai-1 (chaidiscovery/chai-1) implements Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) via Pairformer & SE All-Atom Protein (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Chai-1 Live Walkthrough",
          "narration": "Traces Chai-1 across Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "chaidiscovery_chai_1_arc.spotlight",
          "title": "Chai-1: Single Sequence / MSA Representation + Pairwise Residue Matrix Init",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "s_i, z_{ij} = Emb(seq) + RelPos(i - j) [+ TemplateTorsion]",
          "narration": "Constructs 1D sequence representations AND the 2D N x N pairwise distance-orientation grid z_{ij} encoding residue pairs. Configured on Chai-1 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SINGLE + PAIR INIT inside Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1).",
          "contrastTag": "Chai-1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/esm1v_t33_650M_UR90S_1"
    ],
    "displayName": "ESM-1v",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "ESM-1v (facebook/esm1v_t33_650M_UR90S_1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (33 layers, D=1280; 12,868 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_esm1v_t33_650m_ur90s_1_arch",
      "hidden": 1280,
      "layers": 33,
      "heads": 20,
      "intermediate": 5120,
      "vocab": 33,
      "contextLength": 1026
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "33 layers / 20 heads",
        "tooltip": "ESM-1v (facebook/esm1v_t33_650M_UR90S_1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (33 layers, D=1280; 12,868 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ESM-1v Live Walkthrough",
          "narration": "Traces ESM-1v across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (33 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_esm1v_t33_650m_.spotlight",
          "title": "ESM-1v: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ESM-1v (D=1280).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "ESM-1v",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/esm2_t12_35M_UR50D"
    ],
    "displayName": "esm2_t12_35M_UR50D",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "esm2_t12_35M_UR50D (facebook/esm2_t12_35M_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (12 layers, D=480; 238,574 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_esm2_t12_35m_ur50d_arch",
      "hidden": 480,
      "layers": 12,
      "heads": 20,
      "intermediate": 1920,
      "vocab": 33,
      "contextLength": 1026
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 20 heads",
        "tooltip": "esm2_t12_35M_UR50D (facebook/esm2_t12_35M_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (12 layers, D=480; 238,574 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "esm2_t12_35M_UR50D Live Walkthrough",
          "narration": "Traces esm2_t12_35M_UR50D across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (12 layers, D=480)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_esm2_t12_35m_ur.spotlight",
          "title": "esm2_t12_35M_UR50D: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on esm2_t12_35M_UR50D (D=480).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "esm2_t12_35M_UR50D",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/esm2_t33_650M_UR50D"
    ],
    "displayName": "ESM-2 650M",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "ESM-2 650M (facebook/esm2_t33_650M_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (33 layers, D=1280; 630,891 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_esm2_t33_650m_ur50d_arch",
      "hidden": 1280,
      "layers": 33,
      "heads": 20,
      "intermediate": 5120,
      "vocab": 33,
      "contextLength": 1026
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "33 layers / 20 heads",
        "tooltip": "ESM-2 650M (facebook/esm2_t33_650M_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (33 layers, D=1280; 630,891 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ESM-2 650M Live Walkthrough",
          "narration": "Traces ESM-2 650M across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (33 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_esm2_t33_650m_u.spotlight",
          "title": "ESM-2 650M: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ESM-2 650M (D=1280).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "ESM-2 650M",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/esm2_t36_3B_UR50D"
    ],
    "displayName": "ESM-2 3B",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "ESM-2 3B (facebook/esm2_t36_3B_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (36 layers, D=2560; 74,244 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_esm2_t36_3b_ur50d_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 40,
      "intermediate": 10240,
      "vocab": 33,
      "contextLength": 1026
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "36 layers / 40 heads",
        "tooltip": "ESM-2 3B (facebook/esm2_t36_3B_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (36 layers, D=2560; 74,244 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ESM-2 3B Live Walkthrough",
          "narration": "Traces ESM-2 3B across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (36 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_esm2_t36_3b_ur5.spotlight",
          "title": "ESM-2 3B: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ESM-2 3B (D=2560).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "ESM-2 3B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/esm2_t48_15B_UR50D"
    ],
    "displayName": "esm2_t48_15B_UR50D",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "esm2_t48_15B_UR50D (facebook/esm2_t48_15B_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (48 layers, D=5120; 2,203 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_esm2_t48_15b_ur50d_arch",
      "hidden": 5120,
      "layers": 48,
      "heads": 40,
      "intermediate": 20480,
      "vocab": 33,
      "contextLength": 1026
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "48 layers / 40 heads",
        "tooltip": "esm2_t48_15B_UR50D (facebook/esm2_t48_15B_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (48 layers, D=5120; 2,203 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "esm2_t48_15B_UR50D Live Walkthrough",
          "narration": "Traces esm2_t48_15B_UR50D across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (48 layers, D=5120)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_esm2_t48_15b_ur.spotlight",
          "title": "esm2_t48_15B_UR50D: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on esm2_t48_15B_UR50D (D=5120).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "esm2_t48_15B_UR50D",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/esm2_t6_8M_UR50D"
    ],
    "displayName": "esm2_t6_8M_UR50D",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "esm2_t6_8M_UR50D (facebook/esm2_t6_8M_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (6 layers, D=320; 353,987 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_esm2_t6_8m_ur50d_arch",
      "hidden": 320,
      "layers": 6,
      "heads": 20,
      "intermediate": 1280,
      "vocab": 33,
      "contextLength": 1026
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 20 heads",
        "tooltip": "esm2_t6_8M_UR50D (facebook/esm2_t6_8M_UR50D) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForMaskedLM (6 layers, D=320; 353,987 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "esm2_t6_8M_UR50D Live Walkthrough",
          "narration": "Traces esm2_t6_8M_UR50D across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (6 layers, D=320)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_esm2_t6_8m_ur50.spotlight",
          "title": "esm2_t6_8M_UR50D: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on esm2_t6_8M_UR50D (D=320).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "esm2_t6_8M_UR50D",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/esmfold_v1"
    ],
    "displayName": "ESMFold v1",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "ESMFold v1 (facebook/esmfold_v1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForProteinFolding (36 layers, D=2560; 195,226 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_esmfold_v1_arch",
      "hidden": 2560,
      "layers": 36,
      "heads": 40,
      "intermediate": 10240,
      "vocab": 33,
      "contextLength": 1026
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "36 layers / 40 heads",
        "tooltip": "ESMFold v1 (facebook/esmfold_v1) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via EsmForProteinFolding (36 layers, D=2560; 195,226 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ESMFold v1 Live Walkthrough",
          "narration": "Traces ESMFold v1 across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (36 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_esmfold_v1_arch.spotlight",
          "title": "ESMFold v1: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ESMFold v1 (D=2560).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "ESMFold v1",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "hugohrban/progen2-large"
    ],
    "displayName": "ProGen2 Large",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "ProGen2 Large (hugohrban/progen2-large) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via ProGenForCausalLM (32 layers, D=2560; 1,214 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "hugohrban_progen2_large_arch",
      "hidden": 2560,
      "layers": 32,
      "heads": 32,
      "vocab": 51200,
      "contextLength": 1024
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 32 heads",
        "tooltip": "ProGen2 Large (hugohrban/progen2-large) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via ProGenForCausalLM (32 layers, D=2560; 1,214 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ProGen2 Large Live Walkthrough",
          "narration": "Traces ProGen2 Large across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (32 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "hugohrban_progen2_large_.spotlight",
          "title": "ProGen2 Large: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on ProGen2 Large (D=2560).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "ProGen2 Large",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ibm/MoLFormer-XL-both-10pct"
    ],
    "displayName": "MoLFormer XL",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "MoLFormer XL (ibm/MoLFormer-XL-both-10pct) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via MolformerForMaskedLM (12 layers, D=768; 84,705 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ibm_molformer_xl_both_10pct_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 768,
      "vocab": 2362,
      "contextLength": 202
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "MoLFormer XL (ibm/MoLFormer-XL-both-10pct) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via MolformerForMaskedLM (12 layers, D=768; 84,705 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MoLFormer XL Live Walkthrough",
          "narration": "Traces MoLFormer XL across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_molformer_xl_both_10.spotlight",
          "title": "MoLFormer XL: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on MoLFormer XL (D=768).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "MoLFormer XL",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ibm-research/MoLFormer-XL-both-10pct"
    ],
    "displayName": "MoLFormer-XL-both-10pct",
    "extendsSubFamily": "bio_omics.protein_language_model",
    "curatedSummary": "MoLFormer-XL-both-10pct (ibm-research/MoLFormer-XL-both-10pct) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via MolformerForMaskedLM (12 layers, D=768; 84,705 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ibm_research_molformer_xl_both_10pct_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 768,
      "vocab": 2362,
      "contextLength": 202
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "MoLFormer-XL-both-10pct (ibm-research/MoLFormer-XL-both-10pct) implements Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) via MolformerForMaskedLM (12 layers, D=768; 84,705 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MoLFormer-XL-both-10pct Live Walkthrough",
          "narration": "Traces MoLFormer-XL-both-10pct across Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_research_molformer_x.spotlight",
          "title": "MoLFormer-XL-both-10pct: Amino-Acid Token Vocabulary & Structural / ESM RoPE Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = ResidueEmbed(seq_aa) [20 standard + special mask/chain tokens]",
          "narration": "Tokenizes 1D primary amino-acid sequences cleanly at single-residue resolution with rotary positional coordinates. Configured on MoLFormer-XL-both-10pct (D=768).",
          "insightCallout": "Transforms activations along RESIDUE + ROPE inside Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2).",
          "contrastTag": "MoLFormer-XL-both-10pct",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "zhihan1996/DNABERT-2-117M"
    ],
    "displayName": "DNABERT-2",
    "extendsSubFamily": "bio_omics.dna_genomic_language_model",
    "curatedSummary": "DNABERT-2 (zhihan1996/DNABERT-2-117M) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Long-Context & RC-Equivariant (12 layers, D=768; 118,144 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "zhihan1996_dnabert_2_117m_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 4096,
      "contextLength": 512
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "DNABERT-2 (zhihan1996/DNABERT-2-117M) implements Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) via Long-Context & RC-Equivariant (12 layers, D=768; 118,144 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DNABERT-2 Live Walkthrough",
          "narration": "Traces DNABERT-2 across Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "zhihan1996_dnabert_2_117.spotlight",
          "title": "DNABERT-2: Single-Nucleotide (A,C,G,T,N) / K-Mer / Genomic BPE Tokenizer",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E_0 = NucleotideEmbed(seq_dna) [+ ReverseComplementNorm]",
          "narration": "Embeds up to 1-million base-pair chromosomal tracks without quadratic attention bottlenecks (Evo 2 / HyenaDNA / NucleotideTransformer). Configured on DNABERT-2 (D=768).",
          "insightCallout": "Transforms activations along DNA / RNA STEM inside Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus).",
          "contrastTag": "DNABERT-2",
          "importance": 3
        }
      }
    ]
  }
])
