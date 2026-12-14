/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'science_physics' (10 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/science_physics.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const SCIENCE_PHYSICS_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "science_physics.weather_climate_model",
    "familyId": "science_physics",
    "displayName": "Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora)",
    "tensorMatch": {
      "requiredPatterns": [
        "grid2mesh",
        "mesh_gnn"
      ],
      "optionalPatterns": [
        "mesh2grid",
        "earth_attn",
        "grid2mesh_gnn",
        "processor_gnn"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P5",
      "weathernext2",
      "graphcast",
      "pangu_weather",
      "fourcastnet",
      "WeatherNext2Model",
      "GraphCastModel"
    ]
  },
  {
    "id": "science_physics.fourier_neural_operator",
    "familyId": "science_physics",
    "displayName": "Fourier Neural Operator (FNO / SFNO / Factorized FNO)",
    "tensorMatch": {
      "requiredPatterns": [
        "spectral_conv",
        "rfft"
      ],
      "optionalPatterns": [
        "spconv",
        "mlp_skip",
        "p",
        "lift"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P5",
      "fno",
      "sfno",
      "f_fno",
      "FNOModel",
      "SFNOModel"
    ]
  },
  {
    "id": "science_physics.deep_operator_network",
    "familyId": "science_physics",
    "displayName": "Dual Branch-Trunk Operator Learner (DeepONet / POD-DeepONet)",
    "tensorMatch": {
      "requiredPatterns": [
        "branch_net",
        "trunk_net"
      ],
      "optionalPatterns": [
        "bias_last",
        "branch",
        "trunk",
        "bias"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P5",
      "deeponet",
      "pod_deeponet",
      "DeepONetModel",
      "PODDeepONetModel"
    ]
  },
  {
    "id": "science_physics.graph_neural_operator",
    "familyId": "science_physics",
    "displayName": "Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO)",
    "tensorMatch": {
      "requiredPatterns": [
        "mesh_edges",
        "world_edges"
      ],
      "optionalPatterns": [
        "kernel_mlp",
        "node_processor",
        "node_encoder",
        "edge_encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P5",
      "gno",
      "geo_fno",
      "meshgraphnets",
      "MeshGraphNetsModel",
      "GNOModel"
    ]
  },
  {
    "id": "science_physics.physics_informed_network",
    "familyId": "science_physics",
    "displayName": "Autodiff PDE Residual Coordinate Network (PINN / XPINN / FBPINN)",
    "tensorMatch": {
      "requiredPatterns": [
        "fourier_embed",
        "pde_net"
      ],
      "optionalPatterns": [
        "residual_loss",
        "fourier",
        "input_layer",
        "layers"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P5",
      "pinn",
      "xpinn",
      "fbpinn",
      "PINNModel",
      "FBPINNModel"
    ]
  },
  {
    "id": "science_physics.physics_informed_operator",
    "familyId": "science_physics",
    "displayName": "Hybrid Data + Exact PDE Residual Neural Operator (PINO)",
    "tensorMatch": {
      "requiredPatterns": [
        "fno_blocks",
        "exact_fourier_grad"
      ],
      "optionalPatterns": [
        "fc0",
        "convs",
        "ws",
        "fc1"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P5",
      "pino",
      "PINOModel"
    ]
  },
  {
    "id": "science_physics.neural_differential_equation",
    "familyId": "science_physics",
    "displayName": "Continuous-Time Neural ODE / CDE / SDE Integrator",
    "tensorMatch": {
      "requiredPatterns": [
        "odefunc",
        "vector_field"
      ],
      "optionalPatterns": [
        "diffusion_net",
        "adjoint",
        "encoder",
        "spline"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P5",
      "neural_ode",
      "neural_cde",
      "latent_sde",
      "NeuralODEModel",
      "NeuralCDEModel"
    ]
  },
  {
    "id": "science_physics.learned_dynamics_surrogate",
    "familyId": "science_physics",
    "displayName": "Amortized Autoregressive Physics Rollout Surrogate (UNet / GNN / ViT Surrogate)",
    "tensorMatch": {
      "requiredPatterns": [
        "time_bundle",
        "pushforward"
      ],
      "optionalPatterns": [
        "rollout_net",
        "input_conv",
        "stem",
        "down_blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P5",
      "physics_surrogate",
      "cfd_surrogate",
      "PhysicsSurrogateModel",
      "MPPDESolver"
    ]
  },
  {
    "id": "science_physics.differentiable_simulator",
    "familyId": "science_physics",
    "displayName": "Hybrid Analytic Physics Engine + Neural Corrector (DiffTaichi / Warp / Brax)",
    "tensorMatch": {
      "requiredPatterns": [
        "physics_solver",
        "neural_corrector"
      ],
      "optionalPatterns": [
        "residual_force",
        "state_in",
        "analytic_step",
        "residual_net"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P5",
      "diff_simulator",
      "difftaichi",
      "solver_in_loop",
      "DifferentiablePhysicsModel"
    ]
  },
  {
    "id": "science_physics.quantum_classical_hybrid",
    "familyId": "science_physics",
    "displayName": "Parameterized Variational Quantum Circuit Hybrid (VQC / QNN)",
    "tensorMatch": {
      "requiredPatterns": [
        "theta_ansatz",
        "q_layer"
      ],
      "optionalPatterns": [
        "classical_pre",
        "fc_in",
        "qnode",
        "ansatz"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ffn.geglu"
      }
    },
    "tags": [
      "P6",
      "vqc_quantum",
      "qnn_hybrid",
      "VariationalQuantumClassifier",
      "HybridQNNModel"
    ]
  }
]
