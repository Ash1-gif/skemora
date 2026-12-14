import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ACE-Step/ACE-Step-v1-3.5B",
  "archKey": "ace_step_ace_step_v1_3_5b_arch",
  "family": "audio",
  "subfamilyId": "audio.diffusion_latent_and_dit",
  "priority": "P5",
  "displayName": "ACE-Step v1 3.5B",
  "paperOrFamily": "ACE-Step - Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)",
  "summary": "ACE-Step v1 3.5B (ACE-Step/ACE-Step-v1-3.5B) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via ACEStepTransformer2DModel (24 layers, D=2560; verified HF checkpoint).",
  "mechanisms": [
    "ACEStepTransformer2DModel backbone (ACEStepTransformer2DModel)",
    "24 layers with D=2560, 20 heads",
    "Subfamily family grammar: Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 24,
    "heads": 20
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "ACEStepTransformer2DModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 20 heads",
        "detail": "D=2560 - ACEStepTransformer2DModel"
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
            "sublabel": "D=2560",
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
            "sublabel": "D=2560",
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
            "sublabel": "D=2560",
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
    "focusLabel": "ACE-Step v1 3.5B Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "adit_cond",
        "archetype": "prompt_enc",
        "headCount": 20
      },
      {
        "stageId": "adit_time",
        "archetype": "prompt_enc",
        "headCount": 20
      },
      {
        "stageId": "adit_lat",
        "archetype": "vae_causal_3d",
        "headCount": 20
      },
      {
        "stageId": "adit_dit",
        "archetype": "dit_adaln",
        "headCount": 20
      },
      {
        "stageId": "adit_out",
        "archetype": "vae_causal_3d",
        "headCount": 20
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "ACE-Step v1 3.5B Live Walkthrough",
    "focusSummary": "Traces ACE-Step v1 3.5B across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (24 layers, D=2560).",
    "stageNarrations": {
      "adit_cond": {
        "headline": "ACE-Step v1 3.5B: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
        "summary": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on ACE-Step v1 3.5B (D=2560).",
        "formula": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
        "intuition": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_time": {
        "headline": "ACE-Step v1 3.5B: Continuous Audio Flow / Diffusion Noise Schedule",
        "summary": "Parameterizes diffusion noise level or rectified-flow velocity coordinate t for multi-minute audio synthesis. Configured on ACE-Step v1 3.5B (D=2560).",
        "formula": "t_emb = TimestepMLP(sigma_t); z_t = alpha_t * z_0 + sigma_t * eps",
        "intuition": "Transforms activations along AUDIO NOISE SCHED inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_lat": {
        "headline": "ACE-Step v1 3.5B: Oobleck / DCAE 1D Stereo Audio Latent Autoencoder",
        "summary": "Compresses 44.1kHz stereo waveforms ~2048x down into compact 21.5Hz continuous 64-channel audio latents. Configured on ACE-Step v1 3.5B (D=2560).",
        "formula": "z_0 = OobleckVAE_Enc(Stereo44kHz_Audio)",
        "intuition": "Transforms activations along OOBLECK 1D VAE inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_dit": {
        "headline": "ACE-Step v1 3.5B: 1D Audio DiT / Linear-Attention Backbone (Stable Audio / ACE-Step)",
        "summary": "Synthesizes coherent long-range musical structure, chord progressions, and synchronized lyrics via 1D RoPE + text cross-attention. Configured on ACE-Step v1 3.5B (D=2560).",
        "formula": "v_theta = AudioDiT_RoPE_XAttn(z_t, C, t_emb)",
        "intuition": "Transforms activations along 1D AUDIO DIT inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_out": {
        "headline": "ACE-Step v1 3.5B: Oobleck 1D Stereo VAE Decoder Waveform Reconstruction",
        "summary": "Expands denoised 64-channel audio latents back by 2048x into crisp 44.1kHz stereo music or SFX. Configured on ACE-Step v1 3.5B (D=2560).",
        "formula": "stereo_wav = OobleckVAE_Dec(z_denoised)",
        "intuition": "Transforms activations along STEREO VAE DEC inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      }
    }
  }
})
