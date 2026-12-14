import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tiiuae/Falcon-H1-7B-Instruct",
  "archKey": "tiiuae_falcon_h1_7b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_ssm_transformer",
  "priority": "P4",
  "displayName": "Falcon-H1-7B-Instruct",
  "paperOrFamily": "tiiuae - Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)",
  "summary": "Falcon-H1-7B-Instruct (tiiuae/Falcon-H1-7B-Instruct) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via FalconH1ForCausalLM (44 layers, D=3072; 9,565 HF downloads).",
  "mechanisms": [
    "FalconH1ForCausalLM backbone (falcon_h1)",
    "44 layers with D=3072, 12 heads",
    "Subfamily family grammar: Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)"
  ],
  "defaultDims": {
    "hidden": 3072,
    "layers": 44,
    "heads": 12,
    "kvHeads": 2,
    "intermediate": 12288,
    "vocab": 130049,
    "contextLength": 262144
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
        "title": "44 layers / 12 heads (2 KV)",
        "detail": "D=3072 - FalconH1ForCausalLM"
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
            "sublabel": "D=3072",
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
            "sublabel": "D=3072",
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
    "focusLabel": "Falcon-H1-7B-Instruct Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "hyb_embed",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "hyb_mamba",
        "archetype": "ssm_scan",
        "headCount": 12
      },
      {
        "stageId": "hyb_attn",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "hyb_head",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Falcon-H1-7B-Instruct Live Walkthrough",
    "focusSummary": "Traces Falcon-H1-7B-Instruct across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (44 layers, D=3072).",
    "stageNarrations": {
      "hyb_embed": {
        "headline": "Falcon-H1-7B-Instruct: Token Embedding & Hybrid Layer Schedule",
        "summary": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Falcon-H1-7B-Instruct (D=3072).",
        "formula": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
        "intuition": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_mamba": {
        "headline": "Falcon-H1-7B-Instruct: Mamba-2 SSM Backbone Layers",
        "summary": "Handles majority of depth via O(N) Mamba selective scans to compress arbitrarily long context at O(1) KV memory. Configured on Falcon-H1-7B-Instruct (D=3072).",
        "formula": "h_ssm = OutProj(Scan(Conv1d(x), A_bar, B_bar, C) * SiLU(z))",
        "intuition": "Transforms activations along SSM STREAM inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_attn": {
        "headline": "Falcon-H1-7B-Instruct: Periodic GQA Attention Layers",
        "summary": "Injects periodic full Grouped-Query Attention layers (e.g., 1:7 ratio or parallel Falcon-H1) for exact associative copy recall. Configured on Falcon-H1-7B-Instruct (D=3072).",
        "formula": "h_attn = O_proj(GQA(RoPE(Q), RoPE(K), V))",
        "intuition": "Transforms activations along GQA RECALL inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_head": {
        "headline": "Falcon-H1-7B-Instruct: Merged Residual Stream & LM Head",
        "summary": "Merges SSM and periodic attention streams and projects final normalized states into vocabulary predictions. Configured on Falcon-H1-7B-Instruct (D=3072).",
        "formula": "logits = W_lm * RMSNorm(h_merged)",
        "intuition": "Transforms activations along LM HEAD inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      }
    }
  }
})
