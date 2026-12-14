import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Qwen/Qwen3-ForcedAligner-0.6B",
  "archKey": "qwen_qwen3_forcedaligner_0_6b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.audio_language_model",
  "priority": "P2",
  "displayName": "Qwen3-ForcedAligner 0.6B",
  "paperOrFamily": "Qwen - Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)",
  "summary": "Qwen3-ForcedAligner 0.6B (Qwen/Qwen3-ForcedAligner-0.6B) implements Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) via Qwen3ASRForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 403,930 HF downloads).",
  "mechanisms": [
    "Qwen3ASRForConditionalGeneration backbone (qwen3_asr)",
    "5 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Qwen3ASRForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "Audio-Language Model",
        "detail": "Qwen3ASRForConditionalGenerati"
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
            "sublabel": "[B, T_enc, D_a]",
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
            "sublabel": "[B, L_tot, D_llm]",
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
    "focusLabel": "Qwen3-ForcedAligner 0.6B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "alm_front",
        "archetype": "mel_conformer"
      },
      {
        "stageId": "alm_aenc",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "alm_txt",
        "archetype": "vision_vit"
      },
      {
        "stageId": "alm_llm",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "alm_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Qwen3-ForcedAligner 0.6B Live Walkthrough",
    "focusSummary": "Traces Qwen3-ForcedAligner 0.6B across Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM) (5 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "alm_front": {
        "headline": "Qwen3-ForcedAligner 0.6B: Audio Waveform STFT & Log-Mel Spectrogram Stem",
        "summary": "Transforms raw speech/sound waveforms into 80/128-bin Log-Mel spectrograms and 2x-strided Conv1d embeddings. Configured on Qwen3-ForcedAligner 0.6B (multi-stage latent tensor pipeline).",
        "formula": "M = Conv1d_x2(LogMel(STFT(audio)))",
        "intuition": "Transforms activations along MEL STEM inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_aenc": {
        "headline": "Qwen3-ForcedAligner 0.6B: Whisper / Conformer Bidirectional Audio Encoder",
        "summary": "Full-attention acoustic encoder builds rich prosodic, phonetic, and environmental audio representations. Configured on Qwen3-ForcedAligner 0.6B (multi-stage latent tensor pipeline).",
        "formula": "Z_aud = AudioEnc_L(M + Pos)",
        "intuition": "Transforms activations along AUDIO ENCODER inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_txt": {
        "headline": "Qwen3-ForcedAligner 0.6B: Causal Text Instruction Tokenizer & Fusion Proj",
        "summary": "Splices temporally pooled audio tokens directly into <audio> placeholder slots alongside text instruction tokens. Configured on Qwen3-ForcedAligner 0.6B (multi-stage latent tensor pipeline).",
        "formula": "H_0 = Replace(Embed(text), <audio>, LinearPool(Z_aud))",
        "intuition": "Transforms activations along AUDIO-TEXT PROJ inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_llm": {
        "headline": "Qwen3-ForcedAligner 0.6B: Causal LLM Joint Audio-Text Decoder Stack",
        "summary": "L causal LLM layers jointly reason over acoustic cues, transcription semantics, and instructions with KV caching. Configured on Qwen3-ForcedAligner 0.6B (multi-stage latent tensor pipeline).",
        "formula": "H = CausalGQA_SwiGLU_L(H_0)",
        "intuition": "Transforms activations along LLM DECODER inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      },
      "alm_head": {
        "headline": "Qwen3-ForcedAligner 0.6B: Text Response Vocab Logits Head",
        "summary": "Emits ASR transcripts, audio captions, emotion analysis, or spoken dialogue responses token by token. Configured on Qwen3-ForcedAligner 0.6B (multi-stage latent tensor pipeline).",
        "formula": "P(y_t | y_<t, audio) = Softmax(RMSNorm(H) * W_lm)",
        "intuition": "Transforms activations along TEXT HEAD inside Audio-Language Model (Qwen-Audio / Voxtral / Phi-4-MM)."
      }
    }
  }
})
