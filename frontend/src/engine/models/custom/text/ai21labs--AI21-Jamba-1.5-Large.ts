import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ai21labs/AI21-Jamba-1.5-Large",
  "archKey": "ai21labs_ai21_jamba_1_5_large_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_ssm_transformer",
  "priority": "P5",
  "displayName": "AI21 Jamba 1.5 Large",
  "paperOrFamily": "ai21labs - Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)",
  "summary": "AI21 Jamba 1.5 Large (ai21labs/AI21-Jamba-1.5-Large) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via JambaForCausalLM (4 architectural stages, multi-stage latent tensor pipeline; 14 HF downloads).",
  "mechanisms": [
    "JambaForCausalLM backbone (jamba)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)"
  ],
  "traits": [
    "ssm.selective_scan"
  ],
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "JambaForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Scheduled Hybrid SSM +",
        "detail": "JambaForCausalLM"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "AI21 Jamba 1.5 Large Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "hyb_embed",
        "archetype": "vision_vit"
      },
      {
        "stageId": "hyb_mamba",
        "archetype": "ssm_scan"
      },
      {
        "stageId": "hyb_attn",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "hyb_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "AI21 Jamba 1.5 Large Live Walkthrough",
    "focusSummary": "Traces AI21 Jamba 1.5 Large across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "hyb_embed": {
        "headline": "AI21 Jamba 1.5 Large: Token Embedding & Hybrid Layer Schedule",
        "summary": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on AI21 Jamba 1.5 Large (multi-stage latent tensor pipeline).",
        "formula": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
        "intuition": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_mamba": {
        "headline": "AI21 Jamba 1.5 Large: Mamba-2 SSM Backbone Layers",
        "summary": "Handles majority of depth via O(N) Mamba selective scans to compress arbitrarily long context at O(1) KV memory. Configured on AI21 Jamba 1.5 Large (multi-stage latent tensor pipeline).",
        "formula": "h_ssm = OutProj(Scan(Conv1d(x), A_bar, B_bar, C) * SiLU(z))",
        "intuition": "Transforms activations along SSM STREAM inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_attn": {
        "headline": "AI21 Jamba 1.5 Large: Periodic GQA Attention Layers",
        "summary": "Injects periodic full Grouped-Query Attention layers (e.g., 1:7 ratio or parallel Falcon-H1) for exact associative copy recall. Configured on AI21 Jamba 1.5 Large (multi-stage latent tensor pipeline).",
        "formula": "h_attn = O_proj(GQA(RoPE(Q), RoPE(K), V))",
        "intuition": "Transforms activations along GQA RECALL inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_head": {
        "headline": "AI21 Jamba 1.5 Large: Merged Residual Stream & LM Head",
        "summary": "Merges SSM and periodic attention streams and projects final normalized states into vocabulary predictions. Configured on AI21 Jamba 1.5 Large (multi-stage latent tensor pipeline).",
        "formula": "logits = W_lm * RMSNorm(h_merged)",
        "intuition": "Transforms activations along LM HEAD inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      }
    }
  }
})
