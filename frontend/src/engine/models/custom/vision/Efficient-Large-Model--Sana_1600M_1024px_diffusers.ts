import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Efficient-Large-Model/Sana_1600M_1024px_diffusers",
  "archKey": "efficient_large_model_sana_1600m_1024px_diffusers_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_linear_attention_dit",
  "priority": "P5",
  "displayName": "Sana 1.5 / 1.6B (Linear-Attention DiT)",
  "paperOrFamily": "Efficient-Large-Model - Linear-Attention DiT & Deep Compression AE (Sana)",
  "summary": "Sana 1.5 / 1.6B (Linear-Attention DiT) (Efficient-Large-Model/Sana_1600M_1024px_diffusers) implements Linear-Attention DiT & Deep Compression AE (Sana) via SanaPipeline (26 layers, D=2304; verified HF checkpoint).",
  "mechanisms": [
    "SanaPipeline backbone (SanaPipeline)",
    "26 layers with D=2304, 70 heads",
    "Subfamily family grammar: Linear-Attention DiT & Deep Compression AE (Sana)"
  ],
  "defaultDims": {
    "hidden": 2304,
    "layers": 26,
    "heads": 70,
    "kvHeads": 4,
    "intermediate": 9216,
    "vocab": 256000,
    "contextLength": 8192,
    "resolution": "32x32"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "32x32"
      }
    ],
    "rightCallouts": [
      {
        "title": "26 layers / 70 heads (4 KV)",
        "detail": "D=2304 - SanaPipeline"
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
            "sublabel": "D=2304",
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
            "sublabel": "D=2304",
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
            "sublabel": "D=2304",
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
    "focusLabel": "Sana 1.5 / 1.6B (Linear-Attention DiT) Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "sana_text_time",
        "archetype": "prompt_enc",
        "headCount": 70
      },
      {
        "stageId": "sana_dcae_enc",
        "archetype": "vae_causal_3d",
        "headCount": 70
      },
      {
        "stageId": "sana_lin",
        "archetype": "linear_deltanet",
        "headCount": 70
      },
      {
        "stageId": "sana_dec",
        "archetype": "vae_causal_3d",
        "headCount": 70
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Sana 1.5 / 1.6B (Linear-Attention DiT) Live Walkthrough",
    "focusSummary": "Traces Sana 1.5 / 1.6B (Linear-Attention DiT) across Linear-Attention DiT & Deep Compression AE (Sana) (26 layers, D=2304).",
    "stageNarrations": {
      "sana_text_time": {
        "headline": "Sana 1.5 / 1.6B (Linear-Attention DiT): Gemma Prompt Encoder & Flow Timestep MLP",
        "summary": "Encodes rich prompt descriptions through a frozen decoder-only Gemma text model paired with flow-matching timestep MLPs. Configured on Sana 1.5 / 1.6B (Linear-Attention DiT) (D=2304).",
        "formula": "c = CaptionProj(GemmaEnc(prompt)), t_emb = MLP(Sinusoid(t))",
        "intuition": "Transforms activations along GEMMA + TIME inside Linear-Attention DiT & Deep Compression AE (Sana)."
      },
      "sana_dcae_enc": {
        "headline": "Sana 1.5 / 1.6B (Linear-Attention DiT): DC-AE 32x High-Compression Latent Stem",
        "summary": "Compresses 4K images 32x spatially into ultra-compact 32-channel DC-AE latents via PixelUnshuffle residual shortcuts. Configured on Sana 1.5 / 1.6B (Linear-Attention DiT) (D=2304).",
        "formula": "z_t = DC_AE_Enc(I) * alpha_t + sigma_t * eps",
        "intuition": "Transforms activations along DC-AE ENC inside Linear-Attention DiT & Deep Compression AE (Sana)."
      },
      "sana_lin": {
        "headline": "Sana 1.5 / 1.6B (Linear-Attention DiT): ReLU Linear Attention + Mix-FFN DiT Stack",
        "summary": "Replaces quadratic softmax self-attention with associative O(N) ReLU kernel linear attention and 3x3 depthwise Mix-FFN (NoPE). Configured on Sana 1.5 / 1.6B (Linear-Attention DiT) (D=2304).",
        "formula": "Out = Phi(Q) * (Phi(K)^T * V) / (Phi(Q) * sum(Phi(K))) + MixFFN(x)",
        "intuition": "Transforms activations along O(N) LINEAR DIT inside Linear-Attention DiT & Deep Compression AE (Sana)."
      },
      "sana_dec": {
        "headline": "Sana 1.5 / 1.6B (Linear-Attention DiT): Flow Velocity Head & PixelShuffle DC-AE Decode",
        "summary": "Unpatchifies denoised f32 latents and expands 32x back to 4K pixels via residual PixelShuffle DC-AE decoder blocks. Configured on Sana 1.5 / 1.6B (Linear-Attention DiT) (D=2304).",
        "formula": "I_hat = PixelShuffleUp_DC_AE(z_0)",
        "intuition": "Transforms activations along DC-AE DECODE inside Linear-Attention DiT & Deep Compression AE (Sana)."
      }
    }
  }
})
