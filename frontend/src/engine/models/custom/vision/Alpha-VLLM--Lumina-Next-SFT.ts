import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Alpha-VLLM/Lumina-Next-SFT",
  "archKey": "alpha_vllm_lumina_next_sft_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_class_dit",
  "priority": "P5",
  "displayName": "Lumina-Next-SFT",
  "paperOrFamily": "Alpha-VLLM - Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)",
  "summary": "Lumina-Next-SFT (Alpha-VLLM/Lumina-Next-SFT) implements Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) via Class/Text AdaLN-Zero DiT (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Class/Text AdaLN-Zero DiT backbone (diffusion_class_dit)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)"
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
        "detail": "Class/Text AdaLN-Zero DiT"
      }
    ],
    "rightCallouts": [
      {
        "title": "Class/Text AdaLN-Zero DiT",
        "detail": "Class/Text AdaLN-Zero DiT"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Lumina-Next-SFT Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "cdit_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "cdit_caption",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "cdit_blocks",
        "archetype": "dit_adaln"
      },
      {
        "stageId": "cdit_vae",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Lumina-Next-SFT Live Walkthrough",
    "focusSummary": "Traces Lumina-Next-SFT across Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "cdit_time": {
        "headline": "Lumina-Next-SFT: Timestep Sinusoid & Shared AdaLN-Zero MLP",
        "summary": "Synthesizes shared zero-initialized scale, shift, and residual gate parameters across DiT layers from timestep and class/text conditioning. Configured on Lumina-Next-SFT (multi-stage latent tensor pipeline).",
        "formula": "(gamma, beta, alpha) = MLP(SiLU(t_emb + cond_emb))",
        "intuition": "Transforms activations along ADALN-ZERO inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      },
      "cdit_caption": {
        "headline": "Lumina-Next-SFT: Class / T5 Text Caption Projection",
        "summary": "Encodes and projects text tokens or class label embeddings into DiT width D for cross-attention conditioning. Configured on Lumina-Next-SFT (multi-stage latent tensor pipeline).",
        "formula": "c_txt = Linear(T5_Embed(prompt))",
        "intuition": "Transforms activations along CAPTION COND inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      },
      "cdit_blocks": {
        "headline": "Lumina-Next-SFT: AdaLN-Zero Self-Attn + Cross-Attn DiT Stack",
        "summary": "Stacks isotropic DiT blocks modulated by AdaLN scale/shift/gate vectors with text cross-attention across denoising steps. Configured on Lumina-Next-SFT (multi-stage latent tensor pipeline).",
        "formula": "x = x + alpha_1 * MHSA(gamma_1 * LN(x) + beta_1); x = x + CrossAttn(x, c_txt)",
        "intuition": "Transforms activations along DIT BLOCKS inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      },
      "cdit_vae": {
        "headline": "Lumina-Next-SFT: Linear Unpatchify & KL-VAE Pixel Decoder",
        "summary": "Unpatchifies denoised latents and decodes clean images back into full pixel RGB space via KL-VAE. Configured on Lumina-Next-SFT (multi-stage latent tensor pipeline).",
        "formula": "eps_or_v = Reshape(Linear(AdaLN(h_L))), x_0 = Dec_VAE(z_0)",
        "intuition": "Transforms activations along UNPATCH + VAE inside Class/Text AdaLN-Zero DiT (DiT / PixArt / HunyuanDiT / Lumina)."
      }
    }
  }
})
