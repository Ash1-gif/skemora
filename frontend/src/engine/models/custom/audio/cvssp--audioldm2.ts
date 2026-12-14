import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "cvssp/audioldm2",
  "archKey": "cvssp_audioldm2_arch",
  "family": "audio",
  "subfamilyId": "audio.diffusion_latent_and_dit",
  "priority": "P4",
  "displayName": "AudioLDM 2",
  "paperOrFamily": "cvssp - Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)",
  "summary": "AudioLDM 2 (cvssp/audioldm2) implements Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) via AudioLDM2Pipeline (16 layers, D=768; 12,101 HF downloads).",
  "mechanisms": [
    "AudioLDM2Pipeline backbone (AudioLDM2Pipeline)",
    "16 layers with D=768",
    "Subfamily family grammar: Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)"
  ],
  "traits": [
    "attn.dit_adaln",
    "attn.cross_attn"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 16,
    "resolution": "256x256"
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "256x256"
      }
    ],
    "rightCallouts": [
      {
        "title": "16 layers",
        "detail": "D=768 - AudioLDM2Pipeline"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "AudioLDM 2 Tensor Flow",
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
    "tourTitle": "AudioLDM 2 Live Walkthrough",
    "focusSummary": "Traces AudioLDM 2 across Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM) (16 layers, D=768).",
    "stageNarrations": {
      "adit_cond": {
        "headline": "AudioLDM 2: Text Prompt (T5/CLAP) + Lyric + Timing Conditioners",
        "summary": "Encodes rich musical descriptions, instrumentation cues, lyrics, and exact track start/duration metadata. Configured on AudioLDM 2 (D=768).",
        "formula": "C = Concat(Proj(T5(prompt)), SecondsStartEnd, LyricTokens)",
        "intuition": "Transforms activations along TEXT + TIMING COND inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_time": {
        "headline": "AudioLDM 2: Continuous Audio Flow / Diffusion Noise Schedule",
        "summary": "Parameterizes diffusion noise level or rectified-flow velocity coordinate t for multi-minute audio synthesis. Configured on AudioLDM 2 (D=768).",
        "formula": "t_emb = TimestepMLP(sigma_t); z_t = alpha_t * z_0 + sigma_t * eps",
        "intuition": "Transforms activations along AUDIO NOISE SCHED inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_lat": {
        "headline": "AudioLDM 2: Oobleck / DCAE 1D Stereo Audio Latent Autoencoder",
        "summary": "Compresses 44.1kHz stereo waveforms ~2048x down into compact 21.5Hz continuous 64-channel audio latents. Configured on AudioLDM 2 (D=768).",
        "formula": "z_0 = OobleckVAE_Enc(Stereo44kHz_Audio)",
        "intuition": "Transforms activations along OOBLECK 1D VAE inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_dit": {
        "headline": "AudioLDM 2: 1D Audio DiT / Linear-Attention Backbone (Stable Audio / ACE-Step)",
        "summary": "Synthesizes coherent long-range musical structure, chord progressions, and synchronized lyrics via 1D RoPE + text cross-attention. Configured on AudioLDM 2 (D=768).",
        "formula": "v_theta = AudioDiT_RoPE_XAttn(z_t, C, t_emb)",
        "intuition": "Transforms activations along 1D AUDIO DIT inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      },
      "adit_out": {
        "headline": "AudioLDM 2: Oobleck 1D Stereo VAE Decoder Waveform Reconstruction",
        "summary": "Expands denoised 64-channel audio latents back by 2048x into crisp 44.1kHz stereo music or SFX. Configured on AudioLDM 2 (D=768).",
        "formula": "stereo_wav = OobleckVAE_Dec(z_denoised)",
        "intuition": "Transforms activations along STEREO VAE DEC inside Latent Audio & Music Diffusion DiT (Stable Audio / ACE-Step / AudioLDM)."
      }
    }
  }
})
