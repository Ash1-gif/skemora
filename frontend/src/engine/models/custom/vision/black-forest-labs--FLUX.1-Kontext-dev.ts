import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "black-forest-labs/FLUX.1-Kontext-dev",
  "archKey": "black_forest_labs_flux_1_kontext_dev_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_mmdit_flow_matching",
  "priority": "P3",
  "displayName": "FLUX.1 Kontext Dev",
  "paperOrFamily": "black-forest-labs - MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)",
  "summary": "FLUX.1 Kontext Dev (black-forest-labs/FLUX.1-Kontext-dev) implements MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) via FluxKontextPipeline (5 architectural stages, multi-stage latent tensor pipeline; 116,204 HF downloads).",
  "mechanisms": [
    "FluxKontextPipeline backbone (FluxKontextPipeline)",
    "5 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)"
  ],
  "traits": [
    "attn.dit_adaln",
    "attn.cross_attn"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "FluxKontextPipeline"
      }
    ],
    "rightCallouts": [
      {
        "title": "MMDiT Rectified Flow",
        "detail": "FluxKontextPipeline"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "FLUX.1 Kontext Dev Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "mmdit_text",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "mmdit_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "mmdit_latent",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mmdit_joint",
        "archetype": "dit_adaln"
      },
      {
        "stageId": "mmdit_vae",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "FLUX.1 Kontext Dev Live Walkthrough",
    "focusSummary": "Traces FLUX.1 Kontext Dev across MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage) (5 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "mmdit_text": {
        "headline": "FLUX.1 Kontext Dev: Multi-Text Encoders (T5-XXL + CLIP-L / Qwen)",
        "summary": "Encodes long descriptive prompts with T5-XXL and semantic style tokens with CLIP, aligning them to joint MMDiT width. Configured on FLUX.1 Kontext Dev (multi-stage latent tensor pipeline).",
        "formula": "c_txt = Proj(Concat(T5_XXL, CLIP_L))",
        "intuition": "Transforms activations along TEXT ENCODERS inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_time": {
        "headline": "FLUX.1 Kontext Dev: Rectified-Flow Timestep & Guidance MLP",
        "summary": "Generates rectified-flow timestep and guidance-distillation conditioning signals driving every MMDiT AdaLN-Zero gate. Configured on FLUX.1 Kontext Dev (multi-stage latent tensor pipeline).",
        "formula": "mod = AdaLN_MLP(Sinusoid(t) + Guidance(w) + PooledCLIP)",
        "intuition": "Transforms activations along FLOW TIMESTEP inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_latent": {
        "headline": "FLUX.1 Kontext Dev: 16-Ch Latent 2x2 Patchify & 2D Axis RoPE",
        "summary": "Patches noisy 16-channel flow latents into sequence tokens tagged with 2D spatial Rotary Position Embeddings. Configured on FLUX.1 Kontext Dev (multi-stage latent tensor pipeline).",
        "formula": "z_tok = Linear(Patchify_2x2(z_t)) + RoPE_2D(row, col)",
        "intuition": "Transforms activations along PATCHIFY + ROPE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_joint": {
        "headline": "FLUX.1 Kontext Dev: Dual-Stream & Single-Stream MMDiT Velocity Stack",
        "summary": "Runs dual-stream modality-specific QKV/FFN projections with shared joint attention, single-stream DiT blocks, and rectified-flow ODE denoising. Configured on FLUX.1 Kontext Dev (multi-stage latent tensor pipeline).",
        "formula": "Attn([Q_img; Q_txt], [K_img; K_txt], [V_img; V_txt]), v_theta = ProjOut(AdaLN(h_img))",
        "intuition": "Transforms activations along JOINT MMDIT inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      },
      "mmdit_vae": {
        "headline": "FLUX.1 Kontext Dev: 16-Ch Flow KL-VAE Latent Decoder",
        "summary": "Unscales clean 16-channel rectified-flow latents and upsamples 8x through high-fidelity KL-VAE ResNet blocks into sharp RGB pixels. Configured on FLUX.1 Kontext Dev (multi-stage latent tensor pipeline).",
        "formula": "x_0 = VAE_Dec(Unscale(z_0))",
        "intuition": "Transforms activations along 16-CH KL-VAE inside MMDiT Rectified Flow Transformer (FLUX / SD3 / QwenImage)."
      }
    }
  }
})
