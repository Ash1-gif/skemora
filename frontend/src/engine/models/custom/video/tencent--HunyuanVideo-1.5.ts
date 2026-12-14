import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tencent/HunyuanVideo-1.5",
  "archKey": "tencent_hunyuanvideo_1_5_arch",
  "family": "video",
  "subfamilyId": "video.diffusion_dit_flow_generation",
  "priority": "P4",
  "displayName": "HunyuanVideo-1.5",
  "paperOrFamily": "tencent - 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)",
  "summary": "HunyuanVideo-1.5 (tencent/HunyuanVideo-1.5) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideo_1_5_Pipeline (2 layers, D=1024; 2,153 HF downloads).",
  "mechanisms": [
    "HunyuanVideo_1_5_Pipeline backbone (HunyuanVideo_1_5_Pipeline)",
    "2 layers with D=1024",
    "Subfamily family grammar: 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)"
  ],
  "traits": [
    "attn.dit_adaln",
    "attn.cross_attn",
    "pos.rope_3d",
    "vae.causal_3d"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 2,
    "resolution": "256x256"
  },
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "256x256"
      }
    ],
    "rightCallouts": [
      {
        "title": "2 layers",
        "detail": "D=1024 - HunyuanVideo_1_5_Pipeline"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "HunyuanVideo-1.5 Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "vdit_cond",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "vdit_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "vdit_vae_in",
        "archetype": "vae_causal_3d"
      },
      {
        "stageId": "vdit_blocks",
        "archetype": "dit_adaln"
      },
      {
        "stageId": "vdit_out",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "HunyuanVideo-1.5 Live Walkthrough",
    "focusSummary": "Traces HunyuanVideo-1.5 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (2 layers, D=1024).",
    "stageNarrations": {
      "vdit_cond": {
        "headline": "HunyuanVideo-1.5: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
        "summary": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on HunyuanVideo-1.5 (D=1024).",
        "formula": "c_txt = PromptProj(T5_or_LLM(prompt))",
        "intuition": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_time": {
        "headline": "HunyuanVideo-1.5: Flow Timestep Sinusoidal Schedule & Frame-Rate Cond",
        "summary": "Generates flow-matching velocity step t conditioning shared across every 3D DiT block. Configured on HunyuanVideo-1.5 (D=1024).",
        "formula": "t_emb = MLP(Sinusoid(t)) + FPS_Embed",
        "intuition": "Transforms activations along FLOW SCHEDULE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_vae_in": {
        "headline": "HunyuanVideo-1.5: 3D Causal Spatio-Temporal VAE Video Compressor",
        "summary": "Compresses pixels spatially by 8x and temporally by 4x via causal 3D convolutions with temporal feature caching. Configured on HunyuanVideo-1.5 (D=1024).",
        "formula": "z_t = Causal3DVAE_Enc(Video) * (1 - t) + eps * t",
        "intuition": "Transforms activations along 3D CAUSAL VAE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_blocks": {
        "headline": "HunyuanVideo-1.5: 3D Axial RoPE Spatio-Temporal DiT + Flow Stack",
        "summary": "Attends jointly across (T, H, W) latent coordinates with decoupled 3D RoPE, text cross-attention, and optional audio track synchronization. Configured on HunyuanVideo-1.5 (D=1024).",
        "formula": "H = AdaLN_3DRoPE_SelfAttn(CrossAttn(H, c_txt)); z_{t-dt} = z_t - dt * v_theta",
        "intuition": "Transforms activations along 3D-ROPE DIT inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_out": {
        "headline": "HunyuanVideo-1.5: 3D Causal VAE Video Decoder (+ Audio Vocoder)",
        "summary": "Expands denoised 3D latents 4x temporally and 8x spatially back into smooth coherent video frames. Configured on HunyuanVideo-1.5 (D=1024).",
        "formula": "Video_hat = Causal3DVAE_Dec(z_0)",
        "intuition": "Transforms activations along 3D VAE DECODE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      }
    }
  }
})
