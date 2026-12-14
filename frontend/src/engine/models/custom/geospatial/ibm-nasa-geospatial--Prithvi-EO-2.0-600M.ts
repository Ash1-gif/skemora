import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "ibm-nasa-geospatial/Prithvi-EO-2.0-600M",
  "archKey": "ibm_nasa_geospatial_prithvi_eo_2_0_600m_arch",
  "family": "geospatial",
  "subfamilyId": "geospatial.geospatial_foundation_model",
  "priority": "P4",
  "displayName": "Prithvi EO 2.0 600M",
  "paperOrFamily": "ibm-nasa-geospatial - Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay)",
  "summary": "Prithvi EO 2.0 600M (ibm-nasa-geospatial/Prithvi-EO-2.0-600M) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 7,752 HF downloads).",
  "mechanisms": [
    "Unified Earth Coordinate + backbone (geospatial_foundation_model)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay)"
  ],
  "diagram2d": {
    "inputLabel": "Multi-spectral / SAR tiles + wavelength & geo coords",
    "outputLabel": "Land-cover segmentation, canopy height, or change maps",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Unified Earth Coordinate +"
      }
    ],
    "rightCallouts": [
      {
        "title": "Unified Earth Coordinate +",
        "detail": "Unified Earth Coordinate +"
      }
    ],
    "stageOverrides": {
      "gfm_vit": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Scale-Consistent Earth Observation MAE / JEPA ViT Stack",
            "sublabel": "[B, N_p, D]",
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
      "gfm_dec": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Optional Multi-Resolution Reconstruction / UPerNet Dense Adapter",
            "sublabel": "[B, D, H/4, W/4]",
            "kind": "conv",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "sattn",
            "label": "Spatial Self & Cross-Attn",
            "kind": "attn"
          },
          {
            "idSuffix": "resample",
            "label": "2x Nearest Upsample + Skip",
            "kind": "pool"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "Prithvi EO 2.0 600M Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "gfm_dyn",
        "archetype": "vision_vit"
      },
      {
        "stageId": "gfm_vit",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "gfm_dec",
        "archetype": "unet_pyramid"
      },
      {
        "stageId": "gfm_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Prithvi EO 2.0 600M Live Walkthrough",
    "focusSummary": "Traces Prithvi EO 2.0 600M across Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "gfm_dyn": {
        "headline": "Prithvi EO 2.0 600M: Dynamic-GSD Multi-Sensor Input Stem (Scale-MAE / Clay / DOFA)",
        "summary": "Uses dynamic weight-generating hypernetworks conditioned on band physical wavelengths (nm) and Ground Sample Distance (0.3m..30m) so one model reads ANY satellite sensor. Configured on Prithvi EO 2.0 600M (multi-stage latent tensor pipeline).",
        "formula": "Z_0 = DynamicHyperConv(Img, wavelengths_nm) + GSD_PosEnc(meters_per_px)",
        "intuition": "Transforms activations along DYNAMIC-GSD + WAVE inside Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay)."
      },
      "gfm_vit": {
        "headline": "Prithvi EO 2.0 600M: Scale-Consistent Earth Observation MAE / JEPA ViT Stack",
        "summary": "Attends across spectral, spatial, geographic latitude/longitude, and seasonal axes learned across global petabyte Earth archives. Configured on Prithvi EO 2.0 600M (multi-stage latent tensor pipeline).",
        "formula": "H = Transformer_L(Z_0 + LatLonSphericalPos + TemporalTimeEmb)",
        "intuition": "Transforms activations along EARTH FOUNDATION VIT inside Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay)."
      },
      "gfm_dec": {
        "headline": "Prithvi EO 2.0 600M: Optional Multi-Resolution Reconstruction / UPerNet Dense Adapter",
        "summary": "Adapts frozen or fine-tuned Earth foundation embeddings cleanly to arbitrary segmentation, object detection, or regression tasks. Configured on Prithvi EO 2.0 600M (multi-stage latent tensor pipeline).",
        "formula": "F_task = GeoTaskAdapter(MultiLayerFeatures(H))",
        "intuition": "Transforms activations along GEO TASK ADAPTER inside Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay)."
      },
      "gfm_head": {
        "headline": "Prithvi EO 2.0 600M: Global Vector Embeddings, Segmentation & Earth Analytics Head",
        "summary": "Drives planetary biomass estimation, solar farm mapping, methane plume tracking, and global land-use embeddings. Configured on Prithvi EO 2.0 600M (multi-stage latent tensor pipeline).",
        "formula": "y = EarthTaskHead(F_task)",
        "intuition": "Transforms activations along GLOBAL ANALYTICS OUT inside Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay)."
      }
    }
  }
})
