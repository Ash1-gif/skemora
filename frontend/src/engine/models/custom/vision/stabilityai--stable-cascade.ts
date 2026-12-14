import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "stabilityai/stable-cascade",
  "archKey": "stabilityai_stable_cascade_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_prior_cascade_unclip",
  "priority": "P3",
  "displayName": "Stable Cascade",
  "paperOrFamily": "stabilityai - Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)",
  "summary": "Stable Cascade (stabilityai/stable-cascade) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via StableCascadeDecoderPipeline (32 layers, D=1280; 15,269 HF downloads).",
  "mechanisms": [
    "StableCascadeDecoderPipeline backbone (StableCascadeDecoderPipeline)",
    "32 layers with D=1280, 20 heads",
    "Subfamily family grammar: Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 32,
    "heads": 20,
    "intermediate": 5120,
    "vocab": 49408,
    "contextLength": 77
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "77 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 20 heads",
        "detail": "D=1280 - StableCascadeDecoderPipeline"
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
            "sublabel": "D=1280",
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
            "sublabel": "D=1280",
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
    "focusLabel": "Stable Cascade Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "unclip_txt",
        "archetype": "prompt_enc",
        "headCount": 20
      },
      {
        "stageId": "unclip_time",
        "archetype": "prompt_enc",
        "headCount": 20
      },
      {
        "stageId": "unclip_dec",
        "archetype": "dit_adaln",
        "headCount": 20
      },
      {
        "stageId": "unclip_vae",
        "archetype": "unet_pyramid",
        "headCount": 20
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Stable Cascade Live Walkthrough",
    "focusSummary": "Traces Stable Cascade across Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) (32 layers, D=1280).",
    "stageNarrations": {
      "unclip_txt": {
        "headline": "Stable Cascade: CLIP Text Prompt Encoder & Token Projection",
        "summary": "Encodes input text tokens into the shared CLIP text-image latent manifold. Configured on Stable Cascade (D=1280).",
        "formula": "c_txt = CLIP_Text(prompt)",
        "intuition": "Transforms activations along CLIP TEXT inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      },
      "unclip_time": {
        "headline": "Stable Cascade: Diffusion Timestep Schedule Conditioning",
        "summary": "Supplies diffusion denoising step conditioning for both prior and cascade stages. Configured on Stable Cascade (D=1280).",
        "formula": "t_emb = MLP(Sinusoid(t))",
        "intuition": "Transforms activations along TIMESTEP inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      },
      "unclip_dec": {
        "headline": "Stable Cascade: Diffusion Prior Transformer (Text -> CLIP Image Embed)",
        "summary": "Iteratively generates target CLIP image embeddings conditioned solely on text prompt embeddings. Configured on Stable Cascade (D=1280).",
        "formula": "z_img_0 = Denoise_Prior(z_img_t, c_txt, t_emb)",
        "intuition": "Transforms activations along PRIOR DIFF inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      },
      "unclip_vae": {
        "headline": "Stable Cascade: Image-Conditioned Decoder U-Net & Upsampler",
        "summary": "Decodes generated CLIP image embedding back to crisp pixels via cascaded low-to-high-res diffusion U-Nets. Configured on Stable Cascade (D=1280).",
        "formula": "I_hat = DecUNet(z_t, z_img_0, c_txt)",
        "intuition": "Transforms activations along IMAGE DECODER inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen)."
      }
    }
  }
})
