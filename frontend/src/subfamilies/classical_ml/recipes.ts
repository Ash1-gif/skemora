/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'classical_ml' (8 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/classical_ml.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const CLASSICAL_ML_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "classical_ml.decision_tree",
    "familyId": "classical_ml",
    "displayName": "Recursive Axis-Aligned Split Tree (CART / C4.5 Decision Tree)",
    "tensorMatch": {
      "requiredPatterns": [
        "(?:classical\\.decision_tree|classical\\.estimator|classical\\.tree_ensemble)"
      ],
      "optionalPatterns": [
        "classical\\.feature_importances",
        "feature_importances_",
        "tree_\\.feature",
        "tree_\\.threshold",
        "ccp_alpha",
        "tree_\\.value"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "classical_ml_estimator",
        "ffn": "classical_ml_estimator"
      }
    },
    "tags": [
      "P6",
      "decision_tree",
      "cart_tree",
      "DecisionTreeClassifier",
      "DecisionTreeRegressor"
    ]
  },
  {
    "id": "classical_ml.random_forest_extra_trees",
    "familyId": "classical_ml",
    "displayName": "Bootstrap Aggregated Randomized Tree Forest (RandomForest / ExtraTrees)",
    "tensorMatch": {
      "requiredPatterns": [
        "(?:classical\\.random_forest_extra_trees|classical\\.estimator|classical\\.tree_ensemble)"
      ],
      "optionalPatterns": [
        "classical\\.feature_importances",
        "estimators_",
        "feature_importances_",
        "oob_score_",
        "classes_"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "classical_ml_estimator",
        "ffn": "classical_ml_estimator"
      }
    },
    "tags": [
      "P6",
      "random_forest",
      "extra_trees",
      "RandomForestClassifier",
      "ExtraTreesRegressor"
    ]
  },
  {
    "id": "classical_ml.gradient_boosted_trees",
    "familyId": "classical_ml",
    "displayName": "Gradient Boosted Decision Trees (XGBoost / LightGBM / CatBoost)",
    "tensorMatch": {
      "requiredPatterns": [
        "(?:classical\\.gradient_boosted_trees|classical\\.estimator|classical\\.tree_ensemble)"
      ],
      "optionalPatterns": [
        "classical\\.feature_importances",
        "feature_names",
        "trees",
        "booster",
        "learning_rate",
        "base_score"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "classical_ml_estimator",
        "ffn": "classical_ml_estimator"
      }
    },
    "tags": [
      "P6",
      "xgboost",
      "lightgbm",
      "catboost",
      "XGBClassifier",
      "LGBMClassifier"
    ]
  },
  {
    "id": "classical_ml.kernel_methods",
    "familyId": "classical_ml",
    "displayName": "Maximum-Margin Reproducing Kernel Machine (SVM / SVR / Kernel Ridge)",
    "tensorMatch": {
      "requiredPatterns": [
        "(?:classical\\.kernel_methods|classical\\.estimator|classical\\.tree_ensemble)"
      ],
      "optionalPatterns": [
        "classical\\.feature_importances",
        "scaler",
        "support_vectors_",
        "dual_coef_",
        "kernel",
        "gamma",
        "intercept_"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "classical_ml_estimator",
        "ffn": "classical_ml_estimator"
      }
    },
    "tags": [
      "P6",
      "svm",
      "svr",
      "kernel_ridge",
      "SVC",
      "SVR"
    ]
  },
  {
    "id": "classical_ml.linear_glm",
    "familyId": "classical_ml",
    "displayName": "Regularized Generalized Linear Model (GLM / Logistic / ElasticNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "(?:classical\\.linear_glm|classical\\.estimator|classical\\.tree_ensemble)"
      ],
      "optionalPatterns": [
        "classical\\.feature_importances",
        "scaler",
        "penalty",
        "coef_",
        "intercept_",
        "link_fn"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "classical_ml_estimator",
        "ffn": "classical_ml_estimator"
      }
    },
    "tags": [
      "P6",
      "linear_glm",
      "logistic_regression",
      "glm",
      "LogisticRegression",
      "RidgeClassifier"
    ]
  },
  {
    "id": "classical_ml.nearest_neighbor",
    "familyId": "classical_ml",
    "displayName": "Non-Parametric k-NN / HNSW Vector Lookup Index",
    "tensorMatch": {
      "requiredPatterns": [
        "(?:classical\\.nearest_neighbor|classical\\.estimator|classical\\.tree_ensemble)"
      ],
      "optionalPatterns": [
        "classical\\.feature_importances",
        "scaler",
        "tree_",
        "effective_metric_",
        "n_neighbors",
        "weights"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "classical_ml_estimator",
        "ffn": "classical_ml_estimator"
      }
    },
    "tags": [
      "P6",
      "knn_index",
      "nearest_centroid",
      "KNeighborsClassifier",
      "HNSWIndexModel"
    ]
  },
  {
    "id": "classical_ml.gaussian_process",
    "familyId": "classical_ml",
    "displayName": "Exact / Sparse Variational Gaussian Process Posterior (GP)",
    "tensorMatch": {
      "requiredPatterns": [
        "(?:classical\\.gaussian_process|classical\\.estimator|classical\\.tree_ensemble)"
      ],
      "optionalPatterns": [
        "classical\\.feature_importances",
        "X_train_",
        "kernel_",
        "L_",
        "alpha_",
        "k_star",
        "y_train_mean_"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "classical_ml_estimator",
        "ffn": "classical_ml_estimator"
      }
    },
    "tags": [
      "P6",
      "gaussian_process",
      "gp_regressor",
      "GaussianProcessRegressor",
      "SVGPModel"
    ]
  },
  {
    "id": "classical_ml.probabilistic_graphical",
    "familyId": "classical_ml",
    "displayName": "Exact Factor Graph / HMM / Kalman Filter / CRF Inference",
    "tensorMatch": {
      "requiredPatterns": [
        "(?:classical\\.probabilistic_graphical|classical\\.estimator|classical\\.tree_ensemble)"
      ],
      "optionalPatterns": [
        "classical\\.feature_importances",
        "cpds",
        "potentials",
        "messages",
        "evidence",
        "marginals"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "classical_ml_estimator",
        "ffn": "classical_ml_estimator"
      }
    },
    "tags": [
      "P6",
      "bayesian_net",
      "hmm",
      "kalman_filter",
      "crf_graphical",
      "GaussianHMMModel",
      "KalmanFilterTracker"
    ]
  }
]
