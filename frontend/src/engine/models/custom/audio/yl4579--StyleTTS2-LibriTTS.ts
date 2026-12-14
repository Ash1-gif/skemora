import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "yl4579/StyleTTS2-LibriTTS",
  "archKey": "yl4579_styletts2_libritts_arch",
  "family": "audio",
  "subfamilyId": "audio.flow_diffusion_tts",
  "priority": "P5",
  "displayName": "StyleTTS 2",
  "paperOrFamily": "yl4579 - Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)",
  "summary": "StyleTTS 2 (yl4579/StyleTTS2-LibriTTS) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Flow-Matching / Diffusion TTS backbone (flow_diffusion_tts)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)"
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
        "detail": "Flow-Matching / Diffusion TTS"
      }
    ],
    "rightCallouts": [
      {
        "title": "Flow-Matching / Diffusion",
        "detail": "Flow-Matching / Diffusion TTS"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "StyleTTS 2 Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "ftts_cond",
        "archetype": "vision_vit"
      },
      {
        "stageId": "ftts_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "ftts_flow",
        "archetype": "dit_adaln"
      },
      {
        "stageId": "ftts_voc",
        "archetype": "flow_tts"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "StyleTTS 2 Live Walkthrough",
    "focusSummary": "Traces StyleTTS 2 across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "ftts_cond": {
        "headline": "StyleTTS 2: Text / Phoneme Aligner & Reference Voice Conditioning",
        "summary": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on StyleTTS 2 (multi-stage latent tensor pipeline).",
        "formula": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
        "intuition": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_time": {
        "headline": "StyleTTS 2: Continuous Flow Time Schedule (t in [0, 1])",
        "summary": "Samples continuous ODE integration timesteps bridging Gaussian noise x_0 to clean Mel frames x_1. Configured on StyleTTS 2 (multi-stage latent tensor pipeline).",
        "formula": "t_emb = MLP(Sinusoid(t)); z_t = (1-t)*eps + t*x_1",
        "intuition": "Transforms activations along FLOW TIME SCHEDULE inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_flow": {
        "headline": "StyleTTS 2: Conditional Flow-Matching DiT Backbone (OT-CFM Velocity Field)",
        "summary": "Predicts deterministic optimal-transport velocity trajectories across full sequences via AdaLN-Zero DiT blocks and RK4/Euler ODE steps. Configured on StyleTTS 2 (multi-stage latent tensor pipeline).",
        "formula": "v_theta = DiT_RoPE_AdaLN(z_t, C, t_emb); x_{t+dt} = x_t + dt*v_theta",
        "intuition": "Transforms activations along FLOW-MATCHING DIT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_voc": {
        "headline": "StyleTTS 2: Vocos / BigVGAN Neural Vocoder Waveform Synthesis",
        "summary": "Converts predicted flow-matched Mel frames cleanly into natural zero-shot cloned speech waveforms. Configured on StyleTTS 2 (multi-stage latent tensor pipeline).",
        "formula": "wav = Vocoder(Mel_predicted)",
        "intuition": "Transforms activations along VOCOS / BIGVGAN inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      }
    }
  }
})
