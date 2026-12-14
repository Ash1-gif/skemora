import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "HiDream-ai/HiDream-I1-Full",
  "archKey": "hidream_ai_hidream_i1_full_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_mmdit_flow_matching",
  "priority": "P5",
  "displayName": "HiDream-I1-Full",
  "paperOrFamily": "HiDream-ai - MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)",
  "summary": "HiDream-I1-Full (HiDream-ai/HiDream-I1-Full) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via HiDreamImagePipeline (12 layers, D=768; 1,151 HF downloads).",
  "mechanisms": [
    "HiDreamImagePipeline backbone (HiDreamImagePipeline)",
    "12 layers with D=768, 20 heads",
    "Subfamily family grammar: MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)"
  ],
  "traits": [
    "attn.mha",
    "attn.dit_adaln",
    "attn.cross_attn"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 20,
    "intermediate": 3072,
    "vocab": 49408,
    "contextLength": 248,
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
        "title": "12 layers / 20 heads",
        "detail": "D=768 - HiDreamImagePipeline"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "HiDream-I1-Full Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "mmdit_text",
        "archetype": "prompt_enc",
        "headCount": 20
      },
      {
        "stageId": "mmdit_time",
        "archetype": "prompt_enc",
        "headCount": 20
      },
      {
        "stageId": "mmdit_latent",
        "archetype": "vision_vit",
        "headCount": 20
      },
      {
        "stageId": "mmdit_joint",
        "archetype": "dit_adaln",
        "headCount": 20
      },
      {
        "stageId": "mmdit_vae",
        "archetype": "vae_causal_3d",
        "headCount": 20
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "HiDream-I1-Full Live Walkthrough",
    "focusSummary": "Traces HiDream-I1-Full across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (12 layers, D=768).",
    "stageNarrations": {
      "mmdit_text": {
        "headline": "HiDream-I1-Full: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
        "summary": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on HiDream-I1-Full (D=768).",
        "formula": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
        "intuition": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_time": {
        "headline": "HiDream-I1-Full: Rectified-Flow Timestep & Guidance MLP",
        "summary": "Generates rectified-flow timestep and guidance-distillation conditioning signals driving every MMDiT AdaLN-Zero gate. Configured on HiDream-I1-Full (D=768).",
        "formula": "mod = AdaLN_MLP(Sinusoid(t) + Guidance(w) + PooledCLIP)",
        "intuition": "Transforms activations along FLOW TIMESTEP inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_latent": {
        "headline": "HiDream-I1-Full: 16-Ch Latent 2x2 Patchify & 2D Axis RoPE",
        "summary": "Patches noisy 16-channel flow latents into sequence tokens tagged with 2D spatial Rotary Position Embeddings. Configured on HiDream-I1-Full (D=768).",
        "formula": "z_tok = Linear(Patchify_2x2(z_t)) + RoPE_2D(row, col)",
        "intuition": "Transforms activations along PATCHIFY + ROPE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_joint": {
        "headline": "HiDream-I1-Full: Dual-Stream & Single-Stream MMDiT Velocity Stack",
        "summary": "Runs dual-stream modality-specific QKV/FFN projections with shared joint attention, single-stream DiT blocks, and rectified-flow ODE denoising. Configured on HiDream-I1-Full (D=768).",
        "formula": "Attn([Q_img; Q_txt], [K_img; K_txt], [V_img; V_txt]), v_theta = ProjOut(AdaLN(h_img))",
        "intuition": "Transforms activations along JOINT MMDIT inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_vae": {
        "headline": "HiDream-I1-Full: 16-Ch Flow KL-VAE Latent Decoder",
        "summary": "Unscales clean 16-channel rectified-flow latents and upsamples 8x through high-fidelity KL-VAE ResNet blocks into sharp RGB pixels. Configured on HiDream-I1-Full (D=768).",
        "formula": "x_0 = VAE_Dec(Unscale(z_0))",
        "intuition": "Transforms activations along 16-CH KL-VAE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      }
    }
  }
})
