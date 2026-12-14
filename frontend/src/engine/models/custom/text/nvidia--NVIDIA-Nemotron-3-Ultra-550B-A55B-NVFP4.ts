import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-NVFP4",
  "archKey": "nvidia_nvidia_nemotron_3_ultra_550b_a55b_nvfp4_arch",
  "family": "text",
  "subfamilyId": "text.hybrid_ssm_transformer",
  "priority": "P2",
  "displayName": "Nemotron 3 Ultra 550B-A55B",
  "paperOrFamily": "nvidia - Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)",
  "summary": "Nemotron 3 Ultra 550B-A55B (nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-NVFP4) implements Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) via NemotronHForCausalLM (4 architectural stages, D=8192; 176,720 HF downloads).",
  "mechanisms": [
    "NemotronHForCausalLM backbone (nemotron_h)",
    "4 architectural stages with D=8192, 64 heads",
    "Subfamily family grammar: Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)",
    "Mixture-of-Experts routing (22/512 experts active)"
  ],
  "defaultDims": {
    "hidden": 8192,
    "heads": 64,
    "kvHeads": 2,
    "intermediate": 5120,
    "vocab": 131072,
    "contextLength": 262144,
    "experts": 512,
    "activeExperts": 22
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
        "title": "Scheduled Hybrid SSM / 64 heads (2 KV)",
        "detail": "D=8192 - NemotronHForCausalLM"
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
            "sublabel": "D=8192",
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
            "sublabel": "D=8192",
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
    "focusLabel": "Nemotron 3 Ultra 550B-A55B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "hyb_embed",
        "archetype": "vision_vit",
        "headCount": 64
      },
      {
        "stageId": "hyb_mamba",
        "archetype": "ssm_scan",
        "headCount": 64
      },
      {
        "stageId": "hyb_attn",
        "archetype": "transformer_gqa",
        "headCount": 64
      },
      {
        "stageId": "hyb_head",
        "archetype": "vision_vit",
        "headCount": 64
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Nemotron 3 Ultra 550B-A55B Live Walkthrough",
    "focusSummary": "Traces Nemotron 3 Ultra 550B-A55B across Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1) (4 architectural stages, D=8192).",
    "stageNarrations": {
      "hyb_embed": {
        "headline": "Nemotron 3 Ultra 550B-A55B: Token Embedding & Hybrid Layer Schedule",
        "summary": "Maps input sequence IDs into the residual stream configured with per-layer hybrid schedules. Configured on Nemotron 3 Ultra 550B-A55B (D=8192).",
        "formula": "H_0 = E[x_ids]; layer_types[l] in {mamba, attention}",
        "intuition": "Transforms activations along HYBRID EMBED inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_mamba": {
        "headline": "Nemotron 3 Ultra 550B-A55B: Mamba-2 SSM Backbone Layers",
        "summary": "Handles majority of depth via O(N) Mamba selective scans to compress arbitrarily long context at O(1) KV memory. Configured on Nemotron 3 Ultra 550B-A55B (D=8192).",
        "formula": "h_ssm = OutProj(Scan(Conv1d(x), A_bar, B_bar, C) * SiLU(z))",
        "intuition": "Transforms activations along SSM STREAM inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_attn": {
        "headline": "Nemotron 3 Ultra 550B-A55B: Periodic GQA Attention Layers",
        "summary": "Injects periodic full Grouped-Query Attention layers (e.g., 1:7 ratio or parallel Falcon-H1) for exact associative copy recall. Configured on Nemotron 3 Ultra 550B-A55B (D=8192).",
        "formula": "h_attn = O_proj(GQA(RoPE(Q), RoPE(K), V))",
        "intuition": "Transforms activations along GQA RECALL inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      },
      "hyb_head": {
        "headline": "Nemotron 3 Ultra 550B-A55B: Merged Residual Stream & LM Head",
        "summary": "Merges SSM and periodic attention streams and projects final normalized states into vocabulary predictions. Configured on Nemotron 3 Ultra 550B-A55B (D=8192).",
        "formula": "logits = W_lm * RMSNorm(h_merged)",
        "intuition": "Transforms activations along LM HEAD inside Scheduled Hybrid SSM + Attention + MoE (Jamba / Nemotron-H / Falcon-H1)."
      }
    }
  }
})
