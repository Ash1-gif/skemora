import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "kandinsky-community/kandinsky-3",
  "archKey": "kandinsky_community_kandinsky_3_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_prior_cascade_unclip",
  "priority": "P5",
  "displayName": "Kandinsky 3.0",
  "paperOrFamily": "kandinsky-community - Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)",
  "summary": "Kandinsky 3.0 (kandinsky-community/kandinsky-3) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via Kandinsky3Pipeline (32 layers, D=4096; 345 HF downloads).",
  "mechanisms": [
    "Kandinsky3Pipeline backbone (Kandinsky3Pipeline)",
    "32 layers with D=4096, 16 heads",
    "Subfamily family grammar: Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 16,
    "vocab": 32128,
    "contextLength": 512
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "512 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 16 heads",
        "detail": "D=4096 - Kandinsky3Pipeline"
      }
    ],
    "stageOverrides": {
      "unclip_dec": {
        "innerBlocks": [
          {
            "idSuffix": "adaln1",
            "label": "AdaLN-Zero (t + cond)",
            "sublabel": "gamma_1, beta_1, alpha_1",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Diffusion Prior Transformer (Text -> CLIP Image Embed)",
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
      "unclip_vae": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Image-Conditioned Decoder U-Net & Upsampler",
            "sublabel": "D=4096",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "sattn",
            "label": "Spatial Self & Cross-Attn",
            "kind": "attn"
          },
          {
            "idSuffix": "resample",
            "label": "2x Nearest Upsample + Skip",
            "kind": "pool"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "Kandinsky 3.0 Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "unclip_txt",
        "archetype": "prompt_enc",
        "headCount": 16
      },
      {
        "stageId": "unclip_time",
        "archetype": "prompt_enc",
        "headCount": 16
      },
      {
        "stageId": "unclip_dec",
        "archetype": "dit_adaln",
        "headCount": 16
      },
      {
        "stageId": "unclip_vae",
        "archetype": "unet_pyramid",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Kandinsky 3.0 Live Walkthrough",
    "focusSummary": "Traces Kandinsky 3.0 across Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) (32 layers, D=4096).",
    "stageNarrations": {
      "unclip_txt": {
        "headline": "Kandinsky 3.0: CLIP Text Prompt Encoder & Token Projection",
        "summary": "Encodes input text tokens into the shared CLIP text-image latent manifold. Configured on Kandinsky 3.0 (D=4096).",
        "formula": "c_txt = CLIP_Text(prompt)",
        "intuition": "Transforms activations along CLIP TEXT inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      },
      "unclip_time": {
        "headline": "Kandinsky 3.0: Diffusion Timestep Schedule Conditioning",
        "summary": "Supplies diffusion denoising step conditioning for both prior and cascade stages. Configured on Kandinsky 3.0 (D=4096).",
        "formula": "t_emb = MLP(Sinusoid(t))",
        "intuition": "Transforms activations along TIMESTEP inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      },
      "unclip_dec": {
        "headline": "Kandinsky 3.0: Diffusion Prior Transformer (Text -> CLIP Image Embed)",
        "summary": "Iteratively generates target CLIP image embeddings conditioned solely on text prompt embeddings. Configured on Kandinsky 3.0 (D=4096).",
        "formula": "z_img_0 = Denoise_Prior(z_img_t, c_txt, t_emb)",
        "intuition": "Transforms activations along PRIOR DIFF inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      },
      "unclip_vae": {
        "headline": "Kandinsky 3.0: Image-Conditioned Decoder U-Net & Upsampler",
        "summary": "Decodes generated CLIP image embedding back to crisp pixels via cascaded low-to-high-res diffusion U-Nets. Configured on Kandinsky 3.0 (D=4096).",
        "formula": "I_hat = DecUNet(z_t, z_img_0, c_txt)",
        "intuition": "Transforms activations along IMAGE DECODER inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      }
    }
  }
})
