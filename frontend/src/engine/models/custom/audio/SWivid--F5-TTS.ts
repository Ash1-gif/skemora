import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "SWivid/F5-TTS",
  "archKey": "swivid_f5_tts_arch",
  "family": "audio",
  "subfamilyId": "audio.flow_diffusion_tts",
  "priority": "P1",
  "displayName": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS)",
  "paperOrFamily": "SWivid - Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)",
  "summary": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) (SWivid/F5-TTS) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 1,057,977 HF downloads).",
  "mechanisms": [
    "Flow-Matching / Diffusion TTS backbone (flow_diffusion_tts)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)"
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
    ],
    "stageOverrides": {
      "ftts_flow": {
        "innerBlocks": [
          {
            "idSuffix": "adaln1",
            "label": "AdaLN-Zero (t + cond)",
            "sublabel": "gamma_1, beta_1, alpha_1",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Conditional Flow-Matching DiT Backbone (OT-CFM Velocity Field)",
            "sublabel": "[B, T_mel, D]",
            "kind": "attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "xattn",
            "label": "Prompt / Cond Cross-Attn",
            "sublabel": "K, V from conditioner",
            "kind": "cross_attn"
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "AdaLN Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "SwiGLU / GeGLU FFN",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res3",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) Tensor Flow",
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
    "tourTitle": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) Live Walkthrough",
    "focusSummary": "Traces F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "ftts_cond": {
        "headline": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS): Text / Phoneme Aligner & Reference Voice Conditioning",
        "summary": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) (multi-stage latent tensor pipeline).",
        "formula": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
        "intuition": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_time": {
        "headline": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS): Continuous Flow Time Schedule (t in [0, 1])",
        "summary": "Samples continuous ODE integration timesteps bridging Gaussian noise x_0 to clean Mel frames x_1. Configured on F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) (multi-stage latent tensor pipeline).",
        "formula": "t_emb = MLP(Sinusoid(t)); z_t = (1-t)*eps + t*x_1",
        "intuition": "Transforms activations along FLOW TIME SCHEDULE inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_flow": {
        "headline": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS): Conditional Flow-Matching DiT Backbone (OT-CFM Velocity Field)",
        "summary": "Predicts deterministic optimal-transport velocity trajectories across full sequences via AdaLN-Zero DiT blocks and RK4/Euler ODE steps. Configured on F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) (multi-stage latent tensor pipeline).",
        "formula": "v_theta = DiT_RoPE_AdaLN(z_t, C, t_emb); x_{t+dt} = x_t + dt*v_theta",
        "intuition": "Transforms activations along FLOW-MATCHING DIT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_voc": {
        "headline": "F5-TTS / E2-TTS (Flow-Matching Diffusion TTS): Vocos / BigVGAN Neural Vocoder Waveform Synthesis",
        "summary": "Converts predicted flow-matched Mel frames cleanly into natural zero-shot cloned speech waveforms. Configured on F5-TTS / E2-TTS (Flow-Matching Diffusion TTS) (multi-stage latent tensor pipeline).",
        "formula": "wav = Vocoder(Mel_predicted)",
        "intuition": "Transforms activations along VOCOS / BIGVGAN inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      }
    }
  }
})
