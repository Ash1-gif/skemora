import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/vjepa2-vitl-fpc64-256",
  "archKey": "facebook_vjepa2_vitl_fpc64_256_arch",
  "family": "world_models",
  "subfamilyId": "world_models.joint_embedding_predictive",
  "priority": "P2",
  "displayName": "Meta V-JEPA 2",
  "paperOrFamily": "facebook - Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)",
  "summary": "Meta V-JEPA 2 (facebook/vjepa2-vitl-fpc64-256) implements Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2) via VJEPA2Model (24 layers, D=1024; 281,592 HF downloads).",
  "mechanisms": [
    "VJEPA2Model backbone (vjepa2)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "resolution": "256x256"
  },
  "diagram2d": {
    "inputLabel": "Observation history + latent/discrete agent actions",
    "outputLabel": "Predicted future latent states, rollouts, or rewards",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "256x256"
      }
    ],
    "rightCallouts": [
      {
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - VJEPA2Model"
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
            "sublabel": "D=1024",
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
            "sublabel": "D=1024",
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
            "sublabel": "D=1024",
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
    "focusLabel": "Meta V-JEPA 2 Tensor Flow",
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
    "tourTitle": "Meta V-JEPA 2 Live Walkthrough",
    "focusSummary": "Traces Meta V-JEPA 2 across Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2) (24 layers, D=1024).",
    "stageNarrations": {
      "wm_ctx": {
        "headline": "Meta V-JEPA 2: Unmasked Visible Patch Context ViT Encoder (I-JEPA / V-JEPA)",
        "summary": "Encodes ONLY visible context regions cleanly without generating high-frequency stochastic pixel clutter. Configured on Meta V-JEPA 2 (D=1024).",
        "formula": "S_x = ContextViT_theta(VisiblePatches(x)) [No pixel decoder!]",
        "intuition": "Transforms activations along CONTEXT VIT ENC inside Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)."
      },
      "wm_tgt_ema": {
        "headline": "Meta V-JEPA 2: Stop-Gradient Momentum EMA Target Encoder Branch (Zero Collapse)",
        "summary": "Runs an Exponential Moving Average copy of the encoder on the unmasked target patch to provide clean semantic supervision representations. Configured on Meta V-JEPA 2 (D=1024).",
        "formula": "S_y = SG(TargetViT_{theta_EMA}(FullInput))[MaskedTargetIndices]",
        "intuition": "Transforms activations along EMA TARGET ENCODER inside Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)."
      },
      "wm_pred": {
        "headline": "Meta V-JEPA 2: Conditioned Mask-Query Predictor Transformer in Abstract Latent Space",
        "summary": "Predicts target latent patch embeddings at masked spatio-temporal coordinates directly inside representation space. Configured on Meta V-JEPA 2 (D=1024).",
        "formula": "S_hat_y = Predictor_phi(Concat(Proj(S_x), PosMaskTokens_y [+ Action_a_t]))",
        "intuition": "Transforms activations along LATENT PREDICTOR inside Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)."
      },
      "wm_head": {
        "headline": "Meta V-JEPA 2: L1/Smooth-L1 Latent Representation Regression & Rollout Loss Head",
        "summary": "Matches predicted latent vectors directly against EMA target latents-learning intuitive physics & motion without pixel reconstruction waste. Configured on Meta V-JEPA 2 (D=1024).",
        "formula": "L_JEPA = ||S_hat_y - LayerNorm(S_y)||_1 [Predictable semantics only!]",
        "intuition": "Transforms activations along LATENT JEPA MATCH inside Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2)."
      }
    }
  }
})
