import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "state-spaces/mamba-2.8b-hf",
  "archKey": "state_spaces_mamba_2_8b_hf_arch",
  "family": "text",
  "subfamilyId": "text.pure_ssm_mamba",
  "priority": "P4",
  "displayName": "Mamba-2.8B",
  "paperOrFamily": "state-spaces - Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)",
  "summary": "Mamba-2.8B (state-spaces/mamba-2.8b-hf) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via MambaForCausalLM (64 layers, D=2560; 3,254 HF downloads).",
  "mechanisms": [
    "MambaForCausalLM backbone (mamba)",
    "64 layers with D=2560",
    "Subfamily family grammar: Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 64,
    "intermediate": 5120,
    "vocab": 50280
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "MambaForCausalLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "64 layers",
        "detail": "D=2560 - MambaForCausalLM"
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
            "sublabel": "D=2560",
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
    "focusLabel": "Mamba-2.8B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "ssm_embed",
        "archetype": "vision_vit"
      },
      {
        "stageId": "ssm_scan",
        "archetype": "ssm_scan"
      },
      {
        "stageId": "ssm_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Mamba-2.8B Live Walkthrough",
    "focusSummary": "Traces Mamba-2.8B across Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) (64 layers, D=2560).",
    "stageNarrations": {
      "ssm_embed": {
        "headline": "Mamba-2.8B: Token Embedding & Pre-RMSNorm",
        "summary": "Maps token IDs to continuous embeddings without explicit additive positional vectors; sequence order arises from causal convolution and recurrent scan decay. Configured on Mamba-2.8B (D=2560).",
        "formula": "X_0 = RMSNorm(Embed_tokens[ids])",
        "intuition": "Transforms activations along SSM EMBED inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)."
      },
      "ssm_scan": {
        "headline": "Mamba-2.8B: Selective State-Space Scan Block (Mamba / Mamba-2)",
        "summary": "Splits input into data & gate branches, applies short Conv1D, computes input-dependent discretization (Delta, B, C), and scans O(N) recurrent state without KV cache. Configured on Mamba-2.8B (D=2560).",
        "formula": "h_t = exp(Delta_t * A) * h_{t-1} + Delta_t * B_t * x_t; y_t = C_t * h_t",
        "intuition": "Transforms activations along SELECTIVE SSM inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)."
      },
      "ssm_head": {
        "headline": "Mamba-2.8B: Final RMSNorm & LM Logits Head",
        "summary": "Applies final RMSNorm and projects linear-scan representations to next-token vocabulary logits. Configured on Mamba-2.8B (D=2560).",
        "formula": "logits = W_lm * RMSNorm(h_L)",
        "intuition": "Transforms activations along LM HEAD inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)."
      }
    }
  }
})
