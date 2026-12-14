import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "kandinsky-community/kandinsky-2-2-decoder",
  "archKey": "kandinsky_community_kandinsky_2_2_decoder_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_prior_cascade_unclip",
  "priority": "P5",
  "displayName": "Kandinsky 2.2",
  "paperOrFamily": "kandinsky-community - Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)",
  "summary": "Kandinsky 2.2 (kandinsky-community/kandinsky-2-2-decoder) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via KandinskyV22Pipeline (3 layers, D=768; 1,633 HF downloads).",
  "mechanisms": [
    "KandinskyV22Pipeline backbone (KandinskyV22Pipeline)",
    "3 layers with D=768",
    "Subfamily family grammar: Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 3,
    "resolution": "64x64"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "64x64"
      }
    ],
    "rightCallouts": [
      {
        "title": "3 layers",
        "detail": "D=768 - KandinskyV22Pipeline"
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
            "sublabel": "D=768",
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
            "sublabel": "D=768",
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
    "focusLabel": "Kandinsky 2.2 Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "unclip_txt",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "unclip_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "unclip_dec",
        "archetype": "dit_adaln"
      },
      {
        "stageId": "unclip_vae",
        "archetype": "unet_pyramid"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Kandinsky 2.2 Live Walkthrough",
    "focusSummary": "Traces Kandinsky 2.2 across Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) (3 layers, D=768).",
    "stageNarrations": {
      "unclip_txt": {
        "headline": "Kandinsky 2.2: CLIP Text Prompt Encoder & Token Projection",
        "summary": "Encodes input text tokens into the shared CLIP text-image latent manifold. Configured on Kandinsky 2.2 (D=768).",
        "formula": "c_txt = CLIP_Text(prompt)",
        "intuition": "Transforms activations along CLIP TEXT inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      },
      "unclip_time": {
        "headline": "Kandinsky 2.2: Diffusion Timestep Schedule Conditioning",
        "summary": "Supplies diffusion denoising step conditioning for both prior and cascade stages. Configured on Kandinsky 2.2 (D=768).",
        "formula": "t_emb = MLP(Sinusoid(t))",
        "intuition": "Transforms activations along TIMESTEP inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      },
      "unclip_dec": {
        "headline": "Kandinsky 2.2: Diffusion Prior Transformer (Text -> CLIP Image Embed)",
        "summary": "Iteratively generates target CLIP image embeddings conditioned solely on text prompt embeddings. Configured on Kandinsky 2.2 (D=768).",
        "formula": "z_img_0 = Denoise_Prior(z_img_t, c_txt, t_emb)",
        "intuition": "Transforms activations along PRIOR DIFF inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      },
      "unclip_vae": {
        "headline": "Kandinsky 2.2: Image-Conditioned Decoder U-Net & Upsampler",
        "summary": "Decodes generated CLIP image embedding back to crisp pixels via cascaded low-to-high-res diffusion U-Nets. Configured on Kandinsky 2.2 (D=768).",
        "formula": "I_hat = DecUNet(z_t, z_img_0, c_txt)",
        "intuition": "Transforms activations along IMAGE DECODER inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      }
    }
  }
})
