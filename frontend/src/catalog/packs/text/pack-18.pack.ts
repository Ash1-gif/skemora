import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "ornith-ai/Ornith-1.5-35B-A3B"
    ],
    "displayName": "Ornith 1.5 35B-A3B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Ornith 1.5 35B-A3B (ornith-ai/Ornith-1.5-35B-A3B) implements Sparse Mixture-of-Experts LLM via Qwen3_5MoeForConditionalGeneration (40 layers, D=2048; 360,564 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "ornith_ai_ornith_1_5_35b_a3b_arch",
      "hidden": 2048,
      "layers": 40,
      "heads": 16,
      "kvHeads": 2,
      "intermediate": 4304,
      "vocab": 248320,
      "contextLength": 262144,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "papluca/xlm-roberta-base-language-detection"
    ],
    "displayName": "xlm-roberta-base-language-detection",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "xlm-roberta-base-language-detection (papluca/xlm-roberta-base-language-detection) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForSequenceClassification (12 layers, D=768; 102,260 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "papluca_xlm_roberta_base_language_detection_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 250002,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "poolside/Laguna-S-2.1"
    ],
    "displayName": "Laguna S 2.1",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Laguna S 2.1 (poolside/Laguna-S-2.1) implements Sparse Mixture-of-Experts LLM via LagunaForCausalLM (48 layers, D=3072; 18,505 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "poolside_laguna_s_2_1_arch",
      "hidden": 3072,
      "layers": 48,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 12288,
      "vocab": 100352,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 10
    }
  },
  {
    "repoIds": [
      "poolside/Laguna-XS-2.1"
    ],
    "displayName": "Laguna XS 2.1",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Laguna XS 2.1 (poolside/Laguna-XS-2.1) implements Sparse Mixture-of-Experts LLM via LagunaForCausalLM (40 layers, D=2048; 14,378 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "poolside_laguna_xs_2_1_arch",
      "hidden": 2048,
      "layers": 40,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 100352,
      "contextLength": 262144,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "poolside/Laguna-XS.2"
    ],
    "displayName": "Laguna XS.2",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Laguna XS.2 (poolside/Laguna-XS.2) implements Sparse Mixture-of-Experts LLM via LagunaForCausalLM (40 layers, D=2048; 15,215 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "poolside_laguna_xs_2_arch",
      "hidden": 2048,
      "layers": 40,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 100352,
      "contextLength": 262144,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "reflection/Beam-1.0-501B-A23B"
    ],
    "displayName": "Reflection Beam 501B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Reflection Beam 501B (reflection/Beam-1.0-501B-A23B) implements Sparse Mixture-of-Experts LLM via BeamForCausalLM (52 layers, D=5120; 13,465 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "reflection_beam_1_0_501b_a23b_arch",
      "hidden": 5120,
      "layers": 52,
      "heads": 48,
      "kvHeads": 8,
      "intermediate": 20480,
      "vocab": 151936,
      "contextLength": 1048576,
      "experts": 256,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "replit/replit-code-v1-3b"
    ],
    "displayName": "Replit Code v1 3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Replit Code v1 3B (replit/replit-code-v1-3b) implements Causal Dense LLM Decoder via MPTForCausalLM (3 architectural stages, D=2560; 2,042 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "replit_replit_code_v1_3b_arch",
      "hidden": 2560,
      "vocab": 32768,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "sarvamai/sarvam-1"
    ],
    "displayName": "Sarvam-1 (2B)",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Sarvam-1 (2B) (sarvamai/sarvam-1) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=2048; 5,569 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "sarvamai_sarvam_1_arch",
      "hidden": 2048,
      "layers": 28,
      "heads": 16,
      "kvHeads": 8,
      "intermediate": 11008,
      "vocab": 68096,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "sarvamai/sarvam-105b"
    ],
    "displayName": "Sarvam 105B",
    "extendsSubFamily": "text.causal_mla",
    "curatedSummary": "Sarvam 105B (sarvamai/sarvam-105b) implements Multi-Head Latent Attention (MLA) MoE LLM via SarvamMLAForCausalLM (32 layers, D=4096; 3,831 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "sarvamai_sarvam_105b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 64,
      "intermediate": 16384,
      "vocab": 262144,
      "contextLength": 131072,
      "experts": 128,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "sarvamai/sarvam-30b"
    ],
    "displayName": "Sarvam 30B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Sarvam 30B (sarvamai/sarvam-30b) implements Sparse Mixture-of-Experts LLM via SarvamMoEForCausalLM (19 layers, D=4096; 4,576 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "sarvamai_sarvam_30b_arch",
      "hidden": 4096,
      "layers": 19,
      "heads": 64,
      "kvHeads": 4,
      "intermediate": 8192,
      "vocab": 262144,
      "contextLength": 131072,
      "experts": 128,
      "activeExperts": 6
    }
  },
  {
    "repoIds": [
      "sarvamai/sarvam-m"
    ],
    "displayName": "Sarvam-M",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Sarvam-M (sarvamai/sarvam-m) implements Causal Dense LLM Decoder via MistralForCausalLM (40 layers, D=5120; 4,463 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "sarvamai_sarvam_m_arch",
      "hidden": 5120,
      "layers": 40,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 32768,
      "vocab": 131072,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "scb10x/llama3.1-typhoon2-8b-instruct"
    ],
    "displayName": "llama3.1-typhoon2-8b-instruct",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "llama3.1-typhoon2-8b-instruct (scb10x/llama3.1-typhoon2-8b-instruct) implements Causal Dense LLM Decoder via LlamaForCausalLM (32 layers, D=4096; 1,279 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "scb10x_llama3_1_typhoon2_8b_instruct_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 128256,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "sentence-transformers/LaBSE"
    ],
    "displayName": "LaBSE",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "LaBSE (sentence-transformers/LaBSE) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=768; 921,628 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "sentence_transformers_labse_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 501153,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "sentence-transformers/all-MiniLM-L12-v2"
    ],
    "displayName": "all-MiniLM-L12-v2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "all-MiniLM-L12-v2 (sentence-transformers/all-MiniLM-L12-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=384; 2,627,426 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "sentence_transformers_all_minilm_l12_v2_arch",
      "hidden": 384,
      "layers": 12,
      "heads": 12,
      "intermediate": 1536,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "sentence-transformers/all-MiniLM-L6-v2"
    ],
    "displayName": "all-MiniLM / all-mpnet / BGE-v1.5 / E5 (Sentence-Transformers)",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "all-MiniLM / all-mpnet / BGE-v1.5 / E5 (Sentence-Transformers) (sentence-transformers/all-MiniLM-L6-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (6 layers, D=384; 148,250,259 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "sentence_transformers_all_minilm_l6_v2_arch",
      "hidden": 384,
      "layers": 6,
      "heads": 12,
      "intermediate": 1536,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "sentence-transformers/all-mpnet-base-v2"
    ],
    "displayName": "all-mpnet-base-v2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "all-mpnet-base-v2 (sentence-transformers/all-mpnet-base-v2) implements Bidirectional Encoder (Post-LN / Classic) via MPNetForMaskedLM (12 layers, D=768; 17,212,909 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "sentence_transformers_all_mpnet_base_v2_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 30527,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "sentence-transformers/multi-qa-MiniLM-L6-cos-v1"
    ],
    "displayName": "multi-qa-MiniLM-L6-cos-v1",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "multi-qa-MiniLM-L6-cos-v1 (sentence-transformers/multi-qa-MiniLM-L6-cos-v1) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (6 layers, D=384; 818,829 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "sentence_transformers_multi_qa_minilm_l6_cos_v1_arch",
      "hidden": 384,
      "layers": 6,
      "heads": 12,
      "intermediate": 1536,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"
    ],
    "displayName": "paraphrase-multilingual-MiniLM-L12-v2",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "paraphrase-multilingual-MiniLM-L12-v2 (sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2) implements Bidirectional Encoder (Post-LN / Classic) via BertModel (12 layers, D=384; 23,332,434 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "sentence_transformers_paraphrase_multilingual_minilm_l12_v2_arch",
      "hidden": 384,
      "layers": 12,
      "heads": 12,
      "intermediate": 1536,
      "vocab": 250037,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "seyonec/ChemBERTa-zinc-base-v1"
    ],
    "displayName": "ChemBERTa",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "ChemBERTa (seyonec/ChemBERTa-zinc-base-v1) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForMaskedLM (6 layers, D=768; 122,112 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "seyonec_chemberta_zinc_base_v1_arch",
      "hidden": 768,
      "layers": 6,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 767,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "sshleifer/distilbart-cnn-12-6"
    ],
    "displayName": "distilbart-cnn-12-6",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "distilbart-cnn-12-6 (sshleifer/distilbart-cnn-12-6) implements Sequence-to-Sequence Encoder-Decoder via BartForConditionalGeneration (12 layers, D=1024; 123,045 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "sshleifer_distilbart_cnn_12_6_arch",
      "hidden": 1024,
      "layers": 12,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 50264,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "stabilityai/stable-code-3b"
    ],
    "displayName": "Stable Code 3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Stable Code 3B (stabilityai/stable-code-3b) implements Causal Dense LLM Decoder via StableLmForCausalLM (32 layers, D=2560; 18,537 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "stabilityai_stable_code_3b_arch",
      "hidden": 2560,
      "layers": 32,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 6912,
      "vocab": 50304,
      "contextLength": 16384
    }
  },
  {
    "repoIds": [
      "stabilityai/stablelm-2-1_6b"
    ],
    "displayName": "stablelm-2-1_6b",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "stablelm-2-1_6b (stabilityai/stablelm-2-1_6b) implements Causal Dense LLM Decoder via StableLmForCausalLM (24 layers, D=2048; 11,320 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "stabilityai_stablelm_2_1_6b_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 5632,
      "vocab": 100352,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "stanford-crfm/BioMedLM"
    ],
    "displayName": "BioMedLM",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "BioMedLM (stanford-crfm/BioMedLM) implements Causal Dense LLM Decoder via GPT2LMHeadModel (32 layers, D=2560; 1,780 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "stanford_crfm_biomedlm_arch",
      "hidden": 2560,
      "layers": 32,
      "heads": 20,
      "vocab": 28896,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "state-spaces/mamba-130m-hf"
    ],
    "displayName": "mamba-130m-hf",
    "extendsSubFamily": "text.pure_ssm_mamba",
    "curatedSummary": "mamba-130m-hf (state-spaces/mamba-130m-hf) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via MambaForCausalLM (24 layers, D=768; 42,382 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "state_spaces_mamba_130m_hf_arch",
      "hidden": 768,
      "layers": 24,
      "intermediate": 1536,
      "vocab": 50280
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers",
        "tooltip": "mamba-130m-hf (state-spaces/mamba-130m-hf) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via MambaForCausalLM (24 layers, D=768; 42,382 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "mamba-130m-hf Live Walkthrough",
          "narration": "Traces mamba-130m-hf across Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) (24 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "state_spaces_mamba_130m_.spotlight",
          "title": "mamba-130m-hf: Token Embedding & Pre-RMSNorm",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = RMSNorm(Embed_tokens[ids])",
          "narration": "Maps token IDs to continuous embeddings without explicit additive positional vectors; sequence order arises from causal convolution and recurrent scan decay. Configured on mamba-130m-hf (D=768).",
          "insightCallout": "Transforms activations along SSM EMBED inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena).",
          "contrastTag": "mamba-130m-hf",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "state-spaces/mamba-2.8b-hf"
    ],
    "displayName": "Mamba-2.8B",
    "extendsSubFamily": "text.pure_ssm_mamba",
    "curatedSummary": "Mamba-2.8B (state-spaces/mamba-2.8b-hf) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via MambaForCausalLM (64 layers, D=2560; 3,254 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "state_spaces_mamba_2_8b_hf_arch",
      "hidden": 2560,
      "layers": 64,
      "intermediate": 5120,
      "vocab": 50280
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "64 layers",
        "tooltip": "Mamba-2.8B (state-spaces/mamba-2.8b-hf) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via MambaForCausalLM (64 layers, D=2560; 3,254 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Mamba-2.8B Live Walkthrough",
          "narration": "Traces Mamba-2.8B across Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) (64 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "state_spaces_mamba_2_8b_.spotlight",
          "title": "Mamba-2.8B: Token Embedding & Pre-RMSNorm",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = RMSNorm(Embed_tokens[ids])",
          "narration": "Maps token IDs to continuous embeddings without explicit additive positional vectors; sequence order arises from causal convolution and recurrent scan decay. Configured on Mamba-2.8B (D=2560).",
          "insightCallout": "Transforms activations along SSM EMBED inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena).",
          "contrastTag": "Mamba-2.8B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "state-spaces/mamba2-2.7b"
    ],
    "displayName": "Mamba-2 2.7B",
    "extendsSubFamily": "text.pure_ssm_mamba",
    "curatedSummary": "Mamba-2 2.7B (state-spaces/mamba2-2.7b) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via Selective State-Space Sequence (64 layers, D=2560; 1,422 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "state_spaces_mamba2_2_7b_arch",
      "hidden": 2560,
      "layers": 64,
      "vocab": 50277
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "64 layers",
        "tooltip": "Mamba-2 2.7B (state-spaces/mamba2-2.7b) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via Selective State-Space Sequence (64 layers, D=2560; 1,422 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Mamba-2 2.7B Live Walkthrough",
          "narration": "Traces Mamba-2 2.7B across Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) (64 layers, D=2560)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "state_spaces_mamba2_2_7b.spotlight",
          "title": "Mamba-2 2.7B: Token Embedding & Pre-RMSNorm",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = RMSNorm(Embed_tokens[ids])",
          "narration": "Maps token IDs to continuous embeddings without explicit additive positional vectors; sequence order arises from causal convolution and recurrent scan decay. Configured on Mamba-2 2.7B (D=2560).",
          "insightCallout": "Transforms activations along SSM EMBED inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena).",
          "contrastTag": "Mamba-2 2.7B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "stepfun-ai/Step-3.5-Flash"
    ],
    "displayName": "Step 3.5 Flash 196B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "Step 3.5 Flash 196B (stepfun-ai/Step-3.5-Flash) implements Sparse Mixture-of-Experts LLM via Step3p5ForCausalLM (45 layers, D=4096; 177,816 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "stepfun_ai_step_3_5_flash_arch",
      "hidden": 4096,
      "layers": 45,
      "heads": 64,
      "intermediate": 11264,
      "vocab": 128896,
      "contextLength": 262144,
      "experts": 288,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "teknium/OpenHermes-2.5-Mistral-7B"
    ],
    "displayName": "OpenHermes 2.5 Mistral 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OpenHermes 2.5 Mistral 7B (teknium/OpenHermes-2.5-Mistral-7B) implements Causal Dense LLM Decoder via MistralForCausalLM (32 layers, D=4096; 3,300 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "teknium_openhermes_2_5_mistral_7b_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 32,
      "kvHeads": 8,
      "intermediate": 14336,
      "vocab": 32002,
      "contextLength": 32768
    }
  }
])
