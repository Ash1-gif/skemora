import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "speechbrain/tts-tacotron2-ljspeech",
  "archKey": "speechbrain_tts_tacotron2_ljspeech_arch",
  "family": "audio",
  "subfamilyId": "audio.speaker_diarization_vad",
  "priority": "P5",
  "displayName": "tts-tacotron2-ljspeech",
  "paperOrFamily": "speechbrain - SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)",
  "summary": "tts-tacotron2-ljspeech (speechbrain/tts-tacotron2-ljspeech) implements SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) via SincNet / ECAPA-TDNN Speaker (4 architectural stages, multi-stage latent tensor pipeline; 612 HF downloads).",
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
    "focusLabel": "tts-tacotron2-ljspeech Tensor Flow",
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
    "tourTitle": "tts-tacotron2-ljspeech Live Walkthrough",
    "focusSummary": "Traces tts-tacotron2-ljspeech across SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "spk_sinc": {
        "headline": "tts-tacotron2-ljspeech: Parametric SincNet Filterbank / FBank Waveform Front-End",
        "summary": "Applies interpretable band-pass sinc filters directly on waveforms to isolate vocal pitch and formant bands. Configured on tts-tacotron2-ljspeech (multi-stage latent tensor pipeline).",
        "formula": "F = LearnableSincConv1d(waveform) -> TemporalBlocks",
        "intuition": "Transforms activations along SINCNET / FBANK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)."
      },
      "spk_tdnn": {
        "headline": "tts-tacotron2-ljspeech: Multi-Scale SE-Res2Block TDNN / Dilated Temporal Pyramid",
        "summary": "Processes dilated temporal contexts (multi-scale SE-Res2Blocks) and aggregates multi-layer acoustic maps via MFA. Configured on tts-tacotron2-ljspeech (multi-stage latent tensor pipeline).",
        "formula": "H_cat = Concat(Res2Block_d2, Res2Block_d3, Res2Block_d4)",
        "intuition": "Transforms activations along ECAPA-TDNN STACK inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)."
      },
      "spk_asp": {
        "headline": "tts-tacotron2-ljspeech: Channel- & Context-Dependent Attentive Statistics Pooling",
        "summary": "Weights informative voiced speech frames via attention and pools weighted mean + standard deviation across variable durations. Configured on tts-tacotron2-ljspeech (multi-stage latent tensor pipeline).",
        "formula": "mu = sum(alpha_t * h_t), sigma = sqrt(sum(alpha_t * (h_t - mu)^2))",
        "intuition": "Transforms activations along ATTN STATS POOL inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)."
      },
      "spk_head": {
        "headline": "tts-tacotron2-ljspeech: 192-d L2 Speaker Embedding or Framewise Powerset VAD Head",
        "summary": "Projects fixed-length speaker verification embeddings (for cosine clustering) or multi-speaker powerset overlap probabilities. Configured on tts-tacotron2-ljspeech (multi-stage latent tensor pipeline).",
        "formula": "e_spk = L2Norm(Linear([mu ; sigma]))",
        "intuition": "Transforms activations along SPK EMB / VAD inside SincNet / ECAPA-TDNN Speaker Verification & VAD (PyAnnote / SpeechBrain / WeSpeaker)."
      }
    }
  }
})
