/**
 * Layer 2 Declarative Sub-Family Recipes for domain 'geospatial' (6 recipes).
 * Auto-migrated from src/engine/domains/subfamilies/geospatial.json — ZERO React/JSX/SVG code.
 */
import type { SubFamilyRecipe } from '../../core/ir'

export const GEOSPATIAL_RECIPES: SubFamilyRecipe[] = [
  {
    "id": "geospatial.multispectral_encoder",
    "familyId": "geospatial",
    "displayName": "Multispectral Earth Observation MAE/ViT (SatMAE / Prithvi / Clay)",
    "tensorMatch": {
      "requiredPatterns": [
        "patch_embed",
        "wavelength"
      ],
      "optionalPatterns": [
        "spectral_group",
        "blocks",
        "encoder",
        "neck"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "geospatial_patch_encoder",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "satmae",
      "prithvi",
      "SatMAEForPreTraining",
      "PrithviMAEModel"
    ]
  },
  {
    "id": "geospatial.sar_encoder",
    "familyId": "geospatial",
    "displayName": "Complex-Valued / Despeckling SAR Radar Encoder (SAR Foundation)",
    "tensorMatch": {
      "requiredPatterns": [
        "vv_vh_stem",
        "speckle_filter"
      ],
      "optionalPatterns": [
        "complex_conv",
        "stem",
        "patch_embed",
        "backbone"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "geospatial_patch_encoder",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "sar_foundation",
      "sar_atr",
      "SARFoundationModel",
      "SARDINOEncoder"
    ]
  },
  {
    "id": "geospatial.satellite_temporal_model",
    "familyId": "geospatial",
    "displayName": "Orbital Multi-Date Spatiotemporal Transformer (Earthformer / U-TAE / TSViT)",
    "tensorMatch": {
      "requiredPatterns": [
        "ltae",
        "cuboid_attn"
      ],
      "optionalPatterns": [
        "doy_embed",
        "in_conv",
        "temporal_encoder\\.doy",
        "down_blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "geospatial_patch_encoder",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "earthformer",
      "utae",
      "tsvit_eo",
      "EarthformerModel",
      "UTAEModel"
    ]
  },
  {
    "id": "geospatial.change_detection",
    "familyId": "geospatial",
    "displayName": "Siamese Bi-Temporal Change Transformer (ChangeFormer / BIT)",
    "tensorMatch": {
      "requiredPatterns": [
        "diff_module",
        "backbone_t1"
      ],
      "optionalPatterns": [
        "change_head",
        "backbone",
        "encoder_t1",
        "encoder_t2"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "geospatial_patch_encoder",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "changeformer",
      "bit_cd",
      "ChangeFormerModel",
      "BITChangeDetector"
    ]
  },
  {
    "id": "geospatial.geospatial_foundation_model",
    "familyId": "geospatial",
    "displayName": "Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay)",
    "tensorMatch": {
      "requiredPatterns": [
        "temporal_coords",
        "location_coords"
      ],
      "optionalPatterns": [
        "dynamic_embed",
        "patch_embed",
        "wavelength_enc",
        "blocks"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "geospatial_patch_encoder",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "prithvi_eo",
      "clay_v1_5",
      "geovit+dofa",
      "PrithviEO2Model",
      "ClayMAEModel"
    ]
  },
  {
    "id": "geospatial.spatio_temporal_graph",
    "familyId": "geospatial",
    "displayName": "Geo-Station Network Spatio-Temporal GNN (PM2.5 Air / Weather Stations)",
    "tensorMatch": {
      "requiredPatterns": [
        "geo_edges",
        "wind_advection"
      ],
      "optionalPatterns": [
        "temporal_gru",
        "node_enc",
        "edge_enc",
        "temporal_net"
      ],
      "layerPrefixPatterns": [
        "^(?:layers|blocks|stages|convs|transformer_blocks|model\\.layers)\\.(\\d+)\\."
      ]
    },
    "variantSlots": {
      "main": {
        "stem": "geospatial_patch_encoder",
        "norm": "norm.layernorm",
        "attention": "attn.mha",
        "ffn": "ffn.dense_mlp"
      }
    },
    "tags": [
      "P6",
      "station_gnn",
      "air_quality_gnn",
      "GeoStationGNNModel",
      "AirQualityGraphModel"
    ]
  }
]
