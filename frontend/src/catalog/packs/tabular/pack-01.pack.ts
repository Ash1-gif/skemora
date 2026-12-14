import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "Prior-Labs/TabPFN-v2-clf"
    ],
    "displayName": "TabPFN v2",
    "extendsSubFamily": "tabular.row_column_pfn",
    "curatedSummary": "TabPFN v2 (Prior-Labs/TabPFN-v2-clf) implements In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) via In-Context Prior-Fitted Tabular (4 architectural stages, multi-stage latent tensor pipeline; 34,889 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "prior_labs_tabpfn_v2_clf_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "In-Context Prior-Fitted",
        "tooltip": "TabPFN v2 (Prior-Labs/TabPFN-v2-clf) implements In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) via In-Context Prior-Fitted Tabular (4 architectural stages, multi-stage latent tensor pipeline; 34,889 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "TabPFN v2 Live Walkthrough",
          "narration": "Traces TabPFN v2 across In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "prior_labs_tabpfn_v2_clf.spotlight",
          "title": "TabPFN v2: In-Context Train Support Set (X_tr, y_tr) + Query Table Row Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E = QuantileScale_Normalize([X_train + LabelEmb(y_train) ; X_test])",
          "narration": "Packs entire tabular datasets-both labeled support rows and unlabeled test queries-into a single 2D prompt tensor. Configured on TabPFN v2 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along IN-CONTEXT TABLE inside In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL).",
          "contrastTag": "TabPFN v2",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "Prior-Labs/TabPFN-v2-reg"
    ],
    "displayName": "TabPFN v2 Regressor",
    "extendsSubFamily": "tabular.row_column_pfn",
    "curatedSummary": "TabPFN v2 Regressor (Prior-Labs/TabPFN-v2-reg) implements In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) via In-Context Prior-Fitted Tabular (4 architectural stages, multi-stage latent tensor pipeline; 35,590 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "prior_labs_tabpfn_v2_reg_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "In-Context Prior-Fitted",
        "tooltip": "TabPFN v2 Regressor (Prior-Labs/TabPFN-v2-reg) implements In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) via In-Context Prior-Fitted Tabular (4 architectural stages, multi-stage latent tensor pipeline; 35,590 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "TabPFN v2 Regressor Live Walkthrough",
          "narration": "Traces TabPFN v2 Regressor across In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "prior_labs_tabpfn_v2_reg.spotlight",
          "title": "TabPFN v2 Regressor: In-Context Train Support Set (X_tr, y_tr) + Query Table Row Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E = QuantileScale_Normalize([X_train + LabelEmb(y_train) ; X_test])",
          "narration": "Packs entire tabular datasets-both labeled support rows and unlabeled test queries-into a single 2D prompt tensor. Configured on TabPFN v2 Regressor (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along IN-CONTEXT TABLE inside In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL).",
          "contrastTag": "TabPFN v2 Regressor",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "google/tabfm-1.0.0-pytorch"
    ],
    "displayName": "Google TabFM / AutoGluon Mitra (Tabular)",
    "extendsSubFamily": "tabular.row_column_pfn",
    "curatedSummary": "Google TabFM / AutoGluon Mitra (Tabular) (google/tabfm-1.0.0-pytorch) implements In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) via In-Context Prior-Fitted Tabular (4 architectural stages, multi-stage latent tensor pipeline; 24,435 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "google_tabfm_1_0_0_pytorch_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "In-Context Prior-Fitted",
        "tooltip": "Google TabFM / AutoGluon Mitra (Tabular) (google/tabfm-1.0.0-pytorch) implements In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) via In-Context Prior-Fitted Tabular (4 architectural stages, multi-stage latent tensor pipeline; 24,435 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Google TabFM / AutoGluon Mitra (Tabular) Live Walkthrough",
          "narration": "Traces Google TabFM / AutoGluon Mitra (Tabular) across In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "google_tabfm_1_0_0_pytor.spotlight",
          "title": "Google TabFM / AutoGluon Mitra (Tabular): In-Context Train Support Set (X_tr, y_tr) + Query Table Row Stem",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "E = QuantileScale_Normalize([X_train + LabelEmb(y_train) ; X_test])",
          "narration": "Packs entire tabular datasets-both labeled support rows and unlabeled test queries-into a single 2D prompt tensor. Configured on Google TabFM / AutoGluon Mitra (Tabular) (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along IN-CONTEXT TABLE inside In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL).",
          "contrastTag": "Google TabFM / AutoGluon",
          "importance": 3
        }
      }
    ]
  }
])
