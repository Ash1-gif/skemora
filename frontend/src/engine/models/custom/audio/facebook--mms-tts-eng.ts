import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/mms-tts-eng",
  "archKey": "facebook_mms_tts_eng_arch",
  "family": "audio",
  "subfamilyId": "audio.flow_diffusion_tts",
  "priority": "P3",
  "displayName": "VITS",
  "paperOrFamily": "facebook - Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)",
  "summary": "VITS (facebook/mms-tts-eng) implements Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) via VitsModel (6 layers, D=192; 55,074 HF downloads).",
  "mechanisms": [
    "VitsModel backbone (vits)",
    "6 layers with D=192, 2 heads",
    "Subfamily family grammar: Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)"
  ],
  "defaultDims": {
    "hidden": 192,
    "layers": 6,
    "heads": 2,
    "intermediate": 768,
    "vocab": 38
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "VitsModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "6 layers / 2 heads",
        "detail": "D=192 - VitsModel"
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
            "sublabel": "D=192",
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
    "focusLabel": "VITS Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "ftts_cond",
        "archetype": "vision_vit",
        "headCount": 2
      },
      {
        "stageId": "ftts_time",
        "archetype": "prompt_enc",
        "headCount": 2
      },
      {
        "stageId": "ftts_flow",
        "archetype": "dit_adaln",
        "headCount": 2
      },
      {
        "stageId": "ftts_voc",
        "archetype": "flow_tts",
        "headCount": 2
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "VITS Live Walkthrough",
    "focusSummary": "Traces VITS across Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice) (6 layers, D=192).",
    "stageNarrations": {
      "ftts_cond": {
        "headline": "VITS: Text / Phoneme Aligner & Reference Voice Conditioning",
        "summary": "Extends or aligns character/phoneme tokens to target duration alongside unmasked reference-speaker spectrogram prefixes. Configured on VITS (D=192).",
        "formula": "C = PadAlign(TextEnc(chars)) + MaskPrompt(Mel_ref)",
        "intuition": "Transforms activations along TEXT + REF PROMPT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_time": {
        "headline": "VITS: Continuous Flow Time Schedule (t in [0, 1])",
        "summary": "Samples continuous ODE integration timesteps bridging Gaussian noise x_0 to clean Mel frames x_1. Configured on VITS (D=192).",
        "formula": "t_emb = MLP(Sinusoid(t)); z_t = (1-t)*eps + t*x_1",
        "intuition": "Transforms activations along FLOW TIME SCHEDULE inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_flow": {
        "headline": "VITS: Conditional Flow-Matching DiT Backbone (OT-CFM Velocity Field)",
        "summary": "Predicts deterministic optimal-transport velocity trajectories across full sequences via AdaLN-Zero DiT blocks and RK4/Euler ODE steps. Configured on VITS (D=192).",
        "formula": "v_theta = DiT_RoPE_AdaLN(z_t, C, t_emb); x_{t+dt} = x_t + dt*v_theta",
        "intuition": "Transforms activations along FLOW-MATCHING DIT inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      },
      "ftts_voc": {
        "headline": "VITS: Vocos / BigVGAN Neural Vocoder Waveform Synthesis",
        "summary": "Converts predicted flow-matched Mel frames cleanly into natural zero-shot cloned speech waveforms. Configured on VITS (D=192).",
        "formula": "wav = Vocoder(Mel_predicted)",
        "intuition": "Transforms activations along VOCOS / BIGVGAN inside Flow-Matching / Diffusion TTS (F5-TTS / CosyVoice / VibeVoice)."
      }
    }
  }
})
