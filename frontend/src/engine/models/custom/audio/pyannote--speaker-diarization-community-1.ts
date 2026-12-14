import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "pyannote/speaker-diarization-community-1",
  "archKey": "pyannote_speaker_diarization_community_1_arch",
  "family": "audio",
  "subfamilyId": "audio.speaker_diarization_vad",
  "priority": "P1",
  "displayName": "pyannote Speaker Diarization Community 1",
  "paperOrFamily": "pyannote - SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)",
  "summary": "pyannote Speaker Diarization Community 1 (pyannote/speaker-diarization-community-1) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 4,849,767 HF downloads).",
  "mechanisms": [
    "SincNet / ECAPA-TDNN Speaker backbone (speaker_diarization_vad)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)"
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
        "detail": "SincNet / ECAPA-TDNN Speaker"
      }
    ],
    "rightCallouts": [
      {
        "title": "SincNet / ECAPA-TDNN Speaker",
        "detail": "SincNet / ECAPA-TDNN Speaker"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "pyannote Speaker Diarization Community 1 Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "spk_sinc",
        "archetype": "mel_conformer"
      },
      {
        "stageId": "spk_tdnn",
        "archetype": "vision_vit"
      },
      {
        "stageId": "spk_asp",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "spk_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "pyannote Speaker Diarization Community 1 Live Walkthrough",
    "focusSummary": "Traces pyannote Speaker Diarization Community 1 across SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "spk_sinc": {
        "headline": "pyannote Speaker Diarization Community 1: Parametric SincNet Filterbank / FBank Waveform Front-End",
        "summary": "Applies interpretable band-pass sinc filters directly on waveforms to isolate vocal pitch and formant bands. Configured on pyannote Speaker Diarization Community 1 (multi-stage latent tensor pipeline).",
        "formula": "F = LearnableSincConv1d(waveform) -> TemporalBlocks",
        "intuition": "Transforms activations along SINCNET / FBANK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)."
      },
      "spk_tdnn": {
        "headline": "pyannote Speaker Diarization Community 1: Multi-Scale SE-Res2Block TDNN / Dilated Temporal Pyramid",
        "summary": "Processes dilated temporal contexts (multi-scale SE-Res2Blocks) and aggregates multi-layer acoustic maps via MFA. Configured on pyannote Speaker Diarization Community 1 (multi-stage latent tensor pipeline).",
        "formula": "H_cat = Concat(Res2Block_d2, Res2Block_d3, Res2Block_d4)",
        "intuition": "Transforms activations along ECAPA-TDNN STACK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)."
      },
      "spk_asp": {
        "headline": "pyannote Speaker Diarization Community 1: Channel- & Context-Dependent Attentive Statistics Pooling",
        "summary": "Weights informative voiced speech frames via attention and pools weighted mean + standard deviation across variable durations. Configured on pyannote Speaker Diarization Community 1 (multi-stage latent tensor pipeline).",
        "formula": "mu = sum(alpha_t * h_t), sigma = sqrt(sum(alpha_t * (h_t - mu)^2))",
        "intuition": "Transforms activations along ATTN STATS POOL inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)."
      },
      "spk_head": {
        "headline": "pyannote Speaker Diarization Community 1: 192-d L2 Speaker Embedding or Framewise Powerset VAD Head",
        "summary": "Projects fixed-length speaker verification embeddings (for cosine clustering) or multi-speaker powerset overlap probabilities. Configured on pyannote Speaker Diarization Community 1 (multi-stage latent tensor pipeline).",
        "formula": "e_spk = L2Norm(Linear([mu ; sigma]))",
        "intuition": "Transforms activations along SPK EMB / VAD inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)."
      }
    }
  }
})
