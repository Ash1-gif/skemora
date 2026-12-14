import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ByteDance/Ouro-2.6B-Thinking",
  "archKey": "bytedance_ouro_2_6b_thinking_arch",
  "family": "text",
  "subfamilyId": "text.looped_recurrent_depth",
  "priority": "P4",
  "displayName": "Ouro-Thinking 2.6B",
  "paperOrFamily": "ByteDance - Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)",
  "summary": "Ouro-Thinking 2.6B (ByteDance/Ouro-2.6B-Thinking) implements Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) via OuroForCausalLM (48 layers, D=2048; 12,081 HF downloads).",
  "mechanisms": [
    "OuroForCausalLM backbone (ouro)",
    "48 layers with D=2048, 16 heads",
    "Subfamily family grammar: Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 48,
    "heads": 16,
    "kvHeads": 16,
    "intermediate": 5632,
    "vocab": 49152,
    "contextLength": 65536
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "65,536 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "48 layers / 16 heads (16 KV)",
        "detail": "D=2048 - OuroForCausalLM"
      }
    ],
    "stageOverrides": {
      "loop_pre": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Prelude Context Transformer Layers",
            "sublabel": "D=2048",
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
      },
      "loop_core": {
        "innerBlocks": [
          {
            "idSuffix": "norm",
            "label": "Pre-RMSNorm + InProj",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Test-Time Weight-Tied Looped Recurrent Core",
            "sublabel": "D=2048",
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
    "focusLabel": "Ouro-Thinking 2.6B Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "loop_embed",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "loop_pre",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "loop_core",
        "archetype": "linear_deltanet",
        "headCount": 16
      },
      {
        "stageId": "loop_coda",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Ouro-Thinking 2.6B Live Walkthrough",
    "focusSummary": "Traces Ouro-Thinking 2.6B across Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) (48 layers, D=2048).",
    "stageNarrations": {
      "loop_embed": {
        "headline": "Ouro-Thinking 2.6B: Token Embedding & Prelude Input Block",
        "summary": "Encodes tokens through non-looped prelude Transformer layers to produce fixed input anchor s_0. Configured on Ouro-Thinking 2.6B (D=2048).",
        "formula": "s_0 = PreludeLayers(E[x_ids])",
        "intuition": "Transforms activations along PRELUDE IN inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)."
      },
      "loop_pre": {
        "headline": "Ouro-Thinking 2.6B: Prelude Context Transformer Layers",
        "summary": "Initializes contextual hidden anchor state injected back into every recurrent depth iteration. Configured on Ouro-Thinking 2.6B (D=2048).",
        "formula": "e_anchor = PreludeAttnFFN(X_0)",
        "intuition": "Transforms activations along PRELUDE ATTN inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)."
      },
      "loop_core": {
        "headline": "Ouro-Thinking 2.6B: Test-Time Weight-Tied Looped Recurrent Core",
        "summary": "Reuses a compact weight-tied core block across R variable compute loops at inference time, fusing residual state s_r with anchor e_anchor each cycle. Configured on Ouro-Thinking 2.6B (D=2048).",
        "formula": "s_{r+1} = CoreBlocks(Adapter(Concat(s_r, e_anchor))) for r = 1 .. R",
        "intuition": "Transforms activations along LOOP CORE xR inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)."
      },
      "loop_coda": {
        "headline": "Ouro-Thinking 2.6B: Coda Unembedding Layers & LM Head",
        "summary": "Refines converged latent thought state s_R via coda layers before emitting final vocabulary predictions. Configured on Ouro-Thinking 2.6B (D=2048).",
        "formula": "logits = W_lm * CodaNorm(CodaLayers(s_R))",
        "intuition": "Transforms activations along CODA + HEAD inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)."
      }
    }
  }
})
