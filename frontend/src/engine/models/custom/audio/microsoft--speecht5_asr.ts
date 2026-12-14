import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/speecht5_asr",
  "archKey": "microsoft_speecht5_asr_arch",
  "family": "audio",
  "subfamilyId": "audio.speech_unified_prepost",
  "priority": "P4",
  "displayName": "SpeechT5 ASR",
  "paperOrFamily": "microsoft - Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5)",
  "summary": "SpeechT5 ASR (microsoft/speecht5_asr) implements Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5) via SpeechT5ForSpeechToText (12 layers, D=768; 2,379 HF downloads).",
  "mechanisms": [
    "SpeechT5ForSpeechToText backbone (speecht5)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 81
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "SpeechT5ForSpeechToText"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - SpeechT5ForSpeechToText"
      }
    ],
    "stageOverrides": {
      "st5_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Shared Cross-Modal Relative-Pos Transformer Encoder",
            "sublabel": "D=768",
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
      "st5_dec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Shared Cross-Attention Transformer Decoder",
            "sublabel": "D=768",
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
    "focusLabel": "SpeechT5 ASR Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "st5_pre",
        "archetype": "mel_conformer",
        "headCount": 12
      },
      {
        "stageId": "st5_enc",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "st5_dec",
        "archetype": "cross_attn_cond",
        "headCount": 12
      },
      {
        "stageId": "st5_post",
        "archetype": "flow_tts",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "SpeechT5 ASR Live Walkthrough",
    "focusSummary": "Traces SpeechT5 ASR across Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5) (12 layers, D=768).",
    "stageNarrations": {
      "st5_pre": {
        "headline": "SpeechT5 ASR: Modality-Specific Speech/Text Pre-Nets + X-Vector Speaker Proj",
        "summary": "Selects interchangeable acoustic or text input pre-nets and injects 512-d speaker x-vector embeddings for voice-preserving tasks. Configured on SpeechT5 ASR (D=768).",
        "formula": "H_in = SpeechPreNet(Mel) or TextPreNet(toks) + SpeakerXVect(xvec)",
        "intuition": "Transforms activations along SPEECH/TEXT PRE-NET inside Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5)."
      },
      "st5_enc": {
        "headline": "SpeechT5 ASR: Shared Cross-Modal Relative-Pos Transformer Encoder",
        "summary": "Transforms normalized pre-net vectors in a modality-agnostic shared hidden semantic space. Configured on SpeechT5 ASR (D=768).",
        "formula": "Z = SharedEncoder_L(H_in)",
        "intuition": "Transforms activations along SHARED ENCODER inside Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5)."
      },
      "st5_dec": {
        "headline": "SpeechT5 ASR: Shared Cross-Attention Transformer Decoder",
        "summary": "Attends across shared encoder memory to output either target text or autoregressive Mel frames + stop token. Configured on SpeechT5 ASR (D=768).",
        "formula": "H_dec = SharedDecoder(TargetPreNet, Z)",
        "intuition": "Transforms activations along SHARED DECODER inside Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5)."
      },
      "st5_post": {
        "headline": "SpeechT5 ASR: Mel-Spectrogram Conv PostNet + Vocoder or Text Output Head",
        "summary": "Refines predicted Mel spectrograms via residual 5-layer Conv1d PostNet before HiFi-GAN synthesis (or outputs BPE logits for ASR). Configured on SpeechT5 ASR (D=768).",
        "formula": "Mel_fine = Mel_coarse + PostNet(Mel_coarse); wav = HiFiGAN(Mel_fine)",
        "intuition": "Transforms activations along POST-NET / VOCODER inside Unified Pre/Post-Net Speech-Text Seq2Seq (SpeechT5)."
      }
    }
  }
})
