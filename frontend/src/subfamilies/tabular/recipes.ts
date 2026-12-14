/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'tabular' (8 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/tabular.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const TABULAR_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "tabular.feature_token_transformer",
    "familyId": "tabular",
    "displayName": "Feature-Token Column Transformer (FT-Transformer / TabTransformer / SAINT)",
    "tensorMatch": {
      "requiredPatterns": [
        "feature_tokenizer",
        "num_tokenizer"
      ],
      "optionalPatterns": [
        "cat_tokenizer",
        "cls_token",
        "transformer\\.blocks",
        "head"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "tabular_ft_tokenizer",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P4",
      "ft_transformer",
      "tabtransformer",
      "saint",
      "FTTransformerModel",
      "TabTransformerModel"
    ]
  },
  {
    "id": "tabular.row_column_pfn",
    "familyId": "tabular",
    "displayName": "In-Context Prior-Fitted Tabular Network (TabPFN / TabPFN-v2 / TabICL)",
    "tensorMatch": {
      "requiredPatterns": [
        "y_encoder",
        "transformer_encoder"
      ],
      "optionalPatterns": [
        "decoder_dict",
        "encoder",
        "col_attn",
        "row_attn"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "tabular_ft_tokenizer",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P4",
      "tabpfn",
      "tabpfn_v2",
      "tabicl",
      "tabfm",
      "TabPFNModel",
      "TabICLModel"
    ]
  },
  {
    "id": "tabular.residual_mlp",
    "familyId": "tabular",
    "displayName": "Periodic-Embedding Tabular ResNet (TabResNet / MLP-PLR)",
    "tensorMatch": {
      "requiredPatterns": [
        "periodic_embeddings",
        "plr"
      ],
      "optionalPatterns": [
        "blocks\\\\\\.0\\\\\\.linear",
        "num_embeddings",
        "input_layer",
        "blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "tabular_ft_tokenizer",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P4",
      "tabular_resnet",
      "mlp_plr",
      "TabularResNetModel",
      "MLPPLRModel"
    ]
  },
  {
    "id": "tabular.sparse_attentive_decision",
    "familyId": "tabular",
    "displayName": "Sequential Sparsemax Feature Selector (TabNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "attentive_transformer",
        "feature_transformer"
      ],
      "optionalPatterns": [
        "sparsemax",
        "initial_splitter",
        "feat_transformers",
        "att_transformers"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "tabular_ft_tokenizer",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P4",
      "tabnet",
      "TabNetModel",
      "TabNetForClassifier"
    ]
  },
  {
    "id": "tabular.deep_factorization",
    "familyId": "tabular",
    "displayName": "Higher-Order Factorization Machine + Deep MLP (DeepFM / xDeepFM / AutoInt)",
    "tensorMatch": {
      "requiredPatterns": [
        "fm_1st",
        "cin_layer"
      ],
      "optionalPatterns": [
        "dnn",
        "embedding",
        "first_order",
        "fm"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "tabular_ft_tokenizer",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P4",
      "deepfm",
      "xdeepfm",
      "autoint",
      "DeepFMModel",
      "XDeepFMModel"
    ]
  },
  {
    "id": "tabular.differentiable_tree",
    "familyId": "tabular",
    "displayName": "Neural Oblivious Decision Ensembles (NODE)",
    "tensorMatch": {
      "requiredPatterns": [
        "feature_selection_logits",
        "entmax"
      ],
      "optionalPatterns": [
        "response",
        "input_norm",
        "layer",
        "feature_thresholds"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "tabular_ft_tokenizer",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P4",
      "node_tabular",
      "NODEModel"
    ]
  },
  {
    "id": "tabular.self_supervised_pretraining",
    "familyId": "tabular",
    "displayName": "Self-Supervised Masked / Contrastive Tabular Pretrainer (VIME / SCARF)",
    "tensorMatch": {
      "requiredPatterns": [
        "mask_estimator",
        "feature_estimator"
      ],
      "optionalPatterns": [
        "corruptor",
        "mask_gen",
        "encoder",
        "pretraining_head"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "tabular_ft_tokenizer",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P4",
      "vime",
      "scarf",
      "VIMEModel",
      "SCARFModel"
    ]
  },
  {
    "id": "tabular.generative_synthesis",
    "familyId": "tabular",
    "displayName": "Mixed-Type Tabular Data Generator (CTGAN / TVAE / TabDDPM)",
    "tensorMatch": {
      "requiredPatterns": [
        "vgm_transform",
        "generator"
      ],
      "optionalPatterns": [
        "discriminator",
        "cat_diffusion",
        "transformer",
        "cond_generator"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "tabular_ft_tokenizer",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P4",
      "ctgan",
      "tvae",
      "tabddpm",
      "CTGANModel",
      "TVAEModel"
    ]
  }
]
