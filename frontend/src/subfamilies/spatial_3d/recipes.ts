/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'spatial_3d' (15 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/spatial_3d.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const SPATIAL_3D_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "spatial_3d.multiview_reconstruction",
    "familyId": "spatial_3d",
    "displayName": "Feed-Forward Multi-View 3D Reconstruction (DUSt3R / MASt3R / VGGT)",
    "tensorMatch": {
      "requiredPatterns": [
        "dec_blocks2",
        "frame_blocks"
      ],
      "optionalPatterns": [
        "global_blocks",
        "point_head",
        "patch_embed",
        "enc_blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "dust3r",
      "mast3r",
      "vggt",
      "vggt_1b",
      "DUSt3RModel",
      "MASt3RModel"
    ]
  },
  {
    "id": "spatial_3d.gaussian_splatting",
    "familyId": "spatial_3d",
    "displayName": "Explicit Anisotropic 3D Gaussian Splatting (3DGS)",
    "tensorMatch": {
      "requiredPatterns": [
        "_xyz",
        "_features_dc"
      ],
      "optionalPatterns": [
        "_features_rest",
        "_scaling",
        "_rotation",
        "_opacity"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "dit_block",
        "head": "gaussian_splat_head"
      }
    },
    "tags": [
      "P5",
      "gaussian_splatting",
      "3dgs",
      "gsplat",
      "GaussianSplattingModel"
    ]
  },
  {
    "id": "spatial_3d.neural_radiance_field",
    "familyId": "spatial_3d",
    "displayName": "Volumetric Ray-Marching NeRF (NeRF / mip-NeRF / Instant-NGP)",
    "tensorMatch": {
      "requiredPatterns": [
        "hash_grid",
        "sigma_net"
      ],
      "optionalPatterns": [
        "color_net",
        "hash_encoding",
        "xyz_encoder",
        "proposal_networks"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "nerf_mlp_field",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P5",
      "nerf",
      "mip_nerf",
      "instant_ngp",
      "nerfacto",
      "InstantNGPModel",
      "NeRFModel"
    ]
  },
  {
    "id": "spatial_3d.3d_shape_generation",
    "familyId": "spatial_3d",
    "displayName": "Structured 3D Asset Diffusion & Reconstruction (TRELLIS / TripoSR / Shap-E)",
    "tensorMatch": {
      "requiredPatterns": [
        "slat",
        "sparse_structure"
      ],
      "optionalPatterns": [
        "gaussian_decoder",
        "mesh_decoder",
        "image_cond_model",
        "cond_encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "trellis",
      "triposr",
      "instantmesh",
      "lgm",
      "ShapEPipeline",
      "ShapEImg2ImgPipeline",
      "TRELLISModel",
      "TripoSRModel"
    ]
  },
  {
    "id": "spatial_3d.point_transformer",
    "familyId": "spatial_3d",
    "displayName": "Serialized Point Cloud Attention (Point Transformer V1–V3 / Point-BERT)",
    "tensorMatch": {
      "requiredPatterns": [
        "point_encoder",
        "serialized_attn"
      ],
      "optionalPatterns": [
        "xCPE",
        "embedding",
        "serialization",
        "enc"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "point_transformer",
      "point_transformer_v2",
      "point_transformer_v3",
      "point_bert",
      "PointTransformerV3Model",
      "PointBERTModel"
    ]
  },
  {
    "id": "spatial_3d.point_mlp",
    "familyId": "spatial_3d",
    "displayName": "Permutation-Invariant Point Set MLP (PointNet / PointNet++)",
    "tensorMatch": {
      "requiredPatterns": [
        "t_net",
        "set_abstraction"
      ],
      "optionalPatterns": [
        "feature_propagation",
        "stn",
        "sa1",
        "sa2"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "pointnet",
      "pointnet2",
      "PointNetModel",
      "PointNet2Model"
    ]
  },
  {
    "id": "spatial_3d.sparse_voxel_cnn",
    "familyId": "spatial_3d",
    "displayName": "Submanifold Sparse 3D Hash ConvNet (MinkowskiNet / SECOND)",
    "tensorMatch": {
      "requiredPatterns": [
        "spconv",
        "minkowski"
      ],
      "optionalPatterns": [
        "subm",
        "vfe",
        "voxel_layer",
        "conv_input"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "minkowski",
      "sparse_convnet",
      "second_3d",
      "MinkowskiNetModel",
      "SECOND3DDetector"
    ]
  },
  {
    "id": "spatial_3d.voxel_transformer",
    "familyId": "spatial_3d",
    "displayName": "Sparse Voxel Window & Pillar Transformer (VoxelNeXt / VoxFormer / DSVT)",
    "tensorMatch": {
      "requiredPatterns": [
        "voxel_attn",
        "pillar"
      ],
      "optionalPatterns": [
        "cross_attn_3d",
        "vfe",
        "voxel_embed",
        "dsvt_blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "voxformer",
      "voxelnext",
      "dsvt",
      "VoxFormerModel",
      "VoxelNeXtDetector"
    ]
  },
  {
    "id": "spatial_3d.mesh_graph_network",
    "familyId": "spatial_3d",
    "displayName": "Edge-Convolution Surface Mesh Network (MeshCNN / MeshGraphNets)",
    "tensorMatch": {
      "requiredPatterns": [
        "mesh_conv",
        "edge_collapse"
      ],
      "optionalPatterns": [
        "processor",
        "edge_encoder",
        "node_encoder",
        "convs"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "meshcnn",
      "meshgraphnet_3d",
      "MeshCNNModel",
      "MeshGraphNetModel"
    ]
  },
  {
    "id": "spatial_3d.point_voxel_hybrid",
    "familyId": "spatial_3d",
    "displayName": "Dual Point-MLP + Coarse Sparse Voxel Branch (PVCNN / SPVCNN)",
    "tensorMatch": {
      "requiredPatterns": [
        "point_transforms",
        "voxel_layers"
      ],
      "optionalPatterns": [
        "devoxelize",
        "stem",
        "voxel_blocks",
        "classifier"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "pvcnn",
      "spvcnn",
      "PVCNNModel",
      "SPVCNNModel"
    ]
  },
  {
    "id": "spatial_3d.implicit_neural_field",
    "familyId": "spatial_3d",
    "displayName": "Implicit Coordinate Occupancy / SIREN Field (ONet / SIREN)",
    "tensorMatch": {
      "requiredPatterns": [
        "siren",
        "cbn"
      ],
      "optionalPatterns": [
        "sine_layer",
        "occ_head",
        "net\\.0",
        "fourier"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "nerf_mlp_field",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P5",
      "occupancy_net",
      "siren",
      "OccupancyNetworkModel",
      "SIRENModel"
    ]
  },
  {
    "id": "spatial_3d.signed_distance_field",
    "familyId": "spatial_3d",
    "displayName": "Continuous Neural Signed Distance Field (DeepSDF / NeuS)",
    "tensorMatch": {
      "requiredPatterns": [
        "sdf_network",
        "deviation_network"
      ],
      "optionalPatterns": [
        "latent_codes",
        "embedder",
        "lin",
        "color_network"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "nerf_mlp_field",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P5",
      "deepsdf",
      "neus",
      "DeepSDFModel",
      "NeuSModel"
    ]
  },
  {
    "id": "spatial_3d.triplane_hybrid_field",
    "familyId": "spatial_3d",
    "displayName": "Orthogonal Triplane 3D Representation (EG3D / TripoSR-Triplane)",
    "tensorMatch": {
      "requiredPatterns": [
        "triplane",
        "synthesis"
      ],
      "optionalPatterns": [
        "decoder",
        "image_tokenizer",
        "backbone",
        "tokenizer"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "nerf_mlp_field",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P5",
      "eg3d",
      "triplane_3d",
      "EG3DGeneratorModel",
      "TriplaneModel"
    ]
  },
  {
    "id": "spatial_3d.dynamic_4d_scene",
    "familyId": "spatial_3d",
    "displayName": "4D Dynamic Scene HexPlane & Deformed Gaussians (D-NeRF / 4D-GS)",
    "tensorMatch": {
      "requiredPatterns": [
        "deformation_net",
        "hexplane"
      ],
      "optionalPatterns": [
        "grids",
        "canonical",
        "xyz",
        "features"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "dnerf",
      "4d_gs",
      "hexplane",
      "Dynamic4DGSModel",
      "DNeRFModel"
    ]
  },
  {
    "id": "spatial_3d.neural_rendering",
    "familyId": "spatial_3d",
    "displayName": "Differentiable Inverse & Neural Shader Pipeline (Nvdiffrast / Neural Shading)",
    "tensorMatch": {
      "requiredPatterns": [
        "albedo",
        "roughness"
      ],
      "optionalPatterns": [
        "env_light",
        "brdf",
        "rast",
        "gbuffer"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "pointnet_set_abstraction",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.swiglu"
      }
    },
    "tags": [
      "P5",
      "diff_renderer",
      "nvdiffrast",
      "DifferentiableRendererModel",
      "NeuralShaderModel"
    ]
  }
]
