import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "MiniMaxAI/MiniMax-Music3",
  "archKey": "minimaxai_minimax_music3_arch",
  "family": "audio",
  "subfamilyId": "audio.diffusion_latent_and_dit",
  "priority": "P4",
  "displayName": "MiniMax Music 3",
  "paperOrFamily": "MiniMaxAI - Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)",
  "summary": "MiniMax Music 3 (MiniMaxAI/MiniMax-Music3) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via MiniMaxMusic3ForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 5,853 HF downloads).",
  "mechanisms": [
    "MiniMaxMusic3ForConditionalGeneration backbone (minimax_music3)",
    "5 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)"
  ],
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "MiniMaxMusic3ForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "Latent Audio & Music",
        "detail": "MiniMaxMusic3ForConditionalGen"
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
            "sublabel": "[B, 64, T/2048]",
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
            "sublabel": "[B, T_lat, D]",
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
            "sublabel": "[B, 2, T_44k]",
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
    "focusLabel": "MiniMax Music 3 Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "adit_cond",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "adit_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "adit_lat",
        "archetype": "vae_causal_3d"
      },
      {
        "stageId": "adit_dit",
        "archetype": "dit_adaln"
      },
      {
        "stageId": "adit_out",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "MiniMax Music 3 Live Walkthrough",
    "focusSummary": "Traces MiniMax Music 3 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (5 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "adit_cond": {
        "headline": "MiniMax Music 3: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
        "summary": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on MiniMax Music 3 (multi-stage latent tensor pipeline).",
        "formula": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
        "intuition": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_time": {
        "headline": "MiniMax Music 3: Continuous Audio Flow / Diffusion Noise Schedule",
        "summary": "Parameterizes diffusion noise level or rectified-flow velocity coordinate t for multi-minute audio synthesis. Configured on MiniMax Music 3 (multi-stage latent tensor pipeline).",
        "formula": "t_emb = TimestepMLP(sigma_t); z_t = alpha_t * z_0 + sigma_t * eps",
        "intuition": "Transforms activations along AUDIO NOISE SCHED inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_lat": {
        "headline": "MiniMax Music 3: Oobleck / DCAE 1D Stereo Audio Latent Autoencoder",
        "summary": "Compresses 44.1kHz stereo waveforms ~2048x down into compact 21.5Hz continuous 64-channel audio latents. Configured on MiniMax Music 3 (multi-stage latent tensor pipeline).",
        "formula": "z_0 = OobleckVAE_Enc(Stereo44kHz_Audio)",
        "intuition": "Transforms activations along OOBLECK 1D VAE inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_dit": {
        "headline": "MiniMax Music 3: 1D Audio DiT / Linear-Attention Backbone (Stable Audio / ACE-Step)",
        "summary": "Synthesizes coherent long-range musical structure, chord progressions, and synchronized lyrics via 1D RoPE + text cross-attention. Configured on MiniMax Music 3 (multi-stage latent tensor pipeline).",
        "formula": "v_theta = AudioDiT_RoPE_XAttn(z_t, C, t_emb)",
        "intuition": "Transforms activations along 1D AUDIO DIT inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_out": {
        "headline": "MiniMax Music 3: Oobleck 1D Stereo VAE Decoder Waveform Reconstruction",
        "summary": "Expands denoised 64-channel audio latents back by 2048x into crisp 44.1kHz stereo music or SFX. Configured on MiniMax Music 3 (multi-stage latent tensor pipeline).",
        "formula": "stereo_wav = OobleckVAE_Dec(z_denoised)",
        "intuition": "Transforms activations along STEREO VAE DEC inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      }
    }
  }
})
