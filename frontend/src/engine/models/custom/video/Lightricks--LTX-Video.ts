import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Lightricks/LTX-Video",
  "archKey": "lightricks_ltx_video_arch",
  "family": "video",
  "subfamilyId": "video.diffusion_dit_flow_generation",
  "priority": "P1",
  "displayName": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT)",
  "paperOrFamily": "Lightricks - 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)",
  "summary": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) (Lightricks/LTX-Video) implements 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) via LTXPipeline (28 layers, D=4096; 2,295,720 HF downloads).",
  "mechanisms": [
    "LTXPipeline backbone (LTXPipeline)",
    "28 layers with D=4096, 32 heads",
    "Subfamily family grammar: 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 28,
    "heads": 32,
    "vocab": 32128
  },
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "LTXPipeline"
      }
    ],
    "rightCallouts": [
      {
        "title": "28 layers / 32 heads",
        "detail": "D=4096 - LTXPipeline"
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
            "sublabel": "D=4096",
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
            "sublabel": "D=4096",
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
            "sublabel": "D=4096",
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
    "focusLabel": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "vdit_cond",
        "archetype": "prompt_enc",
        "headCount": 32
      },
      {
        "stageId": "vdit_time",
        "archetype": "prompt_enc",
        "headCount": 32
      },
      {
        "stageId": "vdit_vae_in",
        "archetype": "vae_causal_3d",
        "headCount": 32
      },
      {
        "stageId": "vdit_blocks",
        "archetype": "dit_adaln",
        "headCount": 32
      },
      {
        "stageId": "vdit_out",
        "archetype": "vae_causal_3d",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) Live Walkthrough",
    "focusSummary": "Traces LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) across 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo) (28 layers, D=4096).",
    "stageNarrations": {
      "vdit_cond": {
        "headline": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT): Long-Context Text Prompt Encoder (UMT5 / T5 / LLaMA)",
        "summary": "Encodes rich temporal motion, camera panning, and scene instructions into conditioning vectors. Configured on LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) (D=4096).",
        "formula": "c_txt = PromptProj(T5_or_LLM(prompt))",
        "intuition": "Transforms activations along PROMPT ENC inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_time": {
        "headline": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT): Flow Timestep Sinusoidal Schedule & Frame-Rate Cond",
        "summary": "Generates flow-matching velocity step t conditioning shared across every 3D DiT block. Configured on LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) (D=4096).",
        "formula": "t_emb = MLP(Sinusoid(t)) + FPS_Embed",
        "intuition": "Transforms activations along FLOW SCHEDULE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_vae_in": {
        "headline": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT): 3D Causal Spatio-Temporal VAE Video Compressor",
        "summary": "Compresses pixels spatially by 8x and temporally by 4x via causal 3D convolutions with temporal feature caching. Configured on LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) (D=4096).",
        "formula": "z_t = Causal3DVAE_Enc(Video) * (1 - t) + eps * t",
        "intuition": "Transforms activations along 3D CAUSAL VAE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_blocks": {
        "headline": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT): 3D Axial RoPE Spatio-Temporal DiT + Flow Stack",
        "summary": "Attends jointly across (T, H, W) latent coordinates with decoupled 3D RoPE, text cross-attention, and optional audio track synchronization. Configured on LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) (D=4096).",
        "formula": "H = AdaLN_3DRoPE_SelfAttn(CrossAttn(H, c_txt)); z_{t-dt} = z_t - dt * v_theta",
        "intuition": "Transforms activations along 3D-ROPE DIT inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      },
      "vdit_out": {
        "headline": "LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT): 3D Causal VAE Video Decoder (+ Audio Vocoder)",
        "summary": "Expands denoised 3D latents 4x temporally and 8x spatially back into smooth coherent video frames. Configured on LTX-Video / LTX-2.3 / LTX-2.5 (AV DiT) (D=4096).",
        "formula": "Video_hat = Causal3DVAE_Dec(z_0)",
        "intuition": "Transforms activations along 3D VAE DECODE inside 3D-RoPE Spatiotemporal Video Flow DiT (Wan / LTX / CogVideoX / HunyuanVideo)."
      }
    }
  }
})
