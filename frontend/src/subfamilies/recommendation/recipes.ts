/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'recommendation' (9 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/recommendation.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const RECOMMENDATION_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "recommendation.two_tower_retrieval",
    "familyId": "recommendation",
    "displayName": "Symmetric Dual-Tower ANN Retrieval (YouTube DNN / Two-Tower)",
    "tensorMatch": {
      "requiredPatterns": [
        "user_tower",
        "item_tower"
      ],
      "optionalPatterns": [
        "user_emb",
        "item_emb",
        "query_model",
        "candidate_model"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "rec_two_tower_cross",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "two_tower_rec",
      "youtube_dnn",
      "TwoTowerRetrievalModel",
      "YouTubeDNNModel"
    ]
  },
  {
    "id": "recommendation.deep_cross_network",
    "familyId": "recommendation",
    "displayName": "Explicit Bounded-Degree Feature Cross Ranker (DCN / DCN-V2)",
    "tensorMatch": {
      "requiredPatterns": [
        "cross_net",
        "cross_layers"
      ],
      "optionalPatterns": [
        "deep_layers",
        "embeddings",
        "deep_net",
        "mlp"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "rec_two_tower_cross",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "dcn",
      "dcn_v2",
      "DCNModel",
      "DCNv2Model"
    ]
  },
  {
    "id": "recommendation.sequential_transformer",
    "familyId": "recommendation",
    "displayName": "Sequential Interaction Transformer (SASRec / BERT4Rec / S3-Rec)",
    "tensorMatch": {
      "requiredPatterns": [
        "item_emb",
        "pos_emb"
      ],
      "optionalPatterns": [
        "attention_layers",
        "blocks",
        "last_layernorm",
        "output_proj"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "rec_two_tower_cross",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "sasrec",
      "bert4rec",
      "s3_rec",
      "SASRecModel",
      "BERT4RecModel"
    ]
  },
  {
    "id": "recommendation.cross_encoder_ranker",
    "familyId": "recommendation",
    "displayName": "Target-Attentive Cross-Encoder Ranker (DIN / DIEN / Fine Ranker)",
    "tensorMatch": {
      "requiredPatterns": [
        "attention_unit",
        "dice"
      ],
      "optionalPatterns": [
        "candidate_attn",
        "history_emb",
        "gru",
        "target_emb"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "rec_two_tower_cross",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "din",
      "dien",
      "cross_encoder_ranker",
      "DINModel",
      "DIENModel"
    ]
  },
  {
    "id": "recommendation.multi_task_ranking",
    "familyId": "recommendation",
    "displayName": "Multi-Gate Mixture-of-Experts Multi-Task Ranker (MMoE / PLE)",
    "tensorMatch": {
      "requiredPatterns": [
        "experts",
        "gates"
      ],
      "optionalPatterns": [
        "towers",
        "cgc",
        "embedding",
        "cgc_layers"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "rec_two_tower_cross",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "mmoe",
      "ple",
      "MMoEModel",
      "PLEModel"
    ]
  },
  {
    "id": "recommendation.neural_interaction",
    "familyId": "recommendation",
    "displayName": "Neural Matrix Factorization & MLP Fusion (NCF / NeuMF)",
    "tensorMatch": {
      "requiredPatterns": [
        "embed_user_mf",
        "embed_user_mlp"
      ],
      "optionalPatterns": [
        "predict_layer",
        "gmf_user_emb",
        "gmf_item_emb",
        "mlp_user_emb"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "rec_two_tower_cross",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "ncf",
      "neumf",
      "NeuMFModel",
      "NCFModel"
    ]
  },
  {
    "id": "recommendation.session_rnn",
    "familyId": "recommendation",
    "displayName": "Session-Based Click Stream GRU Ranker (GRU4Rec)",
    "tensorMatch": {
      "requiredPatterns": [
        "gru",
        "item_embedding"
      ],
      "optionalPatterns": [
        "linear_transform",
        "lookuptable",
        "emb",
        "h2o"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "rec_two_tower_cross",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "gru4rec",
      "GRU4RecModel"
    ]
  },
  {
    "id": "recommendation.graph_recommender",
    "familyId": "recommendation",
    "displayName": "Light Bipartite Collaborative Filtering GNN (LightGCN / PinSage / NGCF)",
    "tensorMatch": {
      "requiredPatterns": [
        "user_embedding",
        "item_embedding"
      ],
      "optionalPatterns": [
        "bipartite_adj",
        "propagation",
        "layer_combination",
        "bpr_head"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "rec_two_tower_cross",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "lightgcn",
      "pinsage",
      "ngcf",
      "LightGCNModel",
      "PinSageModel"
    ]
  },
  {
    "id": "recommendation.generative_recommendation",
    "familyId": "recommendation",
    "displayName": "RQ-VAE Semantic ID + Generative Recommender (TIGER)",
    "tensorMatch": {
      "requiredPatterns": [
        "rqvae",
        "codebook"
      ],
      "optionalPatterns": [
        "semantic_id",
        "quantizer",
        "encoder",
        "decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "rec_two_tower_cross",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "tiger",
      "TIGERModel",
      "TIGERForConditionalGeneration"
    ]
  }
]
