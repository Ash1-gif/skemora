import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "deepseek-ai/Janus-Pro-7B",
  "archKey": "deepseek_ai_janus_pro_7b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.unified_any_to_any",
  "priority": "P4",
  "displayName": "Janus-Pro 7B",
  "paperOrFamily": "deepseek-ai - Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)",
  "summary": "Janus-Pro 7B (deepseek-ai/Janus-Pro-7B) implements Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) via Unified Discrete Any-to-Any (4 architectural stages, multi-stage latent tensor pipeline; 5,403 HF downloads).",
  "mechanisms": [
    "Unified Discrete Any-to-Any backbone (multi_modality)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Unified Discrete Any-to-Any"
      }
    ],
    "rightCallouts": [
      {
        "title": "Unified Discrete Any-to-Any",
        "detail": "Unified Discrete Any-to-Any"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Janus-Pro 7B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "any_vq_enc",
        "archetype": "vae_causal_3d"
      },
      {
        "stageId": "any_tok",
        "archetype": "vision_vit"
      },
      {
        "stageId": "any_tr",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "any_vq_dec",
        "archetype": "vae_causal_3d"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Janus-Pro 7B Live Walkthrough",
    "focusSummary": "Traces Janus-Pro 7B across Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "any_vq_enc": {
        "headline": "Janus-Pro 7B: Discrete VQ-GAN / Pixel Codebook Image Tokenizer",
        "summary": "Encodes input images into a grid of discrete visual codebook indices inside the unified vocabulary. Configured on Janus-Pro 7B (multi-stage latent tensor pipeline).",
        "formula": "z_q = Quantize(VQ_Enc(Image)) -> [img_token_ids]",
        "intuition": "Transforms activations along VQ IMAGE ENC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      },
      "any_tok": {
        "headline": "Janus-Pro 7B: Shared Text + Discrete Vision Multimodal Embedding",
        "summary": "Embeds text subwords and discrete visual codebook IDs into a single shared residual stream. Configured on Janus-Pro 7B (multi-stage latent tensor pipeline).",
        "formula": "E = UnifiedEmbed(Concat(text_ids, vis_vq_ids))",
        "intuition": "Transforms activations along SHARED VOCAB inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      },
      "any_tr": {
        "headline": "Janus-Pro 7B: Unified Any-to-Any Autoregressive / Hybrid Transformer",
        "summary": "Processes mixed text-image sequences with QK-Norm stability (or hybrid AR + continuous diffusion flow heads in Janus/Transfusion). Configured on Janus-Pro 7B (multi-stage latent tensor pipeline).",
        "formula": "H = QKNorm_SwiGLU_Transformer(E)",
        "intuition": "Transforms activations along ANY-TO-ANY TR inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      },
      "any_vq_dec": {
        "headline": "Janus-Pro 7B: Discrete VQ Decoder & Unified Multimodal Output Heads",
        "summary": "Routes generated text indices out as language tokens and generated image VQ codes through the VQGAN decoder into RGB images. Configured on Janus-Pro 7B (multi-stage latent tensor pipeline).",
        "formula": "Image = VQ_Dec(Gen_VQ_Tokens); Text = LM_Head(H)",
        "intuition": "Transforms activations along TEXT + VQ DEC inside Unified Discrete Any-to-Any Transformer (Chameleon / Janus / Gemma 4)."
      }
    }
  }
})
