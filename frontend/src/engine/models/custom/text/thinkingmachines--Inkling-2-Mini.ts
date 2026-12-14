import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "thinkingmachines/Inkling-2-Mini",
  "archKey": "thinkingmachines_inkling_2_mini_arch",
  "family": "text",
  "subfamilyId": "text.looped_recurrent_depth",
  "priority": "P2",
  "displayName": "Inkling 2 Mini",
  "paperOrFamily": "thinkingmachines - Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)",
  "summary": "Inkling 2 Mini (thinkingmachines/Inkling-2-Mini) implements Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) via Inkling2LoopForConditionalGeneration (24 layers, D=2304; 468,384 HF downloads).",
  "mechanisms": [
    "Inkling2LoopForConditionalGeneration backbone (inkling2_loop)",
    "24 layers with D=2304, 24 heads",
    "Subfamily family grammar: Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)",
    "Mixture-of-Experts routing (8/128 experts active)"
  ],
  "defaultDims": {
    "hidden": 2304,
    "layers": 24,
    "heads": 24,
    "kvHeads": 8,
    "intermediate": 1152,
    "vocab": 201024,
    "contextLength": 1048576,
    "experts": 128,
    "activeExperts": 8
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
        "title": "24 layers / 24 heads (8 KV)",
        "detail": "D=2304 - Inkling2LoopForConditionalGeneration"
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
            "sublabel": "D=2304",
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
            "sublabel": "D=2304",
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
    "focusLabel": "Inkling 2 Mini Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "loop_embed",
        "archetype": "vision_vit",
        "headCount": 24
      },
      {
        "stageId": "loop_pre",
        "archetype": "transformer_gqa",
        "headCount": 24
      },
      {
        "stageId": "loop_core",
        "archetype": "linear_deltanet",
        "headCount": 24
      },
      {
        "stageId": "loop_coda",
        "archetype": "vision_vit",
        "headCount": 24
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Inkling 2 Mini Live Walkthrough",
    "focusSummary": "Traces Inkling 2 Mini across Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn) (24 layers, D=2304).",
    "stageNarrations": {
      "loop_embed": {
        "headline": "Inkling 2 Mini: Token Embedding & Prelude Input Block",
        "summary": "Encodes tokens through non-looped prelude Transformer layers to produce fixed input anchor s_0. Configured on Inkling 2 Mini (D=2304).",
        "formula": "s_0 = PreludeLayers(E[x_ids])",
        "intuition": "Transforms activations along PRELUDE IN inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)."
      },
      "loop_pre": {
        "headline": "Inkling 2 Mini: Prelude Context Transformer Layers",
        "summary": "Initializes contextual hidden anchor state injected back into every recurrent depth iteration. Configured on Inkling 2 Mini (D=2304).",
        "formula": "e_anchor = PreludeAttnFFN(X_0)",
        "intuition": "Transforms activations along PRELUDE ATTN inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)."
      },
      "loop_core": {
        "headline": "Inkling 2 Mini: Test-Time Weight-Tied Looped Recurrent Core",
        "summary": "Reuses a compact weight-tied core block across R variable compute loops at inference time, fusing residual state s_r with anchor e_anchor each cycle. Configured on Inkling 2 Mini (D=2304).",
        "formula": "s_{r+1} = CoreBlocks(Adapter(Concat(s_r, e_anchor))) for r = 1 .. R",
        "intuition": "Transforms activations along LOOP CORE xR inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)."
      },
      "loop_coda": {
        "headline": "Inkling 2 Mini: Coda Unembedding Layers & LM Head",
        "summary": "Refines converged latent thought state s_R via coda layers before emitting final vocabulary predictions. Configured on Inkling 2 Mini (D=2304).",
        "formula": "logits = W_lm * CodaNorm(CodaLayers(s_R))",
        "intuition": "Transforms activations along CODA + HEAD inside Test-Time Recurrent Looped-Depth Transformer (Dory / Inkling-Loop / Huginn)."
      }
    }
  }
})
