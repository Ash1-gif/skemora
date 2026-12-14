import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-NVFP4",
  "archKey": "nvidia_nvidia_nemotron_3_5_lightning_30b_a3b_nvfp4_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_ssm_transformer",
  "priority": "P2",
  "displayName": "Nemotron 3.5 Lightning 30B-A3B",
  "paperOrFamily": "nvidia - Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)",
  "summary": "Nemotron 3.5 Lightning 30B-A3B (nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-NVFP4) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (52 layers, D=2688; 688,504 HF downloads).",
  "mechanisms": [
    "NemotronHForCausalLM backbone (nemotron_h)",
    "52 layers with D=2688, 32 heads",
    "Subfamily family grammar: Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)",
    "Mixture-of-Experts routing (6/128 experts active)"
  ],
  "defaultDims": {
    "hidden": 2688,
    "layers": 52,
    "heads": 32,
    "kvHeads": 2,
    "intermediate": 1856,
    "vocab": 131072,
    "contextLength": 1048576,
    "experts": 128,
    "activeExperts": 6
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "1,048,576 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "52 layers / 32 heads (2 KV)",
        "detail": "D=2688 - NemotronHForCausalLM"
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
            "sublabel": "D=2688",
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
            "sublabel": "D=2688",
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
    "focusLabel": "Nemotron 3.5 Lightning 30B-A3B Tensor Flow",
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
    "tourTitle": "Nemotron 3.5 Lightning 30B-A3B Live Walkthrough",
    "focusSummary": "Traces Nemotron 3.5 Lightning 30B-A3B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (52 layers, D=2688).",
    "stageNarrations": {
      "hyb_embed": {
        "headline": "Nemotron 3.5 Lightning 30B-A3B: Token Embedding & Hybrid Layer Schedule",
        "summary": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Nemotron 3.5 Lightning 30B-A3B (D=2688).",
        "formula": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
        "intuition": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_mamba": {
        "headline": "Nemotron 3.5 Lightning 30B-A3B: Mamba-2 SSM Backbone Layers",
        "summary": "Handles majority of depth via O(N) Mamba selective scans to compress arbitrarily long context at O(1) KV memory. Configured on Nemotron 3.5 Lightning 30B-A3B (D=2688).",
        "formula": "h_ssm = OutProj(Scan(Conv1d(x), A_bar, B_bar, C) * SiLU(z))",
        "intuition": "Transforms activations along SSM STREAM inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_attn": {
        "headline": "Nemotron 3.5 Lightning 30B-A3B: Periodic GQA Attention Layers",
        "summary": "Injects periodic full Grouped-Query Attention layers (e.g., 1:7 ratio or parallel Falcon-H1) for exact associative copy recall. Configured on Nemotron 3.5 Lightning 30B-A3B (D=2688).",
        "formula": "h_attn = O_proj(GQA(RoPE(Q), RoPE(K), V))",
        "intuition": "Transforms activations along GQA RECALL inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_head": {
        "headline": "Nemotron 3.5 Lightning 30B-A3B: Merged Residual Stream & LM Head",
        "summary": "Merges SSM and periodic attention streams and projects final normalized states into vocabulary predictions. Configured on Nemotron 3.5 Lightning 30B-A3B (D=2688).",
        "formula": "logits = W_lm * RMSNorm(h_merged)",
        "intuition": "Transforms activations along LM HEAD inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      }
    }
  }
})
