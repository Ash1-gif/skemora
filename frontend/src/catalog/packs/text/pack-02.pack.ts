import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "CohereLabs/North-Mini-Code-1.0"
    ],
    "displayName": "North Mini Code 30B-A3B",
    "extendsSubFamily": "text.causal_moe",
    "curatedSummary": "North Mini Code 30B-A3B (CohereLabs/North-Mini-Code-1.0) implements Sparse Mixture-of-Experts LLM via Cohere2MoeForCausalLM (49 layers, D=2048; 8,168 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "coherelabs_north_mini_code_1_0_arch",
      "hidden": 2048,
      "layers": 49,
      "heads": 32,
      "kvHeads": 4,
      "intermediate": 768,
      "vocab": 262144,
      "contextLength": 500000,
      "experts": 128,
      "activeExperts": 8
    }
  },
  {
    "repoIds": [
      "CohereLabs/aya-23-35B"
    ],
    "displayName": "Aya 23 35B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Aya 23 35B (CohereLabs/aya-23-35B) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 91 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "coherelabs_aya_23_35b_arch"
    }
  },
  {
    "repoIds": [
      "CohereLabs/aya-expanse-32b"
    ],
    "displayName": "Aya Expanse 32B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Aya Expanse 32B (CohereLabs/aya-expanse-32b) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 5,267 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "coherelabs_aya_expanse_32b_arch"
    }
  },
  {
    "repoIds": [
      "CohereLabs/c4ai-command-a-03-2025"
    ],
    "displayName": "Cohere Command A",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Cohere Command A (CohereLabs/c4ai-command-a-03-2025) implements Causal Dense LLM Decoder via Cohere2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 1,893 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "coherelabs_c4ai_command_a_03_2025_arch"
    }
  },
  {
    "repoIds": [
      "CohereLabs/c4ai-command-r-plus"
    ],
    "displayName": "Cohere Command R+",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Cohere Command R+ (CohereLabs/c4ai-command-r-plus) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 625 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "coherelabs_c4ai_command_r_plus_arch"
    }
  },
  {
    "repoIds": [
      "CohereLabs/c4ai-command-r-v01"
    ],
    "displayName": "Cohere Command R",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Cohere Command R (CohereLabs/c4ai-command-r-v01) implements Causal Parallel-Block LLM via CohereForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 59,775 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "coherelabs_c4ai_command_r_v01_arch"
    }
  },
  {
    "repoIds": [
      "CohereLabs/tiny-aya-base"
    ],
    "displayName": "Tiny Aya 3.35B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Tiny Aya 3.35B (CohereLabs/tiny-aya-base) implements Causal Dense LLM Decoder via Cohere2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 4,951 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "coherelabs_tiny_aya_base_arch"
    }
  },
  {
    "repoIds": [
      "DeepChem/ChemBERTa-77M-MLM"
    ],
    "displayName": "ChemBERTa 77M MLM",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "ChemBERTa 77M MLM (DeepChem/ChemBERTa-77M-MLM) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForMaskedLM (3 layers, D=384; 37,028 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "deepchem_chemberta_77m_mlm_arch",
      "hidden": 384,
      "layers": 3,
      "heads": 12,
      "intermediate": 464,
      "vocab": 600,
      "contextLength": 515
    }
  },
  {
    "repoIds": [
      "EleutherAI/gpt-j-6b"
    ],
    "displayName": "GPT-J 6B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "GPT-J 6B (EleutherAI/gpt-j-6b) implements Causal Parallel-Block LLM via GPTJForCausalLM (28 layers, D=4096; 81,676 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "eleutherai_gpt_j_6b_arch",
      "hidden": 4096,
      "layers": 28,
      "heads": 16,
      "vocab": 50400,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "EleutherAI/gpt-neo-125m"
    ],
    "displayName": "gpt-neo-125m",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "gpt-neo-125m (EleutherAI/gpt-neo-125m) implements Causal Dense LLM Decoder via GPTNeoForCausalLM (12 layers, D=768; 47,920 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "eleutherai_gpt_neo_125m_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 50257,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "EleutherAI/gpt-neo-2.7B"
    ],
    "displayName": "GPT-Neo 2.7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "GPT-Neo 2.7B (EleutherAI/gpt-neo-2.7B) implements Causal Dense LLM Decoder via GPTNeoForCausalLM (32 layers, D=2560; 10,463 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "eleutherai_gpt_neo_2_7b_arch",
      "hidden": 2560,
      "layers": 32,
      "heads": 20,
      "vocab": 50257,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "EleutherAI/gpt-neox-20b"
    ],
    "displayName": "GPT-NeoX-20B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "GPT-NeoX-20B (EleutherAI/gpt-neox-20b) implements Causal Parallel-Block LLM via GPTNeoXForCausalLM (44 layers, D=6144; 221,688 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "eleutherai_gpt_neox_20b_arch",
      "hidden": 6144,
      "layers": 44,
      "heads": 64,
      "intermediate": 24576,
      "vocab": 50432,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "EleutherAI/pythia-12b"
    ],
    "displayName": "Pythia 12B",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "Pythia 12B (EleutherAI/pythia-12b) implements Causal Parallel-Block LLM via GPTNeoXForCausalLM (36 layers, D=5120; 8,627 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "eleutherai_pythia_12b_arch",
      "hidden": 5120,
      "layers": 36,
      "heads": 40,
      "intermediate": 20480,
      "vocab": 50688,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "EleutherAI/pythia-410m"
    ],
    "displayName": "pythia-410m",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "pythia-410m (EleutherAI/pythia-410m) implements Causal Parallel-Block LLM via GPTNeoXForCausalLM (24 layers, D=1024; 142,236 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "eleutherai_pythia_410m_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 50304,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "EleutherAI/pythia-70m"
    ],
    "displayName": "pythia-70m",
    "extendsSubFamily": "text.causal_parallel_block",
    "curatedSummary": "pythia-70m (EleutherAI/pythia-70m) implements Causal Parallel-Block LLM via GPTNeoXForCausalLM (6 layers, D=512; 293,682 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "eleutherai_pythia_70m_arch",
      "hidden": 512,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048,
      "vocab": 50304,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "FacebookAI/roberta-base"
    ],
    "displayName": "RoBERTa Base",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "RoBERTa Base (FacebookAI/roberta-base) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForMaskedLM (12 layers, D=768; 7,452,353 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "facebookai_roberta_base_arch",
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
      "FacebookAI/roberta-large"
    ],
    "displayName": "RoBERTa Large",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "RoBERTa Large (FacebookAI/roberta-large) implements Bidirectional Encoder (Post-LN / Classic) via RobertaForMaskedLM (24 layers, D=1024; 2,733,706 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "facebookai_roberta_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 50265,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "FacebookAI/xlm-roberta-base"
    ],
    "displayName": "XLM-RoBERTa Base",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "XLM-RoBERTa Base (FacebookAI/xlm-roberta-base) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForMaskedLM (12 layers, D=768; 7,640,401 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "facebookai_xlm_roberta_base_arch",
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
      "FacebookAI/xlm-roberta-large"
    ],
    "displayName": "XLM-RoBERTa Large",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "XLM-RoBERTa Large (FacebookAI/xlm-roberta-large) implements Bidirectional Encoder (Post-LN / Classic) via XLMRobertaForMaskedLM (24 layers, D=1024; 3,756,288 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "facebookai_xlm_roberta_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 250002,
      "contextLength": 514
    }
  },
  {
    "repoIds": [
      "FreedomIntelligence/HuatuoGPT-o1-7B"
    ],
    "displayName": "HuatuoGPT-o1-7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "HuatuoGPT-o1-7B (FreedomIntelligence/HuatuoGPT-o1-7B) implements Causal Dense LLM Decoder via Qwen2ForCausalLM (28 layers, D=3584; 453 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "freedomintelligence_huatuogpt_o1_7b_arch",
      "hidden": 3584,
      "layers": 28,
      "heads": 28,
      "kvHeads": 4,
      "intermediate": 18944,
      "vocab": 152064,
      "contextLength": 32768
    }
  },
  {
    "repoIds": [
      "GSAI-ML/LLaDA-8B-Instruct"
    ],
    "displayName": "LLaDA / Dream 7B (Discrete Diffusion LLM)",
    "extendsSubFamily": "text.discrete_diffusion_lm",
    "curatedSummary": "LLaDA / Dream 7B (Discrete Diffusion LLM) (GSAI-ML/LLaDA-8B-Instruct) implements Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM) via LLaDAModelLM (4 architectural stages, D=4096; 72,938 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "gsai_ml_llada_8b_instruct_arch",
      "hidden": 4096,
      "vocab": 126464
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Masked Discrete",
        "tooltip": "LLaDA / Dream 7B (Discrete Diffusion LLM) (GSAI-ML/LLaDA-8B-Instruct) implements Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM) via LLaDAModelLM (4 architectural stages, D=4096; 72,938 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "LLaDA / Dream 7B (Discrete Diffusion LLM) Live Walkthrough",
          "narration": "Traces LLaDA / Dream 7B (Discrete Diffusion LLM) across Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM) (4 architectural stages, D=4096)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "gsai_ml_llada_8b_instruc.spotlight",
          "title": "LLaDA / Dream 7B (Discrete Diffusion LLM): Noisy [MASK] Token Canvas & Timestep Cond",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_t ~ MaskSchedule(x_0, p_mask = t), X_0 = E[x_t] + TimeEmbed(t)",
          "narration": "Constructs fixed-length token canvas partially corrupted with [MASK] tokens at noise ratio t in [0, 1]. Configured on LLaDA / Dream 7B (Discrete Diffusion LLM) (D=4096).",
          "insightCallout": "Transforms activations along MASK CANVAS inside Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM).",
          "contrastTag": "LLaDA / Dream 7B (Discre",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Goedel-LM/Goedel-Prover-V2-32B"
    ],
    "displayName": "Goedel-Prover-V2-32B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Goedel-Prover-V2-32B (Goedel-LM/Goedel-Prover-V2-32B) implements Causal Dense LLM Decoder via Qwen3ForCausalLM (64 layers, D=5120; 1,520 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "goedel_lm_goedel_prover_v2_32b_arch",
      "hidden": 5120,
      "layers": 64,
      "heads": 64,
      "kvHeads": 8,
      "intermediate": 25600,
      "vocab": 151936,
      "contextLength": 40960
    }
  },
  {
    "repoIds": [
      "HKUSTAudio/Llasa-3B"
    ],
    "displayName": "Llasa-3B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Llasa-3B (HKUSTAudio/Llasa-3B) implements Causal Dense LLM Decoder via LlamaForCausalLM (28 layers, D=3072; 352 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "hkustaudio_llasa_3b_arch",
      "hidden": 3072,
      "layers": 28,
      "heads": 24,
      "kvHeads": 8,
      "intermediate": 8192,
      "vocab": 193800,
      "contextLength": 131072
    }
  },
  {
    "repoIds": [
      "Helsinki-NLP/opus-mt-en-de"
    ],
    "displayName": "OPUS-MT EN-DE",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "OPUS-MT EN-DE (Helsinki-NLP/opus-mt-en-de) implements Sequence-to-Sequence Encoder-Decoder via MarianMTModel (6 layers, D=512; 290,019 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "helsinki_nlp_opus_mt_en_de_arch",
      "hidden": 512,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048,
      "vocab": 58101,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "Helsinki-NLP/opus-mt-en-es"
    ],
    "displayName": "opus-mt-en-es",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "opus-mt-en-es (Helsinki-NLP/opus-mt-en-es) implements Sequence-to-Sequence Encoder-Decoder via MarianMTModel (6 layers, D=512; 117,974 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "helsinki_nlp_opus_mt_en_es_arch",
      "hidden": 512,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048,
      "vocab": 65001,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "Helsinki-NLP/opus-mt-en-fr"
    ],
    "displayName": "OPUS-MT EN-FR",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "OPUS-MT EN-FR (Helsinki-NLP/opus-mt-en-fr) implements Sequence-to-Sequence Encoder-Decoder via MarianMTModel (6 layers, D=512; 222,751 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "helsinki_nlp_opus_mt_en_fr_arch",
      "hidden": 512,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048,
      "vocab": 59514,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "Helsinki-NLP/opus-mt-fr-en"
    ],
    "displayName": "OPUS-MT FR-EN",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "OPUS-MT FR-EN (Helsinki-NLP/opus-mt-fr-en) implements Sequence-to-Sequence Encoder-Decoder via MarianMTModel (6 layers, D=512; 315,844 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "helsinki_nlp_opus_mt_fr_en_arch",
      "hidden": 512,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048,
      "vocab": 59514,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "Helsinki-NLP/opus-mt-zh-en"
    ],
    "displayName": "OPUS-MT ZH-EN",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "OPUS-MT ZH-EN (Helsinki-NLP/opus-mt-zh-en) implements Sequence-to-Sequence Encoder-Decoder via MarianMTModel (6 layers, D=512; 111,642 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "helsinki_nlp_opus_mt_zh_en_arch",
      "hidden": 512,
      "layers": 6,
      "heads": 8,
      "intermediate": 2048,
      "vocab": 65001,
      "contextLength": 512
    }
  }
])
