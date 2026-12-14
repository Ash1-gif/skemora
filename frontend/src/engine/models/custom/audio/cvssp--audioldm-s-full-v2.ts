import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "cvssp/audioldm-s-full-v2",
  "archKey": "cvssp_audioldm_s_full_v2_arch",
  "family": "audio",
  "subfamilyId": "audio.diffusion_latent_and_dit",
  "priority": "P4",
  "displayName": "audioldm-s-full-v2",
  "paperOrFamily": "cvssp - Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)",
  "summary": "audioldm-s-full-v2 (cvssp/audioldm-s-full-v2) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via AudioLDMPipeline (12 layers, D=768; 2,462 HF downloads).",
  "mechanisms": [
    "AudioLDMPipeline backbone (AudioLDMPipeline)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 50265,
    "contextLength": 514,
    "resolution": "1024px (128 latent)"
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "1024px (128 latent)"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - AudioLDMPipeline"
      }
    ],
    "stageOverrides": {
      "adit_lat": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Oobleck / DCAE 1D Stereo Audio Latent Autoencoder",
            "sublabel": "D=768",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      },
      "adit_dit": {
        "innerBlocks": [
          {
            "idSuffix": "adaln1",
            "label": "AdaLN-Zero (t + cond)",
            "sublabel": "gamma_1, beta_1, alpha_1",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "1D Audio DiT / Linear-Attention Backbone (Stable Audio / ACE-Step)",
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
      },
      "adit_out": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Oobleck 1D Stereo VAE Decoder Waveform Reconstruction",
            "sublabel": "D=768",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "audioldm-s-full-v2 Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "adit_cond",
        "archetype": "prompt_enc",
        "headCount": 12
      },
      {
        "stageId": "adit_time",
        "archetype": "prompt_enc",
        "headCount": 12
      },
      {
        "stageId": "adit_lat",
        "archetype": "vae_causal_3d",
        "headCount": 12
      },
      {
        "stageId": "adit_dit",
        "archetype": "dit_adaln",
        "headCount": 12
      },
      {
        "stageId": "adit_out",
        "archetype": "vae_causal_3d",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "audioldm-s-full-v2 Live Walkthrough",
    "focusSummary": "Traces audioldm-s-full-v2 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (12 layers, D=768).",
    "stageNarrations": {
      "adit_cond": {
        "headline": "audioldm-s-full-v2: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
        "summary": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on audioldm-s-full-v2 (D=768).",
        "formula": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
        "intuition": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_time": {
        "headline": "audioldm-s-full-v2: Continuous Audio Flow / Diffusion Noise Schedule",
        "summary": "Parameterizes diffusion noise level or rectified-flow velocity coordinate t for multi-minute audio synthesis. Configured on audioldm-s-full-v2 (D=768).",
        "formula": "t_emb = TimestepMLP(sigma_t); z_t = alpha_t * z_0 + sigma_t * eps",
        "intuition": "Transforms activations along AUDIO NOISE SCHED inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_lat": {
        "headline": "audioldm-s-full-v2: Oobleck / DCAE 1D Stereo Audio Latent Autoencoder",
        "summary": "Compresses 44.1kHz stereo waveforms ~2048x down into compact 21.5Hz continuous 64-channel audio latents. Configured on audioldm-s-full-v2 (D=768).",
        "formula": "z_0 = OobleckVAE_Enc(Stereo44kHz_Audio)",
        "intuition": "Transforms activations along OOBLECK 1D VAE inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_dit": {
        "headline": "audioldm-s-full-v2: 1D Audio DiT / Linear-Attention Backbone (Stable Audio / ACE-Step)",
        "summary": "Synthesizes coherent long-range musical structure, chord progressions, and synchronized lyrics via 1D RoPE + text cross-attention. Configured on audioldm-s-full-v2 (D=768).",
        "formula": "v_theta = AudioDiT_RoPE_XAttn(z_t, C, t_emb)",
        "intuition": "Transforms activations along 1D AUDIO DIT inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_out": {
        "headline": "audioldm-s-full-v2: Oobleck 1D Stereo VAE Decoder Waveform Reconstruction",
        "summary": "Expands denoised 64-channel audio latents back by 2048x into crisp 44.1kHz stereo music or SFX. Configured on audioldm-s-full-v2 (D=768).",
        "formula": "stereo_wav = OobleckVAE_Dec(z_denoised)",
        "intuition": "Transforms activations along STEREO VAE DEC inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      }
    }
  }
})
