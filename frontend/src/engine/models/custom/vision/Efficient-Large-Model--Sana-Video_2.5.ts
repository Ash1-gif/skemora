import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Efficient-Large-Model/Sana-Video_2.5",
  "archKey": "efficient_large_model_sana_video_2_5_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_linear_attention_dit",
  "priority": "P5",
  "displayName": "Sana Video 2.5",
  "paperOrFamily": "Efficient-Large-Model - Linear-Attention DiT & Deep Compression AE (Sana)",
  "summary": "Sana Video 2.5 (Efficient-Large-Model/Sana-Video_2.5) implements Linear-Attention DiT & Deep Compression AE (Sana) via Linear-Attention DiT & Deep (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Linear-Attention DiT & Deep backbone (diffusion_linear_attention_dit)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Linear-Attention DiT & Deep Compression AE (Sana)"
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
        "detail": "Linear-Attention DiT & Deep"
      }
    ],
    "rightCallouts": [
      {
        "title": "Linear-Attention DiT & Deep",
        "detail": "Linear-Attention DiT & Deep"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Sana Video 2.5 Tensor Flow",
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
    "tourTitle": "Sana Video 2.5 Live Walkthrough",
    "focusSummary": "Traces Sana Video 2.5 across Linear-Attention DiT & Deep Compression AE (Sana) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "sana_text_time": {
        "headline": "Sana Video 2.5: Gemma Prompt Encoder & Flow Timestep MLP",
        "summary": "Encodes rich prompt descriptions through a frozen decoder-only Gemma text model paired with flow-matching timestep MLPs. Configured on Sana Video 2.5 (multi-stage latent tensor pipeline).",
        "formula": "c = CaptionProj(GemmaEnc(prompt)), t_emb = MLP(Sinusoid(t))",
        "intuition": "Transforms activations along GEMMA + TIME inside Linear-Attention DiT & Deep Compression AE (Sana)."
      },
      "sana_dcae_enc": {
        "headline": "Sana Video 2.5: DC-AE 32x High-Compression Latent Stem",
        "summary": "Compresses 4K images 32x spatially into ultra-compact 32-channel DC-AE latents via PixelUnshuffle residual shortcuts. Configured on Sana Video 2.5 (multi-stage latent tensor pipeline).",
        "formula": "z_t = DC_AE_Enc(I) * alpha_t + sigma_t * eps",
        "intuition": "Transforms activations along DC-AE ENC inside Linear-Attention DiT & Deep Compression AE (Sana)."
      },
      "sana_lin": {
        "headline": "Sana Video 2.5: ReLU Linear Attention + Mix-FFN DiT Stack",
        "summary": "Replaces quadratic softmax self-attention with associative O(N) ReLU kernel linear attention and 3x3 depthwise Mix-FFN (NoPE). Configured on Sana Video 2.5 (multi-stage latent tensor pipeline).",
        "formula": "Out = Phi(Q) * (Phi(K)^T * V) / (Phi(Q) * sum(Phi(K))) + MixFFN(x)",
        "intuition": "Transforms activations along O(N) LINEAR DIT inside Linear-Attention DiT & Deep Compression AE (Sana)."
      },
      "sana_dec": {
        "headline": "Sana Video 2.5: Flow Velocity Head & PixelShuffle DC-AE Decode",
        "summary": "Unpatchifies denoised f32 latents and expands 32x back to 4K pixels via residual PixelShuffle DC-AE decoder blocks. Configured on Sana Video 2.5 (multi-stage latent tensor pipeline).",
        "formula": "I_hat = PixelShuffleUp_DC_AE(z_0)",
        "intuition": "Transforms activations along DC-AE DECODE inside Linear-Attention DiT & Deep Compression AE (Sana)."
      }
    }
  }
})
