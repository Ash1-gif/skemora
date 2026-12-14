import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "google/tabfm-1.0.0-pytorch",
  "archKey": "google_tabfm_1_0_0_pytorch_arch",
  "family": "tabular",
  "subfamilyId": "tabular.row_column_pfn",
  "priority": "P3",
  "displayName": "Google TabFM / AutoGluon Mitra (Tabular)",
  "paperOrFamily": "google - In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL)",
  "summary": "Google TabFM / AutoGluon Mitra (Tabular) (google/tabfm-1.0.0-pytorch) implements In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) via In-Context Prior-Fitted Tabular (4 architectural stages, multi-stage latent tensor pipeline; 24,435 HF downloads).",
  "mechanisms": [
    "In-Context Prior-Fitted Tabular backbone (tabfm)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL)"
  ],
  "diagram2d": {
    "inputLabel": "Typed numerical + categorical columns [B, F]",
    "outputLabel": "Classification logits, regression targets, or synthetic rows",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "In-Context Prior-Fitted Tabular"
      }
    ],
    "rightCallouts": [
      {
        "title": "In-Context Prior-Fitted",
        "detail": "In-Context Prior-Fitted"
      }
    ],
    "stageOverrides": {
      "tab_col": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Row-Wise Within-Row Feature Attention Layer (Column Mixing)",
            "sublabel": "[B, N_rows, N_cols, D]",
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
      "tab_row": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Asymmetric Support -> Query Cross-Row In-Context Attention (TabPFN)",
            "sublabel": "[B, N_test, D]",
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
    "focusLabel": "Google TabFM / AutoGluon Mitra (Tabular) Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "tab_tok",
        "archetype": "vision_vit"
      },
      {
        "stageId": "tab_col",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "tab_row",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "tab_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Google TabFM / AutoGluon Mitra (Tabular) Live Walkthrough",
    "focusSummary": "Traces Google TabFM / AutoGluon Mitra (Tabular) across In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "tab_tok": {
        "headline": "Google TabFM / AutoGluon Mitra (Tabular): In-Context Train Support Set (X_tr, y_tr) + Query Table Row Stem",
        "summary": "Packs entire tabular datasets-both labeled support rows and unlabeled test queries-into a single 2D prompt tensor. Configured on Google TabFM / AutoGluon Mitra (Tabular) (multi-stage latent tensor pipeline).",
        "formula": "E = QuantileScale_Normalize([X_train + LabelEmb(y_train) ; X_test])",
        "intuition": "Transforms activations along IN-CONTEXT TABLE inside In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL)."
      },
      "tab_col": {
        "headline": "Google TabFM / AutoGluon Mitra (Tabular): Row-Wise Within-Row Feature Attention Layer (Column Mixing)",
        "summary": "Computes cross-feature interactions independently inside each table row so arbitrary column orders stay permutation-invariant. Configured on Google TabFM / AutoGluon Mitra (Tabular) (multi-stage latent tensor pipeline).",
        "formula": "H_c = FeatureAttn(H; axis=columns)",
        "intuition": "Transforms activations along WITHIN-ROW ATTN inside In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL)."
      },
      "tab_row": {
        "headline": "Google TabFM / AutoGluon Mitra (Tabular): Asymmetric Support -> Query Cross-Row In-Context Attention (TabPFN)",
        "summary": "Matches test query rows against support examples via causal support-to-query masks-solving classification/regression in 1 forward pass with ZERO gradient updates. Configured on Google TabFM / AutoGluon Mitra (Tabular) (multi-stage latent tensor pipeline).",
        "formula": "H_r = Attention(Q=QueryRows, K_V=LabeledSupportRows)",
        "intuition": "Transforms activations along SUPPORT -> QUERY ATTN inside In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL)."
      },
      "tab_head": {
        "headline": "Google TabFM / AutoGluon Mitra (Tabular): Zero-Shot Posterior Predictive Distribution (PPD) Classifier Head",
        "summary": "Outputs approximated Bayesian posterior predictive class logits or piecewise-constant BarDistribution densities immediately. Configured on Google TabFM / AutoGluon Mitra (Tabular) (multi-stage latent tensor pipeline).",
        "formula": "P(y_test | x_test, D_train) = Softmax(BarDistribution_or_ClsHead(H_r))",
        "intuition": "Transforms activations along BAYESIAN PPD HEAD inside In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL)."
      }
    }
  }
})
