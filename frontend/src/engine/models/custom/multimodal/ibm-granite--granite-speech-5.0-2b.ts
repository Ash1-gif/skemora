import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ibm-granite/granite-speech-5.0-2b",
  "archKey": "ibm_granite_granite_speech_5_0_2b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.audio_language_model",
  "priority": "P3",
  "displayName": "IBM Granite Speech 5.0 2B",
  "paperOrFamily": "ibm-granite - Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)",
  "summary": "IBM Granite Speech 5.0 2B (ibm-granite/granite-speech-5.0-2b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via GraniteSpeechForConditionalGeneration (40 layers, D=2048; 24,641 HF downloads).",
  "mechanisms": [
    "GraniteSpeechForConditionalGeneration backbone (granite_speech)",
    "40 layers with D=2048, 16 heads",
    "Subfamily family grammar: Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 40,
    "heads": 16,
    "kvHeads": 4,
    "intermediate": 4096,
    "vocab": 100353,
    "contextLength": 16384
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "16,384 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "40 layers / 16 heads (4 KV)",
        "detail": "D=2048 - GraniteSpeechForConditionalGeneration"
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
            "sublabel": "D=2048",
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
            "sublabel": "D=2048",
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
    "focusLabel": "IBM Granite Speech 5.0 2B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "alm_front",
        "archetype": "mel_conformer",
        "headCount": 16
      },
      {
        "stageId": "alm_aenc",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "alm_txt",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "alm_llm",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "alm_head",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "IBM Granite Speech 5.0 2B Live Walkthrough",
    "focusSummary": "Traces IBM Granite Speech 5.0 2B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (40 layers, D=2048).",
    "stageNarrations": {
      "alm_front": {
        "headline": "IBM Granite Speech 5.0 2B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
        "summary": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on IBM Granite Speech 5.0 2B (D=2048).",
        "formula": "M = Conv1d_x2(LogMel(STFT(audio)))",
        "intuition": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_aenc": {
        "headline": "IBM Granite Speech 5.0 2B: Whisper / Conformer Bidirectional Audio Encoder",
        "summary": "Full-attention acoustic encoder builds rich prosodic, phonetic, and environmental audio representations. Configured on IBM Granite Speech 5.0 2B (D=2048).",
        "formula": "Z_aud = AudioEnc_L(M + Pos)",
        "intuition": "Transforms activations along AUDIO ENCODER inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_txt": {
        "headline": "IBM Granite Speech 5.0 2B: Causal Text Instruction Tokenizer & Fusion Proj",
        "summary": "Splices temporally pooled audio tokens directly into <audio> placeholder slots alongside text instruction tokens. Configured on IBM Granite Speech 5.0 2B (D=2048).",
        "formula": "H_0 = Replace(Embed(text), <audio>, LinearPool(Z_aud))",
        "intuition": "Transforms activations along AUDIO-TEXT PROJ inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_llm": {
        "headline": "IBM Granite Speech 5.0 2B: Causal LLM Joint Audio-Text Decoder Stack",
        "summary": "L causal LLM layers jointly reason over acoustic cues, transcription semantics, and instructions with KV caching. Configured on IBM Granite Speech 5.0 2B (D=2048).",
        "formula": "H = CausalGQA_SwiGLU_L(H_0)",
        "intuition": "Transforms activations along LLM DECODER inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_head": {
        "headline": "IBM Granite Speech 5.0 2B: Text Response Vocab Logits Head",
        "summary": "Emits ASR transcripts, audio captions, emotion analysis, or spoken dialogue responses token by token. Configured on IBM Granite Speech 5.0 2B (D=2048).",
        "formula": "P(y_t | y_<t, audio) = Softmax(RMSNorm(H) * W_lm)",
        "intuition": "Transforms activations along TEXT HEAD inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      }
    }
  }
})
