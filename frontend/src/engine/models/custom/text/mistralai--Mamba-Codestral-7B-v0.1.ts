import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "mistralai/Mamba-Codestral-7B-v0.1",
  "archKey": "mistralai_mamba_codestral_7b_v0_1_arch",
  "family": "text",
  "subfamilyId": "text.pure_ssm_mamba",
  "priority": "P3",
  "displayName": "Codestral Mamba 7B",
  "paperOrFamily": "mistralai - Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)",
  "summary": "Codestral Mamba 7B (mistralai/Mamba-Codestral-7B-v0.1) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via Mamba2ForCausalLM (64 layers, D=4096; 19,836 HF downloads).",
  "mechanisms": [
    "Mamba2ForCausalLM backbone (mamba2)",
    "64 layers with D=4096, 128 heads",
    "Subfamily family grammar: Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 64,
    "heads": 128,
    "intermediate": 8192,
    "vocab": 32768
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Mamba2ForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "64 layers / 128 heads",
        "detail": "D=4096 - Mamba2ForCausalLM"
      }
    ],
    "stageOverrides": {
      "ssm_scan": {
        "innerBlocks": [
          {
            "idSuffix": "norm",
            "label": "Pre-RMSNorm + InProj",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Selective State-Space Scan Block (Mamba / Mamba-2)",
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
      }
    }
  },
  "atlas3d": {
    "focusLabel": "Codestral Mamba 7B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "ssm_embed",
        "archetype": "vision_vit",
        "headCount": 128
      },
      {
        "stageId": "ssm_scan",
        "archetype": "ssm_scan",
        "headCount": 128
      },
      {
        "stageId": "ssm_head",
        "archetype": "vision_vit",
        "headCount": 128
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Codestral Mamba 7B Live Walkthrough",
    "focusSummary": "Traces Codestral Mamba 7B across Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) (64 layers, D=4096).",
    "stageNarrations": {
      "ssm_embed": {
        "headline": "Codestral Mamba 7B: Token Embedding & Pre-RMSNorm",
        "summary": "Maps token IDs to continuous embeddings without explicit additive positional vectors; sequence order arises from causal convolution and recurrent scan decay. Configured on Codestral Mamba 7B (D=4096).",
        "formula": "X_0 = RMSNorm(Embed_tokens[ids])",
        "intuition": "Transforms activations along SSM EMBED inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)."
      },
      "ssm_scan": {
        "headline": "Codestral Mamba 7B: Selective State-Space Scan Block (Mamba / Mamba-2)",
        "summary": "Splits input into data & gate branches, applies short Conv1D, computes input-dependent discretization (Delta, B, C), and scans O(N) recurrent state without KV cache. Configured on Codestral Mamba 7B (D=4096).",
        "formula": "h_t = exp(Delta_t * A) * h_{t-1} + Delta_t * B_t * x_t; y_t = C_t * h_t",
        "intuition": "Transforms activations along SELECTIVE SSM inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)."
      },
      "ssm_head": {
        "headline": "Codestral Mamba 7B: Final RMSNorm & LM Logits Head",
        "summary": "Applies final RMSNorm and projects linear-scan representations to next-token vocabulary logits. Configured on Codestral Mamba 7B (D=4096).",
        "formula": "logits = W_lm * RMSNorm(h_L)",
        "intuition": "Transforms activations along LM HEAD inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)."
      }
    }
  }
})
