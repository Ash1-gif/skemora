import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Voxtral-Small-24B-2507",
  "archKey": "mistralai_voxtral_small_24b_2507_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.audio_language_model",
  "priority": "P4",
  "displayName": "Mistral Voxtral Small 24B",
  "paperOrFamily": "mistralai - Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)",
  "summary": "Mistral Voxtral Small 24B (mistralai/Voxtral-Small-24B-2507) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via VoxtralForConditionalGeneration (40 layers, D=5120; 7,376 HF downloads).",
  "mechanisms": [
    "VoxtralForConditionalGeneration backbone (voxtral)",
    "40 layers with D=5120, 32 heads",
    "Subfamily family grammar: Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)"
  ],
  "defaultDims": {
    "hidden": 5120,
    "layers": 40,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 32768,
    "vocab": 131072,
    "contextLength": 131072
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "40 layers / 32 heads (8 KV)",
        "detail": "D=5120 - VoxtralForConditionalGeneration"
      }
    ],
    "stageOverrides": {
      "alm_aenc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Whisper / Conformer Bidirectional Audio Encoder",
            "sublabel": "D=5120",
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
      },
      "alm_llm": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Causal LLM Joint Audio-Text Decoder Stack",
            "sublabel": "D=5120",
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
    "focusLabel": "Mistral Voxtral Small 24B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "alm_front",
        "archetype": "mel_conformer",
        "headCount": 32
      },
      {
        "stageId": "alm_aenc",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "alm_txt",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "alm_llm",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "alm_head",
        "archetype": "vision_vit",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Mistral Voxtral Small 24B Live Walkthrough",
    "focusSummary": "Traces Mistral Voxtral Small 24B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (40 layers, D=5120).",
    "stageNarrations": {
      "alm_front": {
        "headline": "Mistral Voxtral Small 24B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
        "summary": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Mistral Voxtral Small 24B (D=5120).",
        "formula": "M = Conv1d_x2(LogMel(STFT(audio)))",
        "intuition": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_aenc": {
        "headline": "Mistral Voxtral Small 24B: Whisper / Conformer Bidirectional Audio Encoder",
        "summary": "Full-attention acoustic encoder builds rich prosodic, phonetic, and environmental audio representations. Configured on Mistral Voxtral Small 24B (D=5120).",
        "formula": "Z_aud = AudioEnc_L(M + Pos)",
        "intuition": "Transforms activations along AUDIO ENCODER inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_txt": {
        "headline": "Mistral Voxtral Small 24B: Causal Text Instruction Tokenizer & Fusion Proj",
        "summary": "Splices temporally pooled audio tokens directly into <audio> placeholder slots alongside text instruction tokens. Configured on Mistral Voxtral Small 24B (D=5120).",
        "formula": "H_0 = Replace(Embed(text), <audio>, LinearPool(Z_aud))",
        "intuition": "Transforms activations along AUDIO-TEXT PROJ inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_llm": {
        "headline": "Mistral Voxtral Small 24B: Causal LLM Joint Audio-Text Decoder Stack",
        "summary": "L causal LLM layers jointly reason over acoustic cues, transcription semantics, and instructions with KV caching. Configured on Mistral Voxtral Small 24B (D=5120).",
        "formula": "H = CausalGQA_SwiGLU_L(H_0)",
        "intuition": "Transforms activations along LLM DECODER inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_head": {
        "headline": "Mistral Voxtral Small 24B: Text Response Vocab Logits Head",
        "summary": "Emits ASR transcripts, audio captions, emotion analysis, or spoken dialogue responses token by token. Configured on Mistral Voxtral Small 24B (D=5120).",
        "formula": "P(y_t | y_<t, audio) = Softmax(RMSNorm(H) * W_lm)",
        "intuition": "Transforms activations along TEXT HEAD inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      }
    }
  }
})
