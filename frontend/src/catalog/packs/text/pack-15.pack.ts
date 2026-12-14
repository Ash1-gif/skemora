import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "microsoft/BioGPT-Large"
    ],
    "displayName": "BioGPT Large",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "BioGPT Large (microsoft/BioGPT-Large) implements Causal Dense LLM Decoder via BioGptForCausalLM (48 layers, D=1600; 1,548 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "microsoft_biogpt_large_arch",
      "hidden": 1600,
      "layers": 48,
      "heads": 25,
      "intermediate": 6400,
      "vocab": 57717,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "microsoft/BiomedNLP-BiomedBERT-base-uncased-abstract-fulltext"
    ],
    "displayName": "PubMedBERT",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "PubMedBERT (microsoft/BiomedNLP-BiomedBERT-base-uncased-abstract-fulltext) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (12 layers, D=768; 1,950,031 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "microsoft_biomednlp_biomedbert_base_uncased_abstract_fulltext_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "microsoft/Orca-2-13b"
    ],
    "displayName": "Orca 2 13B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Orca 2 13B (microsoft/Orca-2-13b) implements Causal Dense LLM Decoder via LlamaForCausalLM (40 layers, D=5120; 1,138 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "microsoft_orca_2_13b_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "kvHeads": 40,
      "intermediate": 13824,
      "vocab": 32003,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "microsoft/Phi-3-medium-128k-instruct"
    ],
    "displayName": "Phi-3 Medium 128K",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Phi-3 Medium 128K (microsoft/Phi-3-medium-128k-instruct) implements Causal Dense LLM Decoder via Phi3ForCausalLM (40 layers, D=5120; 7,401 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_phi_3_medium_128k_instruct_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "kvHeads": 10,
      "intermediate": 17920,
      "vocab": 32064,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "microsoft/Phi-3-medium-4k-instruct"
    ],
    "displayName": "Phi-3-medium-4k-instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Phi-3-medium-4k-instruct (microsoft/Phi-3-medium-4k-instruct) implements Causal Dense LLM Decoder via Phi3ForCausalLM (40 layers, D=5120; 13,650 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_phi_3_medium_4k_instruct_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "kvHeads": 10,
      "intermediate": 17920,
      "vocab": 32064,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "microsoft/Phi-3-mini-128k-instruct"
    ],
    "displayName": "Phi-3-mini-128k-instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Phi-3-mini-128k-instruct (microsoft/Phi-3-mini-128k-instruct) implements Causal Dense LLM Decoder via Phi3ForCausalLM (32 layers, D=3072; 148,400 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_phi_3_mini_128k_instruct_arch",
      "hidden": 3072,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 8192,
      "vocab": 32064,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "microsoft/Phi-3-mini-4k-instruct"
    ],
    "displayName": "Phi-3 Mini 4K",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Phi-3 Mini 4K (microsoft/Phi-3-mini-4k-instruct) implements Causal Dense LLM Decoder via Phi3ForCausalLM (32 layers, D=3072; 279,277 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_phi_3_mini_4k_instruct_arch",
      "hidden": 3072,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 8192,
      "vocab": 32064,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "microsoft/Phi-3.5-MoE-instruct"
    ],
    "displayName": "Phi-3.5 MoE",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Phi-3.5 MoE (microsoft/Phi-3.5-MoE-instruct) implements Sparse Mixture-of-Experts LLM via PhiMoEForCausalLM (32 layers, D=4096; 21,210 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_phi_3_5_moe_instruct_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 6400,
      "vocab": 32064,
      "contextLength": 131072,
      "experts": 16,
      "activeExperts": 2
    }
  },
  {
    "repoIds": [
      "microsoft/Phi-3.5-mini-instruct"
    ],
    "displayName": "Phi-3.5 Mini",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Phi-3.5 Mini (microsoft/Phi-3.5-mini-instruct) implements Causal Dense LLM Decoder via Phi3ForCausalLM (32 layers, D=3072; 131,591 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_phi_3_5_mini_instruct_arch",
      "hidden": 3072,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 8192,
      "vocab": 32064,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "microsoft/Phi-4-mini-instruct"
    ],
    "displayName": "Phi-4-mini (3.8B)",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Phi-4-mini (3.8B) (microsoft/Phi-4-mini-instruct) implements Causal Dense LLM Decoder via Phi3ForCausalLM (32 layers, D=3072; 289,488 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_phi_4_mini_instruct_arch",
      "hidden": 3072,
      "layers": 32,
      "heads": 24,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 200064,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "microsoft/Phi-4-reasoning"
    ],
    "displayName": "Phi-4-reasoning",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Phi-4-reasoning (microsoft/Phi-4-reasoning) implements Causal Dense LLM Decoder via Phi3ForCausalLM (40 layers, D=5120; 22,909 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_phi_4_reasoning_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "kvHeads": 10,
      "intermediate": 17920,
      "vocab": 100352,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "microsoft/biogpt"
    ],
    "displayName": "BioGPT",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "BioGPT (microsoft/biogpt) implements Causal Dense LLM Decoder via BioGptForCausalLM (24 layers, D=1024; 13,235 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_biogpt_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 42384,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "microsoft/bitnet-b1.58-2B-4T"
    ],
    "displayName": "BitNet 1.58-bit Ternary LLM",
    "extendsSubFamily": "text.causal_ternary_bitnet",
    "curatedSummary": "BitNet 1.58-bit Ternary LLM (microsoft/bitnet-b1.58-2B-4T) implements 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58) via BitNetForCausalLM (30 layers, D=2560; 9,317 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_bitnet_b1_58_2b_4t_arch",
      "hidden": 2560,
      "layers": 30,
      "heads": 20,
      "kvHeads": 5,
      "intermediate": 6912,
      "vocab": 128256,
      "contextLength": 4096
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "30 layers / 20 heads (5 KV)",
        "tooltip": "BitNet 1.58-bit Ternary LLM (microsoft/bitnet-b1.58-2B-4T) implements 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58) via BitNetForCausalLM (30 layers, D=2560; 9,317 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BitNet 1.58-bit Ternary LLM Live Walkthrough",
          "narration": "Traces BitNet 1.58-bit Ternary LLM across 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58) (30 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_bitnet_b1_58_2.spotlight",
          "title": "BitNet 1.58-bit Ternary LLM: Token Embedding & SubLN Activation Scale",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_q = RoundClip(x * 127 / max(|x|), -128, 127)",
          "narration": "Embeds tokens into BF16 residual vectors and quantizes per-token activations dynamically to symmetric INT8 via AbsMax scaling. Configured on BitNet 1.58-bit Ternary LLM (D=2560).",
          "insightCallout": "Transforms activations along EMBED + INT8 inside 1.58-Bit Ternary Weight {-1, 0, +1} LLM (BitNet b1.58).",
          "contrastTag": "BitNet 1.58-bit Ternary ",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/codebert-base"
    ],
    "displayName": "codebert-base",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "codebert-base (microsoft/codebert-base) implements Bidirectional Encoder (Post-LN / Classic) via RobertaModel (12 layers, D=768; 151,016 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_codebert_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50265,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "microsoft/deberta-base"
    ],
    "displayName": "deberta-base",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "deberta-base (microsoft/deberta-base) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 35,424 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_deberta_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50265,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "microsoft/deberta-v3-base"
    ],
    "displayName": "DeBERTa v3 Base",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "DeBERTa v3 Base (microsoft/deberta-v3-base) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 1,711,609 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "microsoft_deberta_v3_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 128100,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "microsoft/deberta-v3-large"
    ],
    "displayName": "DeBERTa v3 Large",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "DeBERTa v3 Large (microsoft/deberta-v3-large) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (24 layers, D=1024; 589,976 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_deberta_v3_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 128100,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "microsoft/mdeberta-v3-base"
    ],
    "displayName": "DeBERTa-v3 / mDeBERTa-v3",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "DeBERTa-v3 / mDeBERTa-v3 (microsoft/mdeberta-v3-base) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 5,628,868 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "microsoft_mdeberta_v3_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 251000,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "microsoft/phi-1"
    ],
    "displayName": "Phi-1",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Phi-1 (microsoft/phi-1) implements Causal Parallel-Block LLM via PhiForCausalLM (24 layers, D=2048; 9,772 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_phi_1_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 32,
      "intermediate": 8192,
      "vocab": 51200,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "microsoft/phi-1_5"
    ],
    "displayName": "Phi-1.5",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Phi-1.5 (microsoft/phi-1_5) implements Causal Parallel-Block LLM via PhiForCausalLM (24 layers, D=2048; 72,958 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "microsoft_phi_1_5_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 32,
      "intermediate": 8192,
      "vocab": 51200,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "microsoft/phi-2"
    ],
    "displayName": "Phi-2",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Phi-2 (microsoft/phi-2) implements Causal Parallel-Block LLM via PhiForCausalLM (32 layers, D=2560; 167,963 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_phi_2_arch",
      "hidden": 2560,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 10240,
      "vocab": 51200,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "microsoft/phi-4"
    ],
    "displayName": "Phi-4 (14B)",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Phi-4 (14B) (microsoft/phi-4) implements Causal Dense LLM Decoder via Phi3ForCausalLM (40 layers, D=5120; 232,124 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "microsoft_phi_4_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 40,
      "kvHeads": 10,
      "intermediate": 17920,
      "vocab": 100352,
      "contextLength": 16384
    }
  },
  {
    "repoIds": [
      "microsoft/prophetnet-large-uncased"
    ],
    "displayName": "ProphetNet",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "ProphetNet (microsoft/prophetnet-large-uncased) implements Sequence-to-Sequence Encoder-Decoder via ProphetNetForConditionalGeneration (3 architectural stages, D=1024; 3,266 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "microsoft_prophetnet_large_uncased_arch",
      "hidden": 1024,
      "intermediate": 4096,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "mistralai/Codestral-22B-v0.1"
    ],
    "displayName": "Codestral 22B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Codestral 22B (mistralai/Codestral-22B-v0.1) implements Causal Dense LLM Decoder via MistralForCausalLM (56 layers, D=6144; 3,865 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "mistralai_codestral_22b_v0_1_arch",
      "hidden": 6144,
      "layers": 56,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 16384,
      "vocab": 32768,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "mistralai/Devstral-Small-2505"
    ],
    "displayName": "Devstral Small 24B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Devstral Small 24B (mistralai/Devstral-Small-2505) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 2,692 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "mistralai_devstral_small_2505_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 32768,
      "vocab": 131072,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "mistralai/Devstral-Small-2507"
    ],
    "displayName": "Devstral Small 2507",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Devstral Small 2507 (mistralai/Devstral-Small-2507) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 5,286 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "mistralai_devstral_small_2507_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 32768,
      "vocab": 131072,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "mistralai/Magistral-Small-2506"
    ],
    "displayName": "Magistral-Small-2506",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Magistral-Small-2506 (mistralai/Magistral-Small-2506) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 4,168 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "mistralai_magistral_small_2506_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 32768,
      "vocab": 131072,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "mistralai/Mamba-Codestral-7B-v0.1"
    ],
    "displayName": "Codestral Mamba 7B",
    "extendsSubFamily": "text.pure_ssm_mamba",
    "curatedSummary": "Codestral Mamba 7B (mistralai/Mamba-Codestral-7B-v0.1) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via Mamba2ForCausalLM (64 layers, D=4096; 19,836 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "mistralai_mamba_codestral_7b_v0_1_arch",
      "hidden": 4096,
      "layers": 64,
      "heads": 128,
      "intermediate": 8192,
      "vocab": 32768
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "64 layers / 128 heads",
        "tooltip": "Codestral Mamba 7B (mistralai/Mamba-Codestral-7B-v0.1) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via Mamba2ForCausalLM (64 layers, D=4096; 19,836 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Codestral Mamba 7B Live Walkthrough",
          "narration": "Traces Codestral Mamba 7B across Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) (64 layers, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "mistralai_mamba_codestra.spotlight",
          "title": "Codestral Mamba 7B: Token Embedding & Pre-RMSNorm",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = RMSNorm(Embed_tokens[ids])",
          "narration": "Maps token IDs to continuous embeddings without explicit additive positional vectors; sequence order arises from causal convolution and recurrent scan decay. Configured on Codestral Mamba 7B (D=4096).",
          "insightCallout": "Transforms activations along SSM EMBED inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena).",
          "contrastTag": "Codestral Mamba 7B",
          "importance": 3
        }
      }
    ]
  }
])
