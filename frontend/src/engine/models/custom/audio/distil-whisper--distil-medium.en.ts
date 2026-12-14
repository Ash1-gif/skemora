import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "distil-whisper/distil-medium.en",
  "archKey": "distil_whisper_distil_medium_en_arch",
  "family": "audio",
  "subfamilyId": "audio.asr_seq2seq",
  "priority": "P3",
  "displayName": "Distil-Whisper Medium EN",
  "paperOrFamily": "distil-whisper - Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)",
  "summary": "Distil-Whisper Medium EN (distil-whisper/distil-medium.en) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via WhisperForConditionalGeneration (24 layers, D=1024; 27,976 HF downloads).",
  "mechanisms": [
    "WhisperForConditionalGeneration backbone (whisper)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
    "vocab": 51864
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - WhisperForConditionalGeneration"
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
            "sublabel": "D=1024",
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
            "sublabel": "D=1024",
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
    "focusLabel": "Distil-Whisper Medium EN Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "aud_front",
        "archetype": "mel_conformer",
        "headCount": 16
      },
      {
        "stageId": "aud_enc",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "aud_dec",
        "archetype": "cross_attn_cond",
        "headCount": 16
      },
      {
        "stageId": "aud_head",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Distil-Whisper Medium EN Live Walkthrough",
    "focusSummary": "Traces Distil-Whisper Medium EN across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (24 layers, D=1024).",
    "stageNarrations": {
      "aud_front": {
        "headline": "Distil-Whisper Medium EN: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
        "summary": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on Distil-Whisper Medium EN (D=1024).",
        "formula": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
        "intuition": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      },
      "aud_enc": {
        "headline": "Distil-Whisper Medium EN: Bidirectional Acoustic Transformer Encoder (Whisper)",
        "summary": "Bidirectional full-context self-attention encoder maps 30-second audio windows into phonetic & prosodic memory. Configured on Distil-Whisper Medium EN (D=1024).",
        "formula": "Z_enc = AcousticTransformer_L(H_0)",
        "intuition": "Transforms activations along AUDIO ENCODER inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      },
      "aud_dec": {
        "headline": "Distil-Whisper Medium EN: Causal Cross-Attention Transcript Decoder (Timestamps & Lang)",
        "summary": "Decodes language tags, timestamp tokens, and text transcripts via causal self-attention and cross-attention over acoustic memory Z_enc. Configured on Distil-Whisper Medium EN (D=1024).",
        "formula": "H_dec = CrossAttn(CausalSelfAttn(Y), K_V=Z_enc)",
        "intuition": "Transforms activations along XATTN DECODER inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      },
      "aud_head": {
        "headline": "Distil-Whisper Medium EN: Multilingual ASR Token & Timestamp Vocab Head",
        "summary": "Projects decoder states into multilingual BPE subwords and 20ms timestamp bins for end-to-end transcription/translation. Configured on Distil-Whisper Medium EN (D=1024).",
        "formula": "logits = Norm(H_dec) * W_vocab^T",
        "intuition": "Transforms activations along TRANSCRIPT HEAD inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      }
    }
  }
})
