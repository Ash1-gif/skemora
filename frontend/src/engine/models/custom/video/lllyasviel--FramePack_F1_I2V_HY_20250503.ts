import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "lllyasviel/FramePack_F1_I2V_HY_20250503",
  "archKey": "lllyasviel_framepack_f1_i2v_hy_20250503_arch",
  "family": "video",
  "subfamilyId": "video.diffusion_dit_flow_generation",
  "priority": "P2",
  "displayName": "FramePack_F1_I2V_HY_20250503",
  "paperOrFamily": "lllyasviel - 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)",
  "summary": "FramePack_F1_I2V_HY_20250503 (lllyasviel/FramePack_F1_I2V_HY_20250503) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via HunyuanVideoTransformer3DModelPacked (20 layers, D=3072; 128,513 HF downloads).",
  "mechanisms": [
    "HunyuanVideoTransformer3DModelPacked backbone (HunyuanVideoTransformer3DModelPacked)",
    "20 layers with D=3072, 24 heads",
    "Subfamily family grammar: 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)"
  ],
  "traits": [
    "attn.mha",
    "norm.qk_norm",
    "attn.dit_adaln",
    "attn.cross_attn",
    "pos.rope_3d",
    "vae.causal_3d"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 20,
    "heads": 24
  },
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "HunyuanVideoTransformer3DModelPacked"
      }
    ],
    "rightCallouts": [
      {
        "title": "20 layers / 24 heads",
        "detail": "D=3072 - HunyuanVideoTransformer3DModelPacked"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "FramePack_F1_I2V_HY_20250503 Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "vdit_cond",
        "archetype": "prompt_enc",
        "headCount": 24
      },
      {
        "stageId": "vdit_time",
        "archetype": "prompt_enc",
        "headCount": 24
      },
      {
        "stageId": "vdit_vae_in",
        "archetype": "vae_causal_3d",
        "headCount": 24
      },
      {
        "stageId": "vdit_blocks",
        "archetype": "dit_adaln",
        "headCount": 24
      },
      {
        "stageId": "vdit_out",
        "archetype": "vae_causal_3d",
        "headCount": 24
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "FramePack_F1_I2V_HY_20250503 Live Walkthrough",
    "focusSummary": "Traces FramePack_F1_I2V_HY_20250503 across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (20 layers, D=3072).",
    "stageNarrations": {
      "vdit_cond": {
        "headline": "FramePack_F1_I2V_HY_20250503: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
        "summary": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on FramePack_F1_I2V_HY_20250503 (D=3072).",
        "formula": "c_txt = PromptProj(T5_or_LLM(prompt))",
        "intuition": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_time": {
        "headline": "FramePack_F1_I2V_HY_20250503: Flow Timestep Sinusoidal Schedule & Frame-Rate Cond",
        "summary": "Generates flow-matching velocity step t conditioning shared across every 3D DiT block. Configured on FramePack_F1_I2V_HY_20250503 (D=3072).",
        "formula": "t_emb = MLP(Sinusoid(t)) + FPS_Embed",
        "intuition": "Transforms activations along FLOW SCHEDULE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_vae_in": {
        "headline": "FramePack_F1_I2V_HY_20250503: 3D Causal Spatio-Temporal VAE Video Compressor",
        "summary": "Compresses pixels spatially by 8x and temporally by 4x via causal 3D convolutions with temporal feature caching. Configured on FramePack_F1_I2V_HY_20250503 (D=3072).",
        "formula": "z_t = Causal3DVAE_Enc(Video) * (1 - t) + eps * t",
        "intuition": "Transforms activations along 3D CAUSAL VAE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_blocks": {
        "headline": "FramePack_F1_I2V_HY_20250503: 3D Axial RoPE Spatio-Temporal DiT + Flow Stack",
        "summary": "Attends jointly across (T, H, W) latent coordinates with decoupled 3D RoPE, text cross-attention, and optional audio track synchronization. Configured on FramePack_F1_I2V_HY_20250503 (D=3072).",
        "formula": "H = AdaLN_3DRoPE_SelfAttn(CrossAttn(H, c_txt)); z_{t-dt} = z_t - dt * v_theta",
        "intuition": "Transforms activations along 3D-ROPE DIT inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_out": {
        "headline": "FramePack_F1_I2V_HY_20250503: 3D Causal VAE Video Decoder (+ Audio Vocoder)",
        "summary": "Expands denoised 3D latents 4x temporally and 8x spatially back into smooth coherent video frames. Configured on FramePack_F1_I2V_HY_20250503 (D=3072).",
        "formula": "Video_hat = Causal3DVAE_Dec(z_0)",
        "intuition": "Transforms activations along 3D VAE DECODE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      }
    }
  }
})
