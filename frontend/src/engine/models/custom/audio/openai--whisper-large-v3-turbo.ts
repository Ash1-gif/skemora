import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai/whisper-large-v3-turbo",
  "archKey": "openai_whisper_large_v3_turbo_arch",
  "family": "audio",
  "subfamilyId": "audio.asr_seq2seq",
  "priority": "P1",
  "displayName": "Whisper Large v3 Turbo",
  "paperOrFamily": "openai - Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)",
  "summary": "Whisper Large v3 Turbo (openai/whisper-large-v3-turbo) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (32 layers, D=1280; 4,435,386 HF downloads).",
  "mechanisms": [
    "WhisperForConditionalGeneration backbone (whisper)",
    "32 layers with D=1280, 20 heads",
    "Subfamily family grammar: Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 32,
    "heads": 20,
    "intermediate": 5120,
    "vocab": 51866
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "WhisperForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 20 heads",
        "detail": "D=1280 - WhisperForConditionalGeneration"
      }
    ],
    "stageOverrides": {
      "aud_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Bidirectional Acoustic Transformer Encoder (Whisper)",
            "sublabel": "D=1280",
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
      "aud_dec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Causal Cross-Attention Transcript Decoder (Timestamps & Lang)",
            "sublabel": "D=1280",
            "kind": "cross_attn",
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
    "focusLabel": "Whisper Large v3 Turbo Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "aud_front",
        "archetype": "mel_conformer",
        "headCount": 20
      },
      {
        "stageId": "aud_enc",
        "archetype": "transformer_gqa",
        "headCount": 20
      },
      {
        "stageId": "aud_dec",
        "archetype": "cross_attn_cond",
        "headCount": 20
      },
      {
        "stageId": "aud_head",
        "archetype": "vision_vit",
        "headCount": 20
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Whisper Large v3 Turbo Live Walkthrough",
    "focusSummary": "Traces Whisper Large v3 Turbo across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (32 layers, D=1280).",
    "stageNarrations": {
      "aud_front": {
        "headline": "Whisper Large v3 Turbo: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
        "summary": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Whisper Large v3 Turbo (D=1280).",
        "formula": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
        "intuition": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      },
      "aud_enc": {
        "headline": "Whisper Large v3 Turbo: Bidirectional Acoustic Transformer Encoder (Whisper)",
        "summary": "Bidirectional full-context self-attention encoder maps 30-second audio windows into phonetic & prosodic memory. Configured on Whisper Large v3 Turbo (D=1280).",
        "formula": "Z_enc = AcousticTransformer_L(H_0)",
        "intuition": "Transforms activations along AUDIO ENCODER inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      },
      "aud_dec": {
        "headline": "Whisper Large v3 Turbo: Causal Cross-Attention Transcript Decoder (Timestamps & Lang)",
        "summary": "Decodes language tags, timestamp tokens, and text transcripts via causal self-attention and cross-attention over acoustic memory Z_enc. Configured on Whisper Large v3 Turbo (D=1280).",
        "formula": "H_dec = CrossAttn(CausalSelfAttn(Y), K_V=Z_enc)",
        "intuition": "Transforms activations along XATTN DECODER inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      },
      "aud_head": {
        "headline": "Whisper Large v3 Turbo: Multilingual ASR Token & Timestamp Vocab Head",
        "summary": "Projects decoder states into multilingual BPE subwords and 20ms timestamp bins for end-to-end transcription/translation. Configured on Whisper Large v3 Turbo (D=1280).",
        "formula": "logits = Norm(H_dec) * W_vocab^T",
        "intuition": "Transforms activations along TRANSCRIPT HEAD inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      }
    }
  }
})
