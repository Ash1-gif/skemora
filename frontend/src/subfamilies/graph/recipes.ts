/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'graph' (14 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/graph.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const GRAPH_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "graph.message_passing_gnn",
    "familyId": "graph",
    "displayName": "Generic Message Passing Neural Network (MPNN)",
    "tensorMatch": {
      "requiredPatterns": [
        "node_encoder",
        "edge_encoder"
      ],
      "optionalPatterns": [
        "conv",
        "gru",
        "nn",
        "norm"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "mpnn",
      "MPNNModel",
      "MPNNForGraphClassification"
    ]
  },
  {
    "id": "graph.graph_convolution",
    "familyId": "graph",
    "displayName": "Spectral & Normalized Graph Convolution (GCN / ChebNet)",
    "tensorMatch": {
      "requiredPatterns": [
        "lin",
        "weight"
      ],
      "optionalPatterns": [
        "convs",
        "gc1",
        "gc2",
        "norms"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "gcn",
      "chebnet",
      "GCNModel",
      "GCNForNodeClassification"
    ]
  },
  {
    "id": "graph.graph_attention",
    "familyId": "graph",
    "displayName": "Edge-Masked Graph Attention Network (GAT / GATv2)",
    "tensorMatch": {
      "requiredPatterns": [
        "lin_src",
        "lin_dst"
      ],
      "optionalPatterns": [
        "lin_edge",
        "att_src",
        "att_dst",
        "att"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "gat",
      "gatv2",
      "GATModel",
      "GATv2Model"
    ]
  },
  {
    "id": "graph.inductive_neighborhood",
    "familyId": "graph",
    "displayName": "Inductive Neighborhood Sampler & Aggregator (GraphSAGE)",
    "tensorMatch": {
      "requiredPatterns": [
        "sample",
        "lin_l"
      ],
      "optionalPatterns": [
        "lin_r",
        "pool",
        "norm",
        "classifier"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "graphsage",
      "GraphSAGEModel",
      "GraphSAGEForNodeClassification"
    ]
  },
  {
    "id": "graph.graph_isomorphism",
    "familyId": "graph",
    "displayName": "WL-Expressive Sum-MLP GNN (GIN / GINE)",
    "tensorMatch": {
      "requiredPatterns": [
        "atom_encoder",
        "bond_encoder"
      ],
      "optionalPatterns": [
        "eps",
        "mlp",
        "virtualnode_encoder",
        "batch_norms"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "gin",
      "gine",
      "GINModel",
      "GINEModel"
    ]
  },
  {
    "id": "graph.graph_transformer",
    "familyId": "graph",
    "displayName": "Structural Graph Transformer (Graphormer / GraphGPS / TokenGT)",
    "tensorMatch": {
      "requiredPatterns": [
        "graph_node_feature",
        "spatial_pos"
      ],
      "optionalPatterns": [
        "edge_encoding",
        "lap_pe",
        "rwse",
        "node_encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "graph_attention",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "graphormer",
      "graphgps",
      "tokengt",
      "GraphormerForGraphClassification",
      "GraphormerModel"
    ]
  },
  {
    "id": "graph.heterogeneous_gnn",
    "familyId": "graph",
    "displayName": "Heterogeneous Meta-Path & Relational GNN (HGT / HAN / R-GCN)",
    "tensorMatch": {
      "requiredPatterns": [
        "k_lin",
        "q_lin"
      ],
      "optionalPatterns": [
        "relation_pri",
        "meta_path",
        "lin_dict",
        "node_lin"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "han",
      "hgt",
      "rgcn",
      "HGTModel",
      "HANModel"
    ]
  },
  {
    "id": "graph.temporal_dynamic_gnn",
    "familyId": "graph",
    "displayName": "Continuous-Time Dynamic Graph Memory (TGN / TGAT / DyRep)",
    "tensorMatch": {
      "requiredPatterns": [
        "memory\\\\\\.memory",
        "time_enc"
      ],
      "optionalPatterns": [
        "msg_s",
        "time_encoder",
        "memory",
        "msg_agg"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "tgn",
      "tgat",
      "dyrep",
      "TGNModel",
      "TGATModel"
    ]
  },
  {
    "id": "graph.geometric_equivariant_gnn",
    "familyId": "graph",
    "displayName": "SE(3)/E(3)-Equivariant Geometric GNN (EGNN / TFN / MACE)",
    "tensorMatch": {
      "requiredPatterns": [
        "coord_mlp",
        "edge_mlp"
      ],
      "optionalPatterns": [
        "spherical_harmonics",
        "embedding",
        "rbf",
        "egcl"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "egnn",
      "se3_transformer",
      "tfn",
      "EGNNModel",
      "SE3TransformerModel"
    ]
  },
  {
    "id": "graph.knowledge_graph_embedding",
    "familyId": "graph",
    "displayName": "Relational Knowledge Graph Scoring (TransE / RotatE / ComplEx)",
    "tensorMatch": {
      "requiredPatterns": [
        "entity_embedding",
        "relation_embedding"
      ],
      "optionalPatterns": [
        "interaction",
        "score"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "transe",
      "rotate",
      "complex",
      "TransEModel",
      "RotatEModel"
    ]
  },
  {
    "id": "graph.graph_autoencoder",
    "familyId": "graph",
    "displayName": "Variational & Link-Reconstruction Graph AE (GAE / VGAE)",
    "tensorMatch": {
      "requiredPatterns": [
        "conv_mu",
        "conv_logstd"
      ],
      "optionalPatterns": [
        "conv1",
        "reparametrize",
        "decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "gae",
      "vgae",
      "GAEModel",
      "VGAEModel"
    ]
  },
  {
    "id": "graph.graph_generation",
    "familyId": "graph",
    "displayName": "Discrete Graph Diffusion & AR Generation (DiGress / GraphRNN)",
    "tensorMatch": {
      "requiredPatterns": [
        "transition_matrix",
        "graph_transformer"
      ],
      "optionalPatterns": [
        "edge_out",
        "mlp_in_X",
        "mlp_in_E",
        "mlp_in_y"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "graphrnn",
      "graphvae",
      "digress",
      "DiGressModel",
      "GraphRNNModel"
    ]
  },
  {
    "id": "graph.hierarchical_graph_pooling",
    "familyId": "graph",
    "displayName": "Differentiable Hierarchical Graph Coarsening (DiffPool / TopKPool)",
    "tensorMatch": {
      "requiredPatterns": [
        "gnn_pool",
        "gnn_embed"
      ],
      "optionalPatterns": [
        "score_layer",
        "gnn_coarse",
        "lin1",
        "lin2"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "diffpool",
      "topkpool",
      "mincutpool",
      "DiffPoolModel",
      "TopKPoolModel"
    ]
  },
  {
    "id": "graph.hypergraph_network",
    "familyId": "graph",
    "displayName": "High-Order Hypergraph Incidence Network (HGNN / HyperGCN)",
    "tensorMatch": {
      "requiredPatterns": [
        "hgc",
        "incidence"
      ],
      "optionalPatterns": [
        "edge_weight",
        "H",
        "W",
        "hgconv1"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "gnn_message_passing",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P4",
      "hypergcn",
      "hgnn",
      "HGNNModel",
      "HyperGCNModel"
    ]
  }
]
