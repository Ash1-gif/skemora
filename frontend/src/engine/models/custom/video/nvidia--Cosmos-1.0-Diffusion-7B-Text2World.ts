import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/Cosmos-1.0-Diffusion-7B-Text2World",
  "archKey": "nvidia_cosmos_1_0_diffusion_7b_text2world_arch",
  "family": "video",
  "subfamilyId": "video.diffusion_dit_flow_generation",
  "priority": "P5",
  "displayName": "NVIDIA Cosmos Predict1 7B",
  "paperOrFamily": "nvidia - 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)",
  "summary": "NVIDIA Cosmos Predict1 7B (nvidia/Cosmos-1.0-Diffusion-7B-Text2World) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via 3D-RoPE Spatiotemporal Video (5 architectural stages, multi-stage latent tensor pipeline; 69 HF downloads).",
  "mechanisms": [
    "3D-RoPE Spatiotemporal Video backbone (diffusion_dit_flow_generation)",
    "5 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)"
  ],
  "traits": [
    "attn.dit_adaln",
    "attn.cross_attn",
    "pos.rope_3d",
    "vae.causal_3d"
  ],
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "3D-RoPE Spatiotemporal Video"
      }
    ],
    "rightCallouts": [
      {
        "title": "3D-RoPE Spatiotemporal Video",
        "detail": "3D-RoPE Spatiotemporal Video"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "NVIDIA Cosmos Predict1 7B Tensor Flow",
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
    "tourTitle": "NVIDIA Cosmos Predict1 7B Live Walkthrough",
    "focusSummary": "Traces NVIDIA Cosmos Predict1 7B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (5 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "vdit_cond": {
        "headline": "NVIDIA Cosmos Predict1 7B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
        "summary": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on NVIDIA Cosmos Predict1 7B (multi-stage latent tensor pipeline).",
        "formula": "c_txt = PromptProj(T5_or_LLM(prompt))",
        "intuition": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_time": {
        "headline": "NVIDIA Cosmos Predict1 7B: Flow Timestep Sinusoidal Schedule & Frame-Rate Cond",
        "summary": "Generates flow-matching velocity step t conditioning shared across every 3D DiT block. Configured on NVIDIA Cosmos Predict1 7B (multi-stage latent tensor pipeline).",
        "formula": "t_emb = MLP(Sinusoid(t)) + FPS_Embed",
        "intuition": "Transforms activations along FLOW SCHEDULE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_vae_in": {
        "headline": "NVIDIA Cosmos Predict1 7B: 3D Causal Spatio-Temporal VAE Video Compressor",
        "summary": "Compresses pixels spatially by 8x and temporally by 4x via causal 3D convolutions with temporal feature caching. Configured on NVIDIA Cosmos Predict1 7B (multi-stage latent tensor pipeline).",
        "formula": "z_t = Causal3DVAE_Enc(Video) * (1 - t) + eps * t",
        "intuition": "Transforms activations along 3D CAUSAL VAE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_blocks": {
        "headline": "NVIDIA Cosmos Predict1 7B: 3D Axial RoPE Spatio-Temporal DiT + Flow Stack",
        "summary": "Attends jointly across (T, H, W) latent coordinates with decoupled 3D RoPE, text cross-attention, and optional audio track synchronization. Configured on NVIDIA Cosmos Predict1 7B (multi-stage latent tensor pipeline).",
        "formula": "H = AdaLN_3DRoPE_SelfAttn(CrossAttn(H, c_txt)); z_{t-dt} = z_t - dt * v_theta",
        "intuition": "Transforms activations along 3D-ROPE DIT inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_out": {
        "headline": "NVIDIA Cosmos Predict1 7B: 3D Causal VAE Video Decoder (+ Audio Vocoder)",
        "summary": "Expands denoised 3D latents 4x temporally and 8x spatially back into smooth coherent video frames. Configured on NVIDIA Cosmos Predict1 7B (multi-stage latent tensor pipeline).",
        "formula": "Video_hat = Causal3DVAE_Dec(z_0)",
        "intuition": "Transforms activations along 3D VAE DECODE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      }
    }
  }
})
