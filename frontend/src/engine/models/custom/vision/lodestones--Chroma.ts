import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "lodestones/Chroma",
  "archKey": "lodestones_chroma_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_mmdit_flow_matching",
  "priority": "P5",
  "displayName": "Chroma",
  "paperOrFamily": "lodestones - MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)",
  "summary": "Chroma (lodestones/Chroma) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via ChromaPipeline (19 layers, D=4096; verified HF checkpoint).",
  "mechanisms": [
    "ChromaPipeline backbone (ChromaPipeline)",
    "19 layers with D=4096, 24 heads",
    "Subfamily family grammar: MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)"
  ],
  "traits": [
    "attn.mha",
    "attn.dit_adaln",
    "attn.cross_attn"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 19,
    "heads": 24,
    "vocab": 32128,
    "resolution": "1024x1024"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "1024x1024"
      }
    ],
    "rightCallouts": [
      {
        "title": "19 layers / 24 heads",
        "detail": "D=4096 - ChromaPipeline"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Chroma Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "mmdit_text",
        "archetype": "prompt_enc",
        "headCount": 24
      },
      {
        "stageId": "mmdit_time",
        "archetype": "prompt_enc",
        "headCount": 24
      },
      {
        "stageId": "mmdit_latent",
        "archetype": "vision_vit",
        "headCount": 24
      },
      {
        "stageId": "mmdit_joint",
        "archetype": "dit_adaln",
        "headCount": 24
      },
      {
        "stageId": "mmdit_vae",
        "archetype": "vae_causal_3d",
        "headCount": 24
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Chroma Live Walkthrough",
    "focusSummary": "Traces Chroma across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (19 layers, D=4096).",
    "stageNarrations": {
      "mmdit_text": {
        "headline": "Chroma: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
        "summary": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on Chroma (D=4096).",
        "formula": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
        "intuition": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_time": {
        "headline": "Chroma: Rectified-Flow Timestep & Guidance MLP",
        "summary": "Generates rectified-flow timestep and guidance-distillation conditioning signals driving every MMDiT AdaLN-Zero gate. Configured on Chroma (D=4096).",
        "formula": "mod = AdaLN_MLP(Sinusoid(t) + Guidance(w) + PooledCLIP)",
        "intuition": "Transforms activations along FLOW TIMESTEP inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_latent": {
        "headline": "Chroma: 16-Ch Latent 2x2 Patchify & 2D Axis RoPE",
        "summary": "Patches noisy 16-channel flow latents into sequence tokens tagged with 2D spatial Rotary Position Embeddings. Configured on Chroma (D=4096).",
        "formula": "z_tok = Linear(Patchify_2x2(z_t)) + RoPE_2D(row, col)",
        "intuition": "Transforms activations along PATCHIFY + ROPE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_joint": {
        "headline": "Chroma: Dual-Stream & Single-Stream MMDiT Velocity Stack",
        "summary": "Runs dual-stream modality-specific QKV/FFN projections with shared joint attention, single-stream DiT blocks, and rectified-flow ODE denoising. Configured on Chroma (D=4096).",
        "formula": "Attn([Q_img; Q_txt], [K_img; K_txt], [V_img; V_txt]), v_theta = ProjOut(AdaLN(h_img))",
        "intuition": "Transforms activations along JOINT MMDIT inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_vae": {
        "headline": "Chroma: 16-Ch Flow KL-VAE Latent Decoder",
        "summary": "Unscales clean 16-channel rectified-flow latents and upsamples 8x through high-fidelity KL-VAE ResNet blocks into sharp RGB pixels. Configured on Chroma (D=4096).",
        "formula": "x_0 = VAE_Dec(Unscale(z_0))",
        "intuition": "Transforms activations along 16-CH KL-VAE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      }
    }
  }
})
