import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "dunzhang/stella_en_400M_v5"
    ],
    "displayName": "stella_en_400M_v5",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "stella_en_400M_v5 (dunzhang/stella_en_400M_v5) implements Bidirectional Encoder (Post-LN / Classic) via NewModel (24 layers, D=1024; 68,091 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "dunzhang_stella_en_400m_v5_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 30528,
      "contextLength": 8192
    }
  },
  {
    "repoIds": [
      "emilyalsentzer/Bio_ClinicalBERT"
    ],
    "displayName": "ClinicalBERT",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "ClinicalBERT (emilyalsentzer/Bio_ClinicalBERT) implements Bidirectional Encoder (Post-LN / Classic) via Bidirectional Encoder (12 layers, D=768; 2,337,316 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "emilyalsentzer_bio_clinicalbert_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 28996,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "epfl-llm/meditron-7b"
    ],
    "displayName": "meditron-7b",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "meditron-7b (epfl-llm/meditron-7b) implements Causal Dense LLM Decoder via LlamaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 517 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "epfl_llm_meditron_7b_arch"
    }
  },
  {
    "repoIds": [
      "facebook/bart-large-cnn"
    ],
    "displayName": "BART Large CNN",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "BART Large CNN (facebook/bart-large-cnn) implements Sequence-to-Sequence Encoder-Decoder via BartForConditionalGeneration (12 layers, D=1024; 1,002,280 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "facebook_bart_large_cnn_arch",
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
      "facebook/bart-large-mnli"
    ],
    "displayName": "bart-large-mnli",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "bart-large-mnli (facebook/bart-large-mnli) implements Sequence-to-Sequence Encoder-Decoder via BartForSequenceClassification (12 layers, D=1024; 2,780,024 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "facebook_bart_large_mnli_arch",
      "hidden": 1024,
      "layers": 12,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 50265,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "facebook/bart-large"
    ],
    "displayName": "BART Large",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "BART Large (facebook/bart-large) implements Sequence-to-Sequence Encoder-Decoder via BartModel (12 layers, D=1024; 48,753 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_bart_large_arch",
      "hidden": 1024,
      "layers": 12,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 50265,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "facebook/fasttext-language-identification"
    ],
    "displayName": "FastText",
    "extendsSubFamily": "text.vanilla_recurrent",
    "curatedSummary": "FastText (facebook/fasttext-language-identification) implements Classical Elman Recurrent Neural Network (RNN) via Classical Elman Recurrent Neural (4 architectural stages, multi-stage latent tensor pipeline; 347,631 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_fasttext_language_identification_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Classical Elman Recurrent",
        "tooltip": "FastText (facebook/fasttext-language-identification) implements Classical Elman Recurrent Neural Network (RNN) via Classical Elman Recurrent Neural (4 architectural stages, multi-stage latent tensor pipeline; 347,631 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "FastText Live Walkthrough",
          "narration": "Traces FastText across Classical Elman Recurrent Neural Network (RNN) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_fasttext_langua.spotlight",
          "title": "FastText: Sequence Embedding / Vector Input Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_t = Embed(token_t) in R^{B x D_in}",
          "narration": "Embeds discrete sequence indices or scalar frames into dense vectors x_1 .. x_T. Configured on FastText (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SEQ INPUT inside Classical Elman Recurrent Neural Network (RNN).",
          "contrastTag": "FastText",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/incoder-6B"
    ],
    "displayName": "InCoder 6B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "InCoder 6B (facebook/incoder-6B) implements Causal Dense LLM Decoder via XGLMForCausalLM (32 layers, D=4096; 453 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "facebook_incoder_6b_arch",
      "hidden": 4096,
      "layers": 32,
      "intermediate": 16384,
      "vocab": 50518,
      "contextLength": 2049
    }
  },
  {
    "repoIds": [
      "facebook/m2m100_418M"
    ],
    "displayName": "m2m100_418M",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "m2m100_418M (facebook/m2m100_418M) implements Sequence-to-Sequence Encoder-Decoder via M2M100ForConditionalGeneration (12 layers, D=1024; 219,220 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_m2m100_418m_arch",
      "hidden": 1024,
      "layers": 12,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 128112,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "facebook/mbart-large-50-many-to-many-mmt"
    ],
    "displayName": "mBART-50",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "mBART-50 (facebook/mbart-large-50-many-to-many-mmt) implements Sequence-to-Sequence Encoder-Decoder via MBartForConditionalGeneration (12 layers, D=1024; 293,325 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_mbart_large_50_many_to_many_mmt_arch",
      "hidden": 1024,
      "layers": 12,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 250054,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "facebook/nllb-200-3.3B"
    ],
    "displayName": "NLLB-200 3.3B",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "NLLB-200 3.3B (facebook/nllb-200-3.3B) implements Sequence-to-Sequence Encoder-Decoder via M2M100ForConditionalGeneration (24 layers, D=2048; 195,055 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_nllb_200_3_3b_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 16,
      "intermediate": 8192,
      "vocab": 256206,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "facebook/nllb-200-distilled-1.3B"
    ],
    "displayName": "NLLB-200 Distilled 1.3B",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "NLLB-200 Distilled 1.3B (facebook/nllb-200-distilled-1.3B) implements Sequence-to-Sequence Encoder-Decoder via M2M100ForConditionalGeneration (24 layers, D=1024; 214,015 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_nllb_200_distilled_1_3b_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 8192,
      "vocab": 256206,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "facebook/nllb-200-distilled-600M"
    ],
    "displayName": "NLLB-200 Distilled 600M",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "NLLB-200 Distilled 600M (facebook/nllb-200-distilled-600M) implements Sequence-to-Sequence Encoder-Decoder via M2M100ForConditionalGeneration (12 layers, D=1024; 539,395 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_nllb_200_distilled_600m_arch",
      "hidden": 1024,
      "layers": 12,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 256206,
      "contextLength": 1024
    }
  },
  {
    "repoIds": [
      "facebook/opt-1.3b"
    ],
    "displayName": "opt-1.3b",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "opt-1.3b (facebook/opt-1.3b) implements Causal Dense LLM Decoder via OPTForCausalLM (24 layers, D=2048; 46,930 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_opt_1_3b_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 32,
      "intermediate": 8192,
      "vocab": 50272,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "facebook/opt-125m"
    ],
    "displayName": "opt-125m",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "opt-125m (facebook/opt-125m) implements Causal Dense LLM Decoder via OPTForCausalLM (12 layers, D=768; 5,592,746 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "facebook_opt_125m_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50272,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "facebook/opt-350m"
    ],
    "displayName": "opt-350m",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "opt-350m (facebook/opt-350m) implements Causal Dense LLM Decoder via OPTForCausalLM (24 layers, D=1024; 166,570 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_opt_350m_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 50272,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "facebook/opt-66b"
    ],
    "displayName": "OPT 66B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "OPT 66B (facebook/opt-66b) implements Causal Dense LLM Decoder via OPTForCausalLM (64 layers, D=9216; 4,909 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "facebook_opt_66b_arch",
      "hidden": 9216,
      "layers": 64,
      "heads": 72,
      "intermediate": 36864,
      "vocab": 50272,
      "contextLength": 2048
    }
  },
  {
    "repoIds": [
      "facebook/seamless-m4t-v2-large"
    ],
    "displayName": "SeamlessM4T v2 Large",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "SeamlessM4T v2 Large (facebook/seamless-m4t-v2-large) implements Sequence-to-Sequence Encoder-Decoder via SeamlessM4Tv2Model (24 layers, D=1024; 440,613 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_seamless_m4t_v2_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 8192,
      "vocab": 256102,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "fdtn-ai/antares-1b"
    ],
    "displayName": "Antares 1B",
    "extendsSubFamily": "text.hybrid_ssm_transformer",
    "curatedSummary": "Antares 1B (fdtn-ai/antares-1b) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via GraniteMoeHybridForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 583 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "fdtn_ai_antares_1b_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Scheduled Hybrid SSM +",
        "tooltip": "Antares 1B (fdtn-ai/antares-1b) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via GraniteMoeHybridForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 583 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Antares 1B Live Walkthrough",
          "narration": "Traces Antares 1B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "fdtn_ai_antares_1b_arch.spotlight",
          "title": "Antares 1B: Token Embedding & Hybrid Layer Schedule",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
          "narration": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Antares 1B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1).",
          "contrastTag": "Antares 1B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/bigbird-roberta-base"
    ],
    "displayName": "BigBird",
    "extendsSubFamily": "text.efficient_attention_encoder",
    "curatedSummary": "BigBird (google/bigbird-roberta-base) implements Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) via BigBirdForPreTraining (12 layers, D=768; 99,608 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_bigbird_roberta_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 50358,
      "contextLength": 4096
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "12 layers / 12 heads",
        "tooltip": "BigBird (google/bigbird-roberta-base) implements Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) via BigBirdForPreTraining (12 layers, D=768; 99,608 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "BigBird Live Walkthrough",
          "narration": "Traces BigBird across Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) (12 layers, D=768)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_bigbird_roberta_b.spotlight",
          "title": "BigBird: Long-Context Token + Global Mask Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = E[tokens] + P_pos[0..S]",
          "narration": "Encodes long multi-page sequences up to 4k-16k positions while marking global [CLS]/question summary tokens. Configured on BigBird (D=768).",
          "insightCallout": "Transforms activations along LONG EMBED inside Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom).",
          "contrastTag": "BigBird",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/byt5-small"
    ],
    "displayName": "byt5-small",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "byt5-small (google/byt5-small) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=1472; 73,013 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_byt5_small_arch",
      "hidden": 1472,
      "layers": 12,
      "heads": 6,
      "vocab": 384
    }
  },
  {
    "repoIds": [
      "google/codegemma-7b-it"
    ],
    "displayName": "CodeGemma 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "CodeGemma 7B (google/codegemma-7b-it) implements Causal Dense LLM Decoder via GemmaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 1,352 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "google_codegemma_7b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/electra-base-discriminator"
    ],
    "displayName": "ELECTRA",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "ELECTRA (google/electra-base-discriminator) implements Bidirectional Encoder (Post-LN / Classic) via ElectraForPreTraining (12 layers, D=768; 70,149 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_electra_base_discriminator_arch",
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
      "google/embeddinggemma-300m"
    ],
    "displayName": "embeddinggemma-300m",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "embeddinggemma-300m (google/embeddinggemma-300m) implements Causal Dense LLM Decoder via Gemma3TextModel (3 architectural stages, multi-stage latent tensor pipeline; 1,214,424 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_embeddinggemma_300m_arch"
    }
  },
  {
    "repoIds": [
      "google/flan-t5-base"
    ],
    "displayName": "Flan-T5 Base",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "Flan-T5 Base (google/flan-t5-base) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=768; 903,246 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_flan_t5_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 32128,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google/flan-t5-large"
    ],
    "displayName": "Flan-T5 Large",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "Flan-T5 Large (google/flan-t5-large) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=1024; 348,459 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_flan_t5_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "vocab": 32128,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google/flan-t5-xl"
    ],
    "displayName": "flan-t5-xl",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "flan-t5-xl (google/flan-t5-xl) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=2048; 42,516 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_flan_t5_xl_arch",
      "hidden": 2048,
      "layers": 24,
      "heads": 32,
      "vocab": 32128,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google/flan-t5-xxl"
    ],
    "displayName": "Flan-T5 XXL",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "Flan-T5 XXL (google/flan-t5-xxl) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=4096; 7,614 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_flan_t5_xxl_arch",
      "hidden": 4096,
      "layers": 24,
      "heads": 64,
      "vocab": 32128
    }
  }
])
