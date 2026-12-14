import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/ijepa_vith14_1k",
  "archKey": "facebook_ijepa_vith14_1k_arch",
  "family": "world_models",
  "subfamilyId": "world_models.joint_embedding_predictive",
  "priority": "P3",
  "displayName": "I-JEPA",
  "paperOrFamily": "facebook - Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)",
  "summary": "I-JEPA (facebook/ijepa_vith14_1k) implements Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2) via IJepaModel (32 layers, D=1280; 17,905 HF downloads).",
  "mechanisms": [
    "IJepaModel backbone (ijepa)",
    "32 layers with D=1280, 16 heads",
    "Subfamily family grammar: Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)"
  ],
  "defaultDims": {
    "hidden": 1280,
    "layers": 32,
    "heads": 16,
    "intermediate": 5120,
    "resolution": "224x224"
  },
  "diagram2d": {
    "inputLabel": "Observation history + latent/discrete agent actions",
    "outputLabel": "Predicted future latent states, rollouts, or rewards",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "224x224"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 16 heads",
        "detail": "D=1280 - IJepaModel"
      }
    ],
    "stageOverrides": {
      "wm_ctx": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Unmasked Visible Patch Context ViT Encoder (I-JEPA / V-JEPA)",
            "sublabel": "D=1280",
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
      "wm_tgt_ema": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Stop-Gradient Momentum EMA Target Encoder Branch (Zero Collapse)",
            "sublabel": "D=1280",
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
      "wm_pred": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Conditioned Mask-Query Predictor Transformer in Abstract Latent Space",
            "sublabel": "D=1280",
            "kind": "cross_attn",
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
    "focusLabel": "I-JEPA Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "wm_ctx",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "wm_tgt_ema",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "wm_pred",
        "archetype": "cross_attn_cond",
        "headCount": 16
      },
      {
        "stageId": "wm_head",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "I-JEPA Live Walkthrough",
    "focusSummary": "Traces I-JEPA across Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2) (32 layers, D=1280).",
    "stageNarrations": {
      "wm_ctx": {
        "headline": "I-JEPA: Unmasked Visible Patch Context ViT Encoder (I-JEPA / V-JEPA)",
        "summary": "Encodes ONLY visible context regions cleanly without generating high-frequency stochastic pixel clutter. Configured on I-JEPA (D=1280).",
        "formula": "S_x = ContextViT_theta(VisiblePatches(x)) [No pixel decoder!]",
        "intuition": "Transforms activations along CONTEXT VIT ENC inside Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)."
      },
      "wm_tgt_ema": {
        "headline": "I-JEPA: Stop-Gradient Momentum EMA Target Encoder Branch (Zero Collapse)",
        "summary": "Runs an Exponential Moving Average copy of the encoder on the unmasked target patch to provide clean semantic supervision representations. Configured on I-JEPA (D=1280).",
        "formula": "S_y = SG(TargetViT_{theta_EMA}(FullInput))[MaskedTargetIndices]",
        "intuition": "Transforms activations along EMA TARGET ENCODER inside Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)."
      },
      "wm_pred": {
        "headline": "I-JEPA: Conditioned Mask-Query Predictor Transformer in Abstract Latent Space",
        "summary": "Predicts target latent patch embeddings at masked spatio-temporal coordinates directly inside representation space. Configured on I-JEPA (D=1280).",
        "formula": "S_hat_y = Predictor_phi(Concat(Proj(S_x), PosMaskTokens_y [+ Action_a_t]))",
        "intuition": "Transforms activations along LATENT PREDICTOR inside Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)."
      },
      "wm_head": {
        "headline": "I-JEPA: L1/Smooth-L1 Latent Representation Regression & Rollout Loss Head",
        "summary": "Matches predicted latent vectors directly against EMA target latents-learning intuitive physics & motion without pixel reconstruction waste. Configured on I-JEPA (D=1280).",
        "formula": "L_JEPA = ||S_hat_y - LayerNorm(S_y)||_1 [Predictable semantics only!]",
        "intuition": "Transforms activations along LATENT JEPA MATCH inside Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)."
      }
    }
  }
})
