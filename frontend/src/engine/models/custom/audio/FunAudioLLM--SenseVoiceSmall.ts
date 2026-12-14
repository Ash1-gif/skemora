import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "FunAudioLLM/SenseVoiceSmall",
  "archKey": "funaudiollm_sensevoicesmall_arch",
  "family": "audio",
  "subfamilyId": "audio.asr_seq2seq",
  "priority": "P3",
  "displayName": "SenseVoice Small",
  "paperOrFamily": "FunAudioLLM - Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)",
  "summary": "SenseVoice Small (FunAudioLLM/SenseVoiceSmall) implements Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) via Audio Encoder-Decoder ASR (4 architectural stages, multi-stage latent tensor pipeline; 25,799 HF downloads).",
  "mechanisms": [
    "Audio Encoder-Decoder ASR backbone (asr_seq2seq)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)"
  ],
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Audio Encoder-Decoder ASR"
      }
    ],
    "rightCallouts": [
      {
        "title": "Audio Encoder-Decoder ASR",
        "detail": "Audio Encoder-Decoder ASR"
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
            "sublabel": "[B, T/2, D]",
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
            "sublabel": "[B, L_txt, D]",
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
    "focusLabel": "SenseVoice Small Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "aud_front",
        "archetype": "mel_conformer"
      },
      {
        "stageId": "aud_enc",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "aud_dec",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "aud_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "SenseVoice Small Live Walkthrough",
    "focusSummary": "Traces SenseVoice Small across Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "aud_front": {
        "headline": "SenseVoice Small: Audio 80/128-Bin Log-Mel & 2x Strided Conv1d Stem",
        "summary": "Extracts Log-Mel spectrograms at 100Hz and compresses via two Conv1d layers (stride 2) to 50Hz acoustic frames. Configured on SenseVoice Small (multi-stage latent tensor pipeline).",
        "formula": "H_0 = Gelu(Conv1d_s2(Gelu(Conv1d_s1(LogMel(audio))))) + SinPos",
        "intuition": "Transforms activations along MEL + CONV STEM inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      },
      "aud_enc": {
        "headline": "SenseVoice Small: Bidirectional Acoustic Transformer Encoder (Whisper)",
        "summary": "Bidirectional full-context self-attention encoder maps 30-second audio windows into phonetic & prosodic memory. Configured on SenseVoice Small (multi-stage latent tensor pipeline).",
        "formula": "Z_enc = AcousticTransformer_L(H_0)",
        "intuition": "Transforms activations along AUDIO ENCODER inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      },
      "aud_dec": {
        "headline": "SenseVoice Small: Causal Cross-Attention Transcript Decoder (Timestamps & Lang)",
        "summary": "Decodes language tags, timestamp tokens, and text transcripts via causal self-attention and cross-attention over acoustic memory Z_enc. Configured on SenseVoice Small (multi-stage latent tensor pipeline).",
        "formula": "H_dec = CrossAttn(CausalSelfAttn(Y), K_V=Z_enc)",
        "intuition": "Transforms activations along XATTN DECODER inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      },
      "aud_head": {
        "headline": "SenseVoice Small: Multilingual ASR Token & Timestamp Vocab Head",
        "summary": "Projects decoder states into multilingual BPE subwords and 20ms timestamp bins for end-to-end transcription/translation. Configured on SenseVoice Small (multi-stage latent tensor pipeline).",
        "formula": "logits = Norm(H_dec) * W_vocab^T",
        "intuition": "Transforms activations along TRANSCRIPT HEAD inside Audio Encoder-Decoder ASR (Whisper / Moonshine / Seamless)."
      }
    }
  }
})
