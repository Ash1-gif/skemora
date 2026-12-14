import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/Nemotron-H-8B-Base-8K",
  "archKey": "nvidia_nemotron_h_8b_base_8k_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_ssm_transformer",
  "priority": "P3",
  "displayName": "Nemotron-H 8B",
  "paperOrFamily": "nvidia - Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)",
  "summary": "Nemotron-H 8B (nvidia/Nemotron-H-8B-Base-8K) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (52 layers, D=4096; 59,141 HF downloads).",
  "mechanisms": [
    "NemotronHForCausalLM backbone (nemotron_h)",
    "52 layers with D=4096, 32 heads",
    "Subfamily family grammar: Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 52,
    "heads": 32,
    "kvHeads": 8,
    "intermediate": 21504,
    "vocab": 131072,
    "contextLength": 8192
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "8,192 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "52 layers / 32 heads (8 KV)",
        "detail": "D=4096 - NemotronHForCausalLM"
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
    "focusLabel": "Nemotron-H 8B Tensor Flow",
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
    "tourTitle": "Nemotron-H 8B Live Walkthrough",
    "focusSummary": "Traces Nemotron-H 8B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (52 layers, D=4096).",
    "stageNarrations": {
      "hyb_embed": {
        "headline": "Nemotron-H 8B: Token Embedding & Hybrid Layer Schedule",
        "summary": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Nemotron-H 8B (D=4096).",
        "formula": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
        "intuition": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_mamba": {
        "headline": "Nemotron-H 8B: Mamba-2 SSM Backbone Layers",
        "summary": "Handles majority of depth via O(N) Mamba selective scans to compress arbitrarily long context at O(1) KV memory. Configured on Nemotron-H 8B (D=4096).",
        "formula": "h_ssm = OutProj(Scan(Conv1d(x), A_bar, B_bar, C) * SiLU(z))",
        "intuition": "Transforms activations along SSM STREAM inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_attn": {
        "headline": "Nemotron-H 8B: Periodic GQA Attention Layers",
        "summary": "Injects periodic full Grouped-Query Attention layers (e.g., 1:7 ratio or parallel Falcon-H1) for exact associative copy recall. Configured on Nemotron-H 8B (D=4096).",
        "formula": "h_attn = O_proj(GQA(RoPE(Q), RoPE(K), V))",
        "intuition": "Transforms activations along GQA RECALL inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_head": {
        "headline": "Nemotron-H 8B: Merged Residual Stream & LM Head",
        "summary": "Merges SSM and periodic attention streams and projects final normalized states into vocabulary predictions. Configured on Nemotron-H 8B (D=4096).",
        "formula": "logits = W_lm * RMSNorm(h_merged)",
        "intuition": "Transforms activations along LM HEAD inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      }
    }
  }
})
