import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Wan-AI/Wan2.2-TI2V-5B",
  "archKey": "wan_ai_wan2_2_ti2v_5b_arch",
  "family": "video",
  "subfamilyId": "video.diffusion_dit_flow_generation",
  "priority": "P3",
  "displayName": "Wan2.2-TI2V-5B",
  "paperOrFamily": "Alibaba Tongyi Wan Team (Wan2.2 TI2V-5B)",
  "summary": "Wan2.2-TI2V-5B fuses an UMT5-XXL prompt encoder with a 16x16x4 causal 3D video VAE and a 30-layer, 24-head (D=3072) 3D Axial-RoPE Rectified-Flow DiT backbone for text-and-image-to-video synthesis.",
  "mechanisms": [
    "30-layer 3D Axial RoPE Spatio-Temporal DiT (D=3072, 24 heads, FFN=14336)",
    "16x16x4 causal 3D spatiotemporal video VAE (48 latent channels)",
    "UMT5-XXL prompt conditioning via decoupled cross-attention",
    "Rectified-flow velocity prediction v_theta(z_t, t, c)"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 30,
    "heads": 24,
    "intermediate": 14336
  },
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "16x16x4 Causal VAE",
        "detail": "48-ch compressed spacetime latents"
      },
      {
        "title": "UMT5-XXL + Flow t",
        "detail": "Dense prompt K/V + timestep modulation"
      }
    ],
    "rightCallouts": [
      {
        "title": "30 DiT layers / 24 heads",
        "detail": "D=3,072 with 3D Axial RoPE"
      },
      {
        "title": "Flow Matching ODE",
        "detail": "Velocity v_theta over patchified video"
      }
    ],
    "stageOverrides": {
      "vdit_vae_in": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "3D Causal Spatio-Temporal VAE Video Compressor",
            "sublabel": "D=3072",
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
      "vdit_blocks": {
        "innerBlocks": [
          {
            "idSuffix": "adaln1",
            "label": "AdaLN-Zero (t + cond)",
            "sublabel": "gamma_1, beta_1, alpha_1",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "3D Axial RoPE Spatio-Temporal DiT + Flow Stack",
            "sublabel": "D=3072",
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
      "vdit_out": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "3D Causal VAE Video Decoder (+ Audio Vocoder)",
            "sublabel": "D=3072",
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
    "focusLabel": "Wan2.2-TI2V-5B Tensor Flow",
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
    "tourTitle": "Wan2.2-TI2V-5B Live Walkthrough",
    "focusSummary": "Traces Wan2.2-TI2V-5B across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (30 layers, D=3072).",
    "stageNarrations": {
      "vdit_cond": {
        "headline": "Wan2.2-TI2V-5B: Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
        "summary": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on Wan2.2-TI2V-5B (D=3072).",
        "formula": "c_txt = PromptProj(T5_or_LLM(prompt))",
        "intuition": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_time": {
        "headline": "Wan2.2-TI2V-5B: Flow Timestep Sinusoidal Schedule & Frame-Rate Cond",
        "summary": "Generates flow-matching velocity step t conditioning shared across every 3D DiT block. Configured on Wan2.2-TI2V-5B (D=3072).",
        "formula": "t_emb = MLP(Sinusoid(t)) + FPS_Embed",
        "intuition": "Transforms activations along FLOW SCHEDULE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_vae_in": {
        "headline": "Wan2.2-TI2V-5B: 3D Causal Spatio-Temporal VAE Video Compressor",
        "summary": "Compresses pixels spatially by 8x and temporally by 4x via causal 3D convolutions with temporal feature caching. Configured on Wan2.2-TI2V-5B (D=3072).",
        "formula": "z_t = Causal3DVAE_Enc(Video) * (1 - t) + eps * t",
        "intuition": "Transforms activations along 3D CAUSAL VAE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_blocks": {
        "headline": "Wan2.2-TI2V-5B: 3D Axial RoPE Spatio-Temporal DiT + Flow Stack",
        "summary": "Attends jointly across (T, H, W) latent coordinates with decoupled 3D RoPE, text cross-attention, and optional audio track synchronization. Configured on Wan2.2-TI2V-5B (D=3072).",
        "formula": "H = AdaLN_3DRoPE_SelfAttn(CrossAttn(H, c_txt)); z_{t-dt} = z_t - dt * v_theta",
        "intuition": "Transforms activations along 3D-ROPE DIT inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_out": {
        "headline": "Wan2.2-TI2V-5B: 3D Causal VAE Video Decoder (+ Audio Vocoder)",
        "summary": "Expands denoised 3D latents 4x temporally and 8x spatially back into smooth coherent video frames. Configured on Wan2.2-TI2V-5B (D=3072).",
        "formula": "Video_hat = Causal3DVAE_Dec(z_0)",
        "intuition": "Transforms activations along 3D VAE DECODE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      }
    }
  }
})
