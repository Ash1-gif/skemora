import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "google/gemma-2-27b-it"
    ],
    "displayName": "Gemma 2 27B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Gemma 2 27B (google/gemma-2-27b-it) implements Causal Dense LLM Decoder via Gemma2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 17,340 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_gemma_2_27b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-2-2b-it"
    ],
    "displayName": "Gemma 2 2B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Gemma 2 2B (google/gemma-2-2b-it) implements Causal Dense LLM Decoder via Gemma2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 258,431 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_gemma_2_2b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-2-9b-it"
    ],
    "displayName": "Gemma 2 9B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Gemma 2 9B (google/gemma-2-9b-it) implements Causal Dense LLM Decoder via Gemma2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 478,276 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_gemma_2_9b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-2b-it"
    ],
    "displayName": "Gemma 1 2B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Gemma 1 2B (google/gemma-2b-it) implements Causal Dense LLM Decoder via GemmaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 12,450 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_gemma_2b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-2b"
    ],
    "displayName": "gemma-2b",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "gemma-2b (google/gemma-2b) implements Causal Dense LLM Decoder via GemmaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 110,644 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_gemma_2b_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-3-1b-it"
    ],
    "displayName": "Gemma 3 1B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Gemma 3 1B (google/gemma-3-1b-it) implements Causal Dense LLM Decoder via Gemma3ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 194,595 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_gemma_3_1b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-3-270m"
    ],
    "displayName": "Gemma 3 270M",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Gemma 3 270M (google/gemma-3-270m) implements Causal Dense LLM Decoder via Gemma3ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 55,241 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_gemma_3_270m_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-7b-it"
    ],
    "displayName": "Gemma 1 7B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "Gemma 1 7B (google/gemma-7b-it) implements Causal Dense LLM Decoder via GemmaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 22,599 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_gemma_7b_it_arch"
    }
  },
  {
    "repoIds": [
      "google/gemma-7b"
    ],
    "displayName": "gemma-7b",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "gemma-7b (google/gemma-7b) implements Causal Dense LLM Decoder via GemmaForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 39,598 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_gemma_7b_arch"
    }
  },
  {
    "repoIds": [
      "google/madlad400-3b-mt"
    ],
    "displayName": "MADLAD-400 3B MT",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "MADLAD-400 3B MT (google/madlad400-3b-mt) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (32 layers, D=1024; 142,562 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_madlad400_3b_mt_arch",
      "hidden": 1024,
      "layers": 32,
      "heads": 16,
      "vocab": 256000,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google/medgemma-27b-text-it"
    ],
    "displayName": "MedGemma 27B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "MedGemma 27B (google/medgemma-27b-text-it) implements Causal Dense LLM Decoder via Gemma3ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 50,796 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_medgemma_27b_text_it_arch"
    }
  },
  {
    "repoIds": [
      "google/mt5-base"
    ],
    "displayName": "mT5 Base",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "mT5 Base (google/mt5-base) implements Sequence-to-Sequence Encoder-Decoder via MT5ForConditionalGeneration (12 layers, D=768; 23,593 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_mt5_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 250112
    }
  },
  {
    "repoIds": [
      "google/pegasus-xsum"
    ],
    "displayName": "Pegasus",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "Pegasus (google/pegasus-xsum) implements Sequence-to-Sequence Encoder-Decoder via PegasusForConditionalGeneration (16 layers, D=1024; 88,305 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_pegasus_xsum_arch",
      "hidden": 1024,
      "layers": 16,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 96103,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google/recurrentgemma-2b-it"
    ],
    "displayName": "RecurrentGemma 2B",
    "extendsSubFamily": "text.linear_rnn_xlstm",
    "curatedSummary": "RecurrentGemma 2B (google/recurrentgemma-2b-it) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via RecurrentGemmaForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 2,977 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_recurrentgemma_2b_it_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Linear RNN & Matrix Memory",
        "tooltip": "RecurrentGemma 2B (google/recurrentgemma-2b-it) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via RecurrentGemmaForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 2,977 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "RecurrentGemma 2B Live Walkthrough",
          "narration": "Traces RecurrentGemma 2B across Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_recurrentgemma_2b.spotlight",
          "title": "RecurrentGemma 2B: Token Embedding + Token-Shift Mix",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_mix = mu * x_t + (1 - mu) * x_{t-1}",
          "narration": "Embeds tokens and blends adjacent timestep vectors (RWKV token shift or causal Conv1D stem) prior to linear recurrence. Configured on RecurrentGemma 2B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TOKEN SHIFT inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma).",
          "contrastTag": "RecurrentGemma 2B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/recurrentgemma-9b-it"
    ],
    "displayName": "RecurrentGemma 9B",
    "extendsSubFamily": "text.linear_rnn_xlstm",
    "curatedSummary": "RecurrentGemma 9B (google/recurrentgemma-9b-it) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via RecurrentGemmaForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 105 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "google_recurrentgemma_9b_it_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Linear RNN & Matrix Memory",
        "tooltip": "RecurrentGemma 9B (google/recurrentgemma-9b-it) implements Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) via RecurrentGemmaForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 105 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "RecurrentGemma 9B Live Walkthrough",
          "narration": "Traces RecurrentGemma 9B across Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_recurrentgemma_9b.spotlight",
          "title": "RecurrentGemma 9B: Token Embedding + Token-Shift Mix",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "x_mix = mu * x_t + (1 - mu) * x_{t-1}",
          "narration": "Embeds tokens and blends adjacent timestep vectors (RWKV token shift or causal Conv1D stem) prior to linear recurrence. Configured on RecurrentGemma 9B (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along TOKEN SHIFT inside Linear RNN & Matrix Memory LM (RWKV-7 / xLSTM / RecurrentGemma).",
          "contrastTag": "RecurrentGemma 9B",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/reformer-crime-and-punishment"
    ],
    "displayName": "Reformer",
    "extendsSubFamily": "text.efficient_attention_encoder",
    "curatedSummary": "Reformer (google/reformer-crime-and-punishment) implements Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) via ReformerModelWithLMHead (6 layers, D=256; 8,375 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_reformer_crime_and_punishment_arch",
      "hidden": 256,
      "layers": 6,
      "heads": 2,
      "intermediate": 3072,
      "vocab": 320,
      "contextLength": 524288
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "6 layers / 2 heads",
        "tooltip": "Reformer (google/reformer-crime-and-punishment) implements Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) via ReformerModelWithLMHead (6 layers, D=256; 8,375 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Reformer Live Walkthrough",
          "narration": "Traces Reformer across Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom) (6 layers, D=256)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_reformer_crime_an.spotlight",
          "title": "Reformer: Long-Context Token + Global Mask Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = E[tokens] + P_pos[0..S]",
          "narration": "Encodes long multi-page sequences up to 4k-16k positions while marking global [CLS]/question summary tokens. Configured on Reformer (D=256).",
          "insightCallout": "Transforms activations along LONG EMBED inside Sub-Quadratic Long-Context Encoder (Longformer / BigBird / Nystrom).",
          "contrastTag": "Reformer",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/shieldgemma-2b"
    ],
    "displayName": "ShieldGemma 2B",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "ShieldGemma 2B (google/shieldgemma-2b) implements Causal Dense LLM Decoder via Gemma2ForCausalLM (3 architectural stages, multi-stage latent tensor pipeline; 2,002 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "google_shieldgemma_2b_arch"
    }
  },
  {
    "repoIds": [
      "google/ul2"
    ],
    "displayName": "UL2 (20B)",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "UL2 (20B) (google/ul2) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (32 layers, D=4096; 1,319 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "google_ul2_arch",
      "hidden": 4096,
      "layers": 32,
      "heads": 16,
      "vocab": 32128,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google-bert/bert-base-cased"
    ],
    "displayName": "BERT Base Cased",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "BERT Base Cased (google-bert/bert-base-cased) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (12 layers, D=768; 3,056,853 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_bert_bert_base_cased_arch",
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
      "google-bert/bert-base-multilingual-cased"
    ],
    "displayName": "bert-base-multilingual-cased",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "bert-base-multilingual-cased (google-bert/bert-base-multilingual-cased) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (12 layers, D=768; 1,703,246 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_bert_bert_base_multilingual_cased_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "intermediate": 3072,
      "vocab": 119547,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google-bert/bert-base-uncased"
    ],
    "displayName": "BERT Base Uncased",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "BERT Base Uncased (google-bert/bert-base-uncased) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (12 layers, D=768; 29,376,466 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "google_bert_bert_base_uncased_arch",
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
      "google-bert/bert-large-uncased"
    ],
    "displayName": "BERT Large Uncased",
    "extendsSubFamily": "text.encoder_only_postln",
    "curatedSummary": "BERT Large Uncased (google-bert/bert-large-uncased) implements Bidirectional Encoder (Post-LN / Classic) via BertForMaskedLM (24 layers, D=1024; 789,549 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_bert_bert_large_uncased_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 30522,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google-t5/t5-11b"
    ],
    "displayName": "T5 11B",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "T5 11B (google-t5/t5-11b) implements Sequence-to-Sequence Encoder-Decoder via T5WithLMHeadModel (24 layers, D=1024; 8,355 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "google_t5_t5_11b_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 128,
      "vocab": 32128,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google-t5/t5-base"
    ],
    "displayName": "T5 Base",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "T5 Base (google-t5/t5-base) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (12 layers, D=768; 1,734,379 HF downloads).",
    "verifiedSpecs": {
      "priority": "P1",
      "archKey": "google_t5_t5_base_arch",
      "hidden": 768,
      "layers": 12,
      "heads": 12,
      "vocab": 32128,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google-t5/t5-large"
    ],
    "displayName": "T5 Large",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "T5 Large (google-t5/t5-large) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (24 layers, D=1024; 271,963 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "google_t5_t5_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "vocab": 32128,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "google-t5/t5-small"
    ],
    "displayName": "T5 Small",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "T5 Small (google-t5/t5-small) implements Sequence-to-Sequence Encoder-Decoder via T5ForConditionalGeneration (6 layers, D=512; 15,614,685 HF downloads).",
    "verifiedSpecs": {
      "priority": "P0",
      "archKey": "google_t5_t5_small_arch",
      "hidden": 512,
      "layers": 6,
      "heads": 8,
      "vocab": 32128,
      "contextLength": 512
    }
  },
  {
    "repoIds": [
      "gorilla-llm/gorilla-openfunctions-v2"
    ],
    "displayName": "gorilla-openfunctions-v2",
    "extendsSubFamily": "text.causal_dense_llm",
    "curatedSummary": "gorilla-openfunctions-v2 (gorilla-llm/gorilla-openfunctions-v2) implements Causal Dense LLM Decoder via LlamaForCausalLM (30 layers, D=4096; 211 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "gorilla_llm_gorilla_openfunctions_v2_arch",
      "hidden": 4096,
      "layers": 30,
      "heads": 32,
      "kvHeads": 32,
      "intermediate": 11008,
      "vocab": 102400,
      "contextLength": 4096
    }
  },
  {
    "repoIds": [
      "hkunlp/instructor-large"
    ],
    "displayName": "instructor-large",
    "extendsSubFamily": "text.encoder_decoder",
    "curatedSummary": "instructor-large (hkunlp/instructor-large) implements Sequence-to-Sequence Encoder-Decoder via T5EncoderModel (24 layers, D=1024; 96,648 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "hkunlp_instructor_large_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "vocab": 32128,
      "contextLength": 512
    }
  }
])
