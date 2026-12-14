import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ibm-granite/granite-speech-3.3-8b",
  "archKey": "ibm_granite_granite_speech_3_3_8b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.audio_language_model",
  "priority": "P4",
  "displayName": "granite-speech-3.3-8b",
  "paperOrFamily": "ibm-granite - Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)",
  "summary": "granite-speech-3.3-8b (ibm-granite/granite-speech-3.3-8b) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via GraniteSpeechForConditionalGeneration (40 layers, D=4096; 5,121 HF downloads).",
  "mechanisms": [
    "GraniteSpeechForConditionalGeneration backbone (granite_speech)",
    "40 layers with D=4096, 32 heads",
    "Subfamily family grammar: Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 40,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 12800,
    "vocab": 49160,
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
        "detail": "D=4096 - GraniteSpeechForConditionalGeneration"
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
            "sublabel": "D=4096",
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
            "sublabel": "D=4096",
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
    "focusLabel": "granite-speech-3.3-8b Tensor Flow",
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
    "tourTitle": "granite-speech-3.3-8b Live Walkthrough",
    "focusSummary": "Traces granite-speech-3.3-8b across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (40 layers, D=4096).",
    "stageNarrations": {
      "alm_front": {
        "headline": "granite-speech-3.3-8b: Audio Waveform STFT & Log-Mel Spectrogram Stem",
        "summary": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on granite-speech-3.3-8b (D=4096).",
        "formula": "M = Conv1d_x2(LogMel(STFT(audio)))",
        "intuition": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_aenc": {
        "headline": "granite-speech-3.3-8b: Whisper / Conformer Bidirectional Audio Encoder",
        "summary": "Full-attention acoustic encoder builds rich prosodic, phonetic, and environmental audio representations. Configured on granite-speech-3.3-8b (D=4096).",
        "formula": "Z_aud = AudioEnc_L(M + Pos)",
        "intuition": "Transforms activations along AUDIO ENCODER inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_txt": {
        "headline": "granite-speech-3.3-8b: Causal Text Instruction Tokenizer & Fusion Proj",
        "summary": "Splices temporally pooled audio tokens directly into <audio> placeholder slots alongside text instruction tokens. Configured on granite-speech-3.3-8b (D=4096).",
        "formula": "H_0 = Replace(Embed(text), <audio>, LinearPool(Z_aud))",
        "intuition": "Transforms activations along AUDIO-TEXT PROJ inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_llm": {
        "headline": "granite-speech-3.3-8b: Causal LLM Joint Audio-Text Decoder Stack",
        "summary": "L causal LLM layers jointly reason over acoustic cues, transcription semantics, and instructions with KV caching. Configured on granite-speech-3.3-8b (D=4096).",
        "formula": "H = CausalGQA_SwiGLU_L(H_0)",
        "intuition": "Transforms activations along LLM DECODER inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_head": {
        "headline": "granite-speech-3.3-8b: Text Response Vocab Logits Head",
        "summary": "Emits ASR transcripts, audio captions, emotion analysis, or spoken dialogue responses token by token. Configured on granite-speech-3.3-8b (D=4096).",
        "formula": "P(y_t | y_<t, audio) = Softmax(RMSNorm(H) * W_lm)",
        "intuition": "Transforms activations along TEXT HEAD inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      }
    }
  }
})
