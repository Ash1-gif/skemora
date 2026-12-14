/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'bio_omics' (12 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/bio_omics.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const BIO_OMICS_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "bio_omics.protein_language_model",
    "familyId": "bio_omics",
    "displayName": "Evolutionary Protein Sequence & Multi-Track LM (ESM-2 / ESM-C / ESM3 / ProGen2)",
    "tensorMatch": {
      "requiredPatterns": [
        "esm\\\\\\.embeddings",
        "encoder\\\\\\.layer"
      ],
      "optionalPatterns": [
        "contact_head",
        "esm\\.embeddings",
        "embeddings",
        "esm\\.encoder\\.layer"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "esm",
      "esm2",
      "esmc",
      "esm3",
      "EsmForMaskedLM",
      "EsmModel"
    ]
  },
  {
    "id": "bio_omics.protein_structure_prediction",
    "familyId": "bio_omics",
    "displayName": "Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1)",
    "tensorMatch": {
      "requiredPatterns": [
        "trunk\\\\\\.blocks",
        "pair_to_single"
      ],
      "optionalPatterns": [
        "structure_module",
        "tri_mul",
        "ipa",
        "input_embedder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "esmfold",
      "esmfold2",
      "alphafold2",
      "alphafold3",
      "EsmForProteinFolding",
      "ESMFold2"
    ]
  },
  {
    "id": "bio_omics.protein_diffusion_and_design",
    "familyId": "bio_omics",
    "displayName": "SE(3) Backbone Diffusion & Generative Protein Design (RFdiffusion / Proteina)",
    "tensorMatch": {
      "requiredPatterns": [
        "frame_denoiser",
        "igso3"
      ],
      "optionalPatterns": [
        "motif_embed",
        "preprocess",
        "time_embed",
        "denoiser"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "rfdiffusion",
      "proteina",
      "protein_generator",
      "RFD4ProteinaTransformer",
      "RFD4ProteinaAutoencoder",
      "RFdiffusionModel",
      "RFD4ProteinaModel"
    ]
  },
  {
    "id": "bio_omics.protein_inverse_folding",
    "familyId": "bio_omics",
    "displayName": "Structure-to-Sequence Inverse Folding (ProteinMPNN / ESM-IF)",
    "tensorMatch": {
      "requiredPatterns": [
        "W_e",
        "encoder_layers"
      ],
      "optionalPatterns": [
        "decoder_layers",
        "gvp",
        "features",
        "W_out"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "proteinmpnn",
      "esm_if",
      "ProteinMPNNModel",
      "ESMIFModel"
    ]
  },
  {
    "id": "bio_omics.dna_genomic_language_model",
    "familyId": "bio_omics",
    "displayName": "Long-Context & RC-Equivariant DNA Foundation LM (Evo 2 / HyenaDNA / DNABERT-2 / Caduceus)",
    "tensorMatch": {
      "requiredPatterns": [
        "hyena",
        "rc_equiv"
      ],
      "optionalPatterns": [
        "bi_mamba",
        "striped_hyena",
        "backbone\\.embeddings",
        "word_embeddings"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "dnabert",
      "dnabert2",
      "nucleotide_transformer",
      "hyenadna",
      "Evo2ForCausalLM",
      "HyenaDNAForCausalLM"
    ]
  },
  {
    "id": "bio_omics.single_cell_foundation_model",
    "familyId": "bio_omics",
    "displayName": "Non-Sequential Cellular Gene Expression Transformer (scGPT / Geneformer / scFoundation)",
    "tensorMatch": {
      "requiredPatterns": [
        "gene_encoder",
        "value_encoder"
      ],
      "optionalPatterns": [
        "mvc_decoder",
        "transformer_encoder",
        "cell_emb",
        "cls_decoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "scgpt",
      "geneformer",
      "scfoundation",
      "nicheformer",
      "ScGPTModel",
      "GeneformerForSequenceClassification"
    ]
  },
  {
    "id": "bio_omics.molecular_equivariant_model",
    "familyId": "bio_omics",
    "displayName": "SE(3)-Equivariant Interatomic Potential & Irrep GNN (MACE / EquiformerV2 / NequIP)",
    "tensorMatch": {
      "requiredPatterns": [
        "spherical_harmonics",
        "tensor_product"
      ],
      "optionalPatterns": [
        "bessel",
        "readout",
        "node_embedding",
        "radial_embedding"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "mace",
      "equiformerv2",
      "nequip",
      "allegro",
      "MACEModel",
      "EquiformerV2Model"
    ]
  },
  {
    "id": "bio_omics.molecular_generation",
    "familyId": "bio_omics",
    "displayName": "Valence-Valid 3D/Graph Molecular Generator (EDM / GeoDiff / JT-VAE)",
    "tensorMatch": {
      "requiredPatterns": [
        "egnn",
        "junction_tree"
      ],
      "optionalPatterns": [
        "conformer",
        "bond_pred",
        "embedding",
        "time_embed"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "jt_vae",
      "edm_mol",
      "geodiff",
      "graphaf",
      "EDM3DMoleculeModel",
      "JTVAEModel"
    ]
  },
  {
    "id": "bio_omics.rna_sequence_structure_model",
    "familyId": "bio_omics",
    "displayName": "Secondary Structure & Base-Pair RNA LM (RNA-FM / RNA-BERT)",
    "tensorMatch": {
      "requiredPatterns": [
        "rna_embeddings",
        "secondary_struct"
      ],
      "optionalPatterns": [
        "pairing_head",
        "embeddings",
        "encoder\\.layers",
        "transformer"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "rna_fm",
      "rna_bert",
      "RNAFMModel",
      "RNABertModel"
    ]
  },
  {
    "id": "bio_omics.spatial_omics_model",
    "familyId": "bio_omics",
    "displayName": "Spatial Tissue Transcriptomics GNN-Transformer (STAGATE / CellCharter)",
    "tensorMatch": {
      "requiredPatterns": [
        "spatial_adj",
        "cell_type_adj"
      ],
      "optionalPatterns": [
        "gat_conv",
        "vision_encoder",
        "expr_encoder",
        "gat_layers"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "spatial_omics",
      "stagate",
      "cellcharter",
      "STAGATEModel",
      "SpatialOmicsModel"
    ]
  },
  {
    "id": "bio_omics.multi_omics_fusion",
    "familyId": "bio_omics",
    "displayName": "Paired Assay Cross-Modal Multi-Omics Transformer (MOFA / Multi-Omics)",
    "tensorMatch": {
      "requiredPatterns": [
        "rna_enc",
        "atac_enc"
      ],
      "optionalPatterns": [
        "prot_enc",
        "omics_fusion",
        "rna_encoder",
        "atac_encoder"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "multi_omics_transformer",
      "mofa_net",
      "MultiOmicsTransformerModel",
      "MOFANetModel"
    ]
  },
  {
    "id": "bio_omics.gene_regulatory_graph",
    "familyId": "bio_omics",
    "displayName": "Directed TF-Target Gene Regulatory GNN (GRN-GNN / DeepSEM)",
    "tensorMatch": {
      "requiredPatterns": [
        "adj_A",
        "grn_enc"
      ],
      "optionalPatterns": [
        "grn_dec",
        "gene_embed",
        "prior_graph",
        "gnn_co"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "norm": "norm.layernorm",
        "attention": "evoformer_pair_stack",
        "ffn": "ipa_structure_module"
      }
    },
    "tags": [
      "P5",
      "grn_gnn",
      "deepsem",
      "GRNGNNModel",
      "DeepSEMModel"
    ]
  }
]
