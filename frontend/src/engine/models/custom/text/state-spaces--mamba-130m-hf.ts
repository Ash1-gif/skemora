import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "state-spaces/mamba-130m-hf",
  "archKey": "state_spaces_mamba_130m_hf_arch",
  "family": "text",
  "subfamilyId": "text.pure_ssm_mamba",
  "priority": "P3",
  "displayName": "mamba-130m-hf",
  "paperOrFamily": "state-spaces - Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)",
  "summary": "mamba-130m-hf (state-spaces/mamba-130m-hf) implements Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) via MambaForCausalLM (24 layers, D=768; 42,382 HF downloads).",
  "mechanisms": [
    "MambaForCausalLM backbone (mamba)",
    "24 layers with D=768",
    "Subfamily family grammar: Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 24,
    "intermediate": 1536,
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
        "title": "24 layers",
        "detail": "D=768 - MambaForCausalLM"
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
            "sublabel": "D=768",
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
    "focusLabel": "mamba-130m-hf Tensor Flow",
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
    "tourTitle": "mamba-130m-hf Live Walkthrough",
    "focusSummary": "Traces mamba-130m-hf across Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena) (24 layers, D=768).",
    "stageNarrations": {
      "ssm_embed": {
        "headline": "mamba-130m-hf: Token Embedding & Pre-RMSNorm",
        "summary": "Maps token IDs to continuous embeddings without explicit additive positional vectors; sequence order arises from causal convolution and recurrent scan decay. Configured on mamba-130m-hf (D=768).",
        "formula": "X_0 = RMSNorm(Embed_tokens[ids])",
        "intuition": "Transforms activations along SSM EMBED inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)."
      },
      "ssm_scan": {
        "headline": "mamba-130m-hf: Selective State-Space Scan Block (Mamba / Mamba-2)",
        "summary": "Splits input into data & gate branches, applies short Conv1D, computes input-dependent discretization (Delta, B, C), and scans O(N) recurrent state without KV cache. Configured on mamba-130m-hf (D=768).",
        "formula": "h_t = exp(Delta_t * A) * h_{t-1} + Delta_t * B_t * x_t; y_t = C_t * h_t",
        "intuition": "Transforms activations along SELECTIVE SSM inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)."
      },
      "ssm_head": {
        "headline": "mamba-130m-hf: Final RMSNorm & LM Logits Head",
        "summary": "Applies final RMSNorm and projects linear-scan representations to next-token vocabulary logits. Configured on mamba-130m-hf (D=768).",
        "formula": "logits = W_lm * RMSNorm(h_L)",
        "intuition": "Transforms activations along LM HEAD inside Selective State-Space Sequence Model (Mamba / Mamba-2 / Hyena)."
      }
    }
  }
})
