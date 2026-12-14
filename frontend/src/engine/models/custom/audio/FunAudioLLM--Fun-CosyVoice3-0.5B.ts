import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "FunAudioLLM/Fun-CosyVoice3-0.5B",
  "archKey": "funaudiollm_fun_cosyvoice3_0_5b_arch",
  "family": "audio",
  "subfamilyId": "audio.flow_diffusion_tts",
  "priority": "P2",
  "displayName": "Fun-CosyVoice 3.0",
  "paperOrFamily": "FunAudioLLM - Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)",
  "summary": "Fun-CosyVoice 3.0 (FunAudioLLM/Fun-CosyVoice3-0.5B) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via Flow-Matching / Diffusion TTS (4 architectural stages, multi-stage latent tensor pipeline; 129,814 HF downloads).",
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
    "focusLabel": "Fun-CosyVoice 3.0 Tensor Flow",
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
    "tourTitle": "Fun-CosyVoice 3.0 Live Walkthrough",
    "focusSummary": "Traces Fun-CosyVoice 3.0 across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "ftts_cond": {
        "headline": "Fun-CosyVoice 3.0: Text / Phoneme Aligner & Reference Voice Conditioning",
        "summary": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on Fun-CosyVoice 3.0 (multi-stage latent tensor pipeline).",
        "formula": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
        "intuition": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_time": {
        "headline": "Fun-CosyVoice 3.0: Continuous Flow Time Schedule (t in [0, 1])",
        "summary": "Samples continuous ODE integration timesteps bridging Gaussian noise x_0 to clean Mel frames x_1. Configured on Fun-CosyVoice 3.0 (multi-stage latent tensor pipeline).",
        "formula": "t_emb = MLP(Sinusoid(t)); z_t = (1-t)*eps + t*x_1",
        "intuition": "Transforms activations along FLOW TIME SCHEDULE inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_flow": {
        "headline": "Fun-CosyVoice 3.0: Conditional Flow-Matching DiT Backbone (OT-CFM Velocity Field)",
        "summary": "Predicts deterministic optimal-transport velocity trajectories across full sequences via AdaLN-Zero DiT blocks and RK4/Euler ODE steps. Configured on Fun-CosyVoice 3.0 (multi-stage latent tensor pipeline).",
        "formula": "v_theta = DiT_RoPE_AdaLN(z_t, C, t_emb); x_{t+dt} = x_t + dt*v_theta",
        "intuition": "Transforms activations along FLOW-MATCHING DIT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_voc": {
        "headline": "Fun-CosyVoice 3.0: Vocos / BigVGAN Neural Vocoder Waveform Synthesis",
        "summary": "Converts predicted flow-matched Mel frames cleanly into natural zero-shot cloned speech waveforms. Configured on Fun-CosyVoice 3.0 (multi-stage latent tensor pipeline).",
        "formula": "wav = Vocoder(Mel_predicted)",
        "intuition": "Transforms activations along VOCOS / BIGVGAN inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      }
    }
  }
})
