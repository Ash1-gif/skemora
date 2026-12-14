import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Motif-Technologies/Motif-3-Beta",
  "archKey": "motif_technologies_motif_3_beta_arch",
  "family": "video",
  "subfamilyId": "video.diffusion_dit_flow_generation",
  "priority": "P5",
  "displayName": "Motif 3 Beta",
  "paperOrFamily": "Motif-Technologies - 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)",
  "summary": "Motif 3 Beta (Motif-Technologies/Motif-3-Beta) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via MotifForCausalLM (53 layers, D=4096; 328 HF downloads).",
  "mechanisms": [
    "MotifForCausalLM backbone (Motif)",
    "53 layers with D=4096, 80 heads",
    "Subfamily family grammar: 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)",
    "Mixture-of-Experts routing (2/384 experts active)"
  ],
  "traits": [
    "attn.mla",
    "ffn.moe_shared_routed",
    "attn.dit_adaln",
    "attn.cross_attn",
    "pos.rope_3d",
    "vae.causal_3d"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 53,
    "heads": 80,
    "kvHeads": 16,
    "intermediate": 12288,
    "vocab": 220160,
    "contextLength": 262144,
    "experts": 384
  },
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "53 layers / 80 heads (16 KV)",
        "detail": "D=4096 - MotifForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Motif 3 Beta Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "vdit_cond",
        "archetype": "prompt_enc",
        "headCount": 80
      },
      {
        "stageId": "vdit_time",
        "archetype": "prompt_enc",
        "headCount": 80
      },
      {
        "stageId": "vdit_vae_in",
        "archetype": "vae_causal_3d",
        "headCount": 80
      },
      {
        "stageId": "vdit_blocks",
        "archetype": "dit_adaln",
        "headCount": 80
      },
      {
        "stageId": "vdit_out",
        "archetype": "vae_causal_3d",
        "headCount": 80
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Motif 3 Beta Live Walkthrough",
    "focusSummary": "Traces Motif 3 Beta across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (53 layers, D=4096).",
    "stageNarrations": {
      "vdit_cond": {
        "headline": "Motif 3 Beta: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
        "summary": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Motif 3 Beta (D=4096).",
        "formula": "c_txt = PromptProj(T5_or_LLM(prompt))",
        "intuition": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_time": {
        "headline": "Motif 3 Beta: Flow Timestep Sinusoidal Schedule & Frame-Rate Cond",
        "summary": "Generates flow-matching velocity step t conditioning shared across every 3D DiT block. Configured on Motif 3 Beta (D=4096).",
        "formula": "t_emb = MLP(Sinusoid(t)) + FPS_Embed",
        "intuition": "Transforms activations along FLOW SCHEDULE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_vae_in": {
        "headline": "Motif 3 Beta: 3D Causal Spatio-Temporal VAE Video Compressor",
        "summary": "Compresses pixels spatially by 8x and temporally by 4x via causal 3D convolutions with temporal feature caching. Configured on Motif 3 Beta (D=4096).",
        "formula": "z_t = Causal3DVAE_Enc(Video) * (1 - t) + eps * t",
        "intuition": "Transforms activations along 3D CAUSAL VAE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_blocks": {
        "headline": "Motif 3 Beta: 3D Axial RoPE Spatio-Temporal DiT + Flow Stack",
        "summary": "Attends jointly across (T, H, W) latent coordinates with decoupled 3D RoPE, text cross-attention, and optional audio track synchronization. Configured on Motif 3 Beta (D=4096).",
        "formula": "H = AdaLN_3DRoPE_SelfAttn(CrossAttn(H, c_txt)); z_{t-dt} = z_t - dt * v_theta",
        "intuition": "Transforms activations along 3D-ROPE DIT inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_out": {
        "headline": "Motif 3 Beta: 3D Causal VAE Video Decoder (+ Audio Vocoder)",
        "summary": "Expands denoised 3D latents 4x temporally and 8x spatially back into smooth coherent video frames. Configured on Motif 3 Beta (D=4096).",
        "formula": "Video_hat = Causal3DVAE_Dec(z_0)",
        "intuition": "Transforms activations along 3D VAE DECODE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      }
    }
  }
})
