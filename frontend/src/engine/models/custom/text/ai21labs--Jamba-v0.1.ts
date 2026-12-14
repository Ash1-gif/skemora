import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ai21labs/Jamba-v0.1",
  "archKey": "ai21labs_jamba_v0_1_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_ssm_transformer",
  "priority": "P4",
  "displayName": "Jamba-v0.1",
  "paperOrFamily": "ai21labs - Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)",
  "summary": "Jamba-v0.1 (ai21labs/Jamba-v0.1) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via JambaForCausalLM (32 layers, D=4096; 4,017 HF downloads).",
  "mechanisms": [
    "JambaForCausalLM backbone (jamba)",
    "32 layers with D=4096, 32 heads",
    "Subfamily family grammar: Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)",
    "Mixture-of-Experts routing (2/16 experts active)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 32,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 14336,
    "vocab": 65536,
    "contextLength": 262144,
    "experts": 16,
    "activeExperts": 2
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "262,144 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads (8 KV)",
        "detail": "D=4096 - JambaForCausalLM"
      }
    ],
    "stageOverrides": {
      "hyb_mamba": {
        "innerBlocks": [
          {
            "idSuffix": "norm",
            "label": "Pre-RMSNorm + InProj",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Mamba-2 SSM Backbone Layers",
            "sublabel": "D=4096",
            "kind": "ssm",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      },
      "hyb_attn": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Periodic GQA Attention Layers",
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
            "idSuffix": "norm2",
            "label": "Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "Feed Forward MLP",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "Jamba-v0.1 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "hyb_embed",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "hyb_mamba",
        "archetype": "ssm_scan",
        "headCount": 32
      },
      {
        "stageId": "hyb_attn",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "hyb_head",
        "archetype": "vision_vit",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Jamba-v0.1 Live Walkthrough",
    "focusSummary": "Traces Jamba-v0.1 across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (32 layers, D=4096).",
    "stageNarrations": {
      "hyb_embed": {
        "headline": "Jamba-v0.1: Token Embedding & Hybrid Layer Schedule",
        "summary": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Jamba-v0.1 (D=4096).",
        "formula": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
        "intuition": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_mamba": {
        "headline": "Jamba-v0.1: Mamba-2 SSM Backbone Layers",
        "summary": "Handles majority of depth via O(N) Mamba selective scans to compress arbitrarily long context at O(1) KV memory. Configured on Jamba-v0.1 (D=4096).",
        "formula": "h_ssm = OutProj(Scan(Conv1d(x), A_bar, B_bar, C) * SiLU(z))",
        "intuition": "Transforms activations along SSM STREAM inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_attn": {
        "headline": "Jamba-v0.1: Periodic GQA Attention Layers",
        "summary": "Injects periodic full Grouped-Query Attention layers (e.g., 1:7 ratio or parallel Falcon-H1) for exact associative copy recall. Configured on Jamba-v0.1 (D=4096).",
        "formula": "h_attn = O_proj(GQA(RoPE(Q), RoPE(K), V))",
        "intuition": "Transforms activations along GQA RECALL inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_head": {
        "headline": "Jamba-v0.1: Merged Residual Stream & LM Head",
        "summary": "Merges SSM and periodic attention streams and projects final normalized states into vocabulary predictions. Configured on Jamba-v0.1 (D=4096).",
        "formula": "logits = W_lm * RMSNorm(h_merged)",
        "intuition": "Transforms activations along LM HEAD inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      }
    }
  }
})
