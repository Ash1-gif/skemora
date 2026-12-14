import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/OmniParser-v2.0",
  "archKey": "microsoft_omniparser_v2_0_arch",
  "family": "audio",
  "subfamilyId": "audio.speech_emotion_prosody",
  "priority": "P4",
  "displayName": "OmniParser-v2.0",
  "paperOrFamily": "microsoft - Speech Emotion & Global Style Token Prosody Encoder (SER / GST)",
  "summary": "OmniParser-v2.0 (microsoft/OmniParser-v2.0) implements Speech Emotion & Global Style Token Prosody Encoder (SER / GST) via Speech Emotion & Global Style (4 architectural stages, multi-stage latent tensor pipeline; 3,829 HF downloads).",
  "mechanisms": [
    "Speech Emotion & Global Style backbone (speech_emotion_prosody)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Speech Emotion & Global Style Token Prosody Encoder (SER / GST)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Speech Emotion & Global Style"
      }
    ],
    "rightCallouts": [
      {
        "title": "Speech Emotion & Global",
        "detail": "Speech Emotion & Global Style"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OmniParser-v2.0 Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "sep_spec",
        "archetype": "mel_conformer"
      },
      {
        "stageId": "sep_ref",
        "archetype": "vision_vit"
      },
      {
        "stageId": "sep_gst",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "sep_cls",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "OmniParser-v2.0 Live Walkthrough",
    "focusSummary": "Traces OmniParser-v2.0 across Speech Emotion & Global Style Token Prosody Encoder (SER / GST) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "sep_spec": {
        "headline": "OmniParser-v2.0: Log-Mel Spectrogram & Low-Level Acoustic Frame Stem",
        "summary": "Captures spectral energy slopes, pitch contours, jitter, and micro-pauses carrying emotional affect. Configured on OmniParser-v2.0 (multi-stage latent tensor pipeline).",
        "formula": "S = LogMel_Norm(utterance_wav)",
        "intuition": "Transforms activations along PROSODY MEL STEM inside Speech Emotion & Global Style Token Prosody Encoder (SER / GST)."
      },
      "sep_ref": {
        "headline": "OmniParser-v2.0: 6-Conv2d Spectral Reference Encoder + Terminal GRU",
        "summary": "Downsamples time-frequency maps via 6 strided Conv2d blocks + GRU to yield a compact fixed-width prosodic reference vector. Configured on OmniParser-v2.0 (multi-stage latent tensor pipeline).",
        "formula": "e_ref = GRU_Last(Conv2d_6x(S))",
        "intuition": "Transforms activations along REF PROSODY ENC inside Speech Emotion & Global Style Token Prosody Encoder (SER / GST)."
      },
      "sep_gst": {
        "headline": "OmniParser-v2.0: Global Style Token (GST) Multi-Head Bank Decomposition",
        "summary": "Projects the reference prosody vector as Query across K=10 learned orthogonal Global Style Tokens (emotion, cadence, warmth). Configured on OmniParser-v2.0 (multi-stage latent tensor pipeline).",
        "formula": "e_style = MultiHeadAttn(Q=e_ref, K_V=StyleTokenBank_10)",
        "intuition": "Transforms activations along GST STYLE BANK inside Speech Emotion & Global Style Token Prosody Encoder (SER / GST)."
      },
      "sep_cls": {
        "headline": "OmniParser-v2.0: Valence / Arousal / Dominance & Categorical Emotion Head",
        "summary": "Outputs continuous Valence-Arousal-Dominance coordinates and categorical emotion probabilities (happy, angry, sad, calm). Configured on OmniParser-v2.0 (multi-stage latent tensor pipeline).",
        "formula": "emotion, VAD = EmotionMLP(Concat(e_ref, e_style))",
        "intuition": "Transforms activations along AFFECT HEAD inside Speech Emotion & Global Style Token Prosody Encoder (SER / GST)."
      }
    }
  }
})
