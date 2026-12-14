import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Efficient-Large-Model/Sana_1600M_1024px",
  "archKey": "efficient_large_model_sana_1600m_1024px_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_linear_attention_dit",
  "priority": "P5",
  "displayName": "NVIDIA Sana 1.6B",
  "paperOrFamily": "Efficient-Large-Model - Linear-Attention DiT & Deep Compression AE (Sana)",
  "summary": "NVIDIA Sana 1.6B (Efficient-Large-Model/Sana_1600M_1024px) implements Linear-Attention DiT & Deep Compression AE (Sana) via Linear-Attention DiT & Deep (4 architectural stages, multi-stage latent tensor pipeline; 506 HF downloads).",
  "mechanisms": [
    "Linear-Attention DiT & Deep backbone (diffusion_linear_attention_dit)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Linear-Attention DiT & Deep Compression AE (Sana)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Linear-Attention DiT & Deep"
      }
    ],
    "rightCallouts": [
      {
        "title": "Linear-Attention DiT & Deep",
        "detail": "Linear-Attention DiT & Deep"
      }
    ],
    "stageOverrides": {
      "sana_dcae_enc": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "DC-AE 32x High-Compression Latent Stem",
            "sublabel": "[B, 32, H/32, W/32]",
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
      "sana_lin": {
        "innerBlocks": [
          {
            "idSuffix": "norm",
            "label": "Pre-RMSNorm + InProj",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "ReLU Linear Attention + Mix-FFN DiT Stack",
            "sublabel": "[B, N_tok, D]",
            "kind": "ssm",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      },
      "sana_dec": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "Channel GroupNorm + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Flow Velocity Head & PixelShuffle DC-AE Decode",
            "sublabel": "[B, 3, H, W]",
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
    "focusLabel": "NVIDIA Sana 1.6B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "sana_text_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "sana_dcae_enc",
        "archetype": "vae_causal_3d"
      },
      {
        "stageId": "sana_lin",
        "archetype": "linear_deltanet"
      },
      {
        "stageId": "sana_dec",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "NVIDIA Sana 1.6B Live Walkthrough",
    "focusSummary": "Traces NVIDIA Sana 1.6B across Linear-Attention DiT & Deep Compression AE (Sana) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "sana_text_time": {
        "headline": "NVIDIA Sana 1.6B: Gemma Prompt Encoder & Flow Timestep MLP",
        "summary": "Encodes rich prompt descriptions through a frozen decoder-only Gemma text model paired with flow-matching timestep MLPs. Configured on NVIDIA Sana 1.6B (multi-stage latent tensor pipeline).",
        "formula": "c = CaptionProj(GemmaEnc(prompt)), t_emb = MLP(Sinusoid(t))",
        "intuition": "Transforms activations along GEMMA + TIME inside Linear-Attention DiT & Deep Compression AE (Sana)."
      },
      "sana_dcae_enc": {
        "headline": "NVIDIA Sana 1.6B: DC-AE 32x High-Compression Latent Stem",
        "summary": "Compresses 4K images 32x spatially into ultra-compact 32-channel DC-AE latents via PixelUnshuffle residual shortcuts. Configured on NVIDIA Sana 1.6B (multi-stage latent tensor pipeline).",
        "formula": "z_t = DC_AE_Enc(I) * alpha_t + sigma_t * eps",
        "intuition": "Transforms activations along DC-AE ENC inside Linear-Attention DiT & Deep Compression AE (Sana)."
      },
      "sana_lin": {
        "headline": "NVIDIA Sana 1.6B: ReLU Linear Attention + Mix-FFN DiT Stack",
        "summary": "Replaces quadratic softmax self-attention with associative O(N) ReLU kernel linear attention and 3x3 depthwise Mix-FFN (NoPE). Configured on NVIDIA Sana 1.6B (multi-stage latent tensor pipeline).",
        "formula": "Out = Phi(Q) * (Phi(K)^T * V) / (Phi(Q) * sum(Phi(K))) + MixFFN(x)",
        "intuition": "Transforms activations along O(N) LINEAR DIT inside Linear-Attention DiT & Deep Compression AE (Sana)."
      },
      "sana_dec": {
        "headline": "NVIDIA Sana 1.6B: Flow Velocity Head & PixelShuffle DC-AE Decode",
        "summary": "Unpatchifies denoised f32 latents and expands 32x back to 4K pixels via residual PixelShuffle DC-AE decoder blocks. Configured on NVIDIA Sana 1.6B (multi-stage latent tensor pipeline).",
        "formula": "I_hat = PixelShuffleUp_DC_AE(z_0)",
        "intuition": "Transforms activations along DC-AE DECODE inside Linear-Attention DiT & Deep Compression AE (Sana)."
      }
    }
  }
})
