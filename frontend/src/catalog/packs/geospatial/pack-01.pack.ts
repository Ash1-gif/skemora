import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "ibm-esa-geospatial/TerraMind-1.0-base"
    ],
    "displayName": "TerraMind-1.0-base",
    "extendsSubFamily": "geospatial.geospatial_foundation_model",
    "curatedSummary": "TerraMind-1.0-base (ibm-esa-geospatial/TerraMind-1.0-base) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 23,068 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "ibm_esa_geospatial_terramind_1_0_base_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Earth Coordinate +",
        "tooltip": "TerraMind-1.0-base (ibm-esa-geospatial/TerraMind-1.0-base) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 23,068 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "TerraMind-1.0-base Live Walkthrough",
          "narration": "Traces TerraMind-1.0-base across Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_esa_geospatial_terra.spotlight",
          "title": "TerraMind-1.0-base: Dynamic-GSD Multi-Sensor Input Stem (Scale-MAE / Clay / DOFA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = DynamicHyperConv(Img, wavelengths_nm) + GSD_PosEnc(meters_per_px)",
          "narration": "Uses dynamic weight-generating hypernetworks conditioned on band physical wavelengths (nm) and Ground Sample Distance (0.3m..30m) so one model reads ANY satellite sensor. Configured on TerraMind-1.0-base (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DYNAMIC-GSD + WAVE inside Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay).",
          "contrastTag": "TerraMind-1.0-base",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ibm-nasa-geospatial/Prithvi-EO-1.0-100M"
    ],
    "displayName": "Prithvi EO 1.0 100M",
    "extendsSubFamily": "geospatial.geospatial_foundation_model",
    "curatedSummary": "Prithvi EO 1.0 100M (ibm-nasa-geospatial/Prithvi-EO-1.0-100M) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 964 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "ibm_nasa_geospatial_prithvi_eo_1_0_100m_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Earth Coordinate +",
        "tooltip": "Prithvi EO 1.0 100M (ibm-nasa-geospatial/Prithvi-EO-1.0-100M) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 964 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Prithvi EO 1.0 100M Live Walkthrough",
          "narration": "Traces Prithvi EO 1.0 100M across Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_nasa_geospatial_prit.spotlight",
          "title": "Prithvi EO 1.0 100M: Dynamic-GSD Multi-Sensor Input Stem (Scale-MAE / Clay / DOFA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = DynamicHyperConv(Img, wavelengths_nm) + GSD_PosEnc(meters_per_px)",
          "narration": "Uses dynamic weight-generating hypernetworks conditioned on band physical wavelengths (nm) and Ground Sample Distance (0.3m..30m) so one model reads ANY satellite sensor. Configured on Prithvi EO 1.0 100M (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DYNAMIC-GSD + WAVE inside Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay).",
          "contrastTag": "Prithvi EO 1.0 100M",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ibm-nasa-geospatial/Prithvi-EO-2.0-300M"
    ],
    "displayName": "Prithvi-EO-2.0",
    "extendsSubFamily": "geospatial.geospatial_foundation_model",
    "curatedSummary": "Prithvi-EO-2.0 (ibm-nasa-geospatial/Prithvi-EO-2.0-300M) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 14,517 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ibm_nasa_geospatial_prithvi_eo_2_0_300m_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Earth Coordinate +",
        "tooltip": "Prithvi-EO-2.0 (ibm-nasa-geospatial/Prithvi-EO-2.0-300M) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 14,517 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Prithvi-EO-2.0 Live Walkthrough",
          "narration": "Traces Prithvi-EO-2.0 across Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_nasa_geospatial_prit.spotlight",
          "title": "Prithvi-EO-2.0: Dynamic-GSD Multi-Sensor Input Stem (Scale-MAE / Clay / DOFA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = DynamicHyperConv(Img, wavelengths_nm) + GSD_PosEnc(meters_per_px)",
          "narration": "Uses dynamic weight-generating hypernetworks conditioned on band physical wavelengths (nm) and Ground Sample Distance (0.3m..30m) so one model reads ANY satellite sensor. Configured on Prithvi-EO-2.0 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DYNAMIC-GSD + WAVE inside Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay).",
          "contrastTag": "Prithvi-EO-2.0",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "ibm-nasa-geospatial/Prithvi-EO-2.0-600M"
    ],
    "displayName": "Prithvi EO 2.0 600M",
    "extendsSubFamily": "geospatial.geospatial_foundation_model",
    "curatedSummary": "Prithvi EO 2.0 600M (ibm-nasa-geospatial/Prithvi-EO-2.0-600M) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 7,752 HF downloads).",
    "verifiedSpecs": {
      "priority": "P4",
      "archKey": "ibm_nasa_geospatial_prithvi_eo_2_0_600m_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Earth Coordinate +",
        "tooltip": "Prithvi EO 2.0 600M (ibm-nasa-geospatial/Prithvi-EO-2.0-600M) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 7,752 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Prithvi EO 2.0 600M Live Walkthrough",
          "narration": "Traces Prithvi EO 2.0 600M across Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "ibm_nasa_geospatial_prit.spotlight",
          "title": "Prithvi EO 2.0 600M: Dynamic-GSD Multi-Sensor Input Stem (Scale-MAE / Clay / DOFA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = DynamicHyperConv(Img, wavelengths_nm) + GSD_PosEnc(meters_per_px)",
          "narration": "Uses dynamic weight-generating hypernetworks conditioned on band physical wavelengths (nm) and Ground Sample Distance (0.3m..30m) so one model reads ANY satellite sensor. Configured on Prithvi EO 2.0 600M (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DYNAMIC-GSD + WAVE inside Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay).",
          "contrastTag": "Prithvi EO 2.0 600M",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "made-with-clay/Clay"
    ],
    "displayName": "Clay Foundation Model",
    "extendsSubFamily": "geospatial.geospatial_foundation_model",
    "curatedSummary": "Clay Foundation Model (made-with-clay/Clay) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 498 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "made_with_clay_clay_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Unified Earth Coordinate +",
        "tooltip": "Clay Foundation Model (made-with-clay/Clay) implements Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) via Unified Earth Coordinate + (4 architectural stages, multi-stage latent tensor pipeline; 498 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Clay Foundation Model Live Walkthrough",
          "narration": "Traces Clay Foundation Model across Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "made_with_clay_clay_arch.spotlight",
          "title": "Clay Foundation Model: Dynamic-GSD Multi-Sensor Input Stem (Scale-MAE / Clay / DOFA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "Z_0 = DynamicHyperConv(Img, wavelengths_nm) + GSD_PosEnc(meters_per_px)",
          "narration": "Uses dynamic weight-generating hypernetworks conditioned on band physical wavelengths (nm) and Ground Sample Distance (0.3m..30m) so one model reads ANY satellite sensor. Configured on Clay Foundation Model (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along DYNAMIC-GSD + WAVE inside Unified Earth Coordinate + Wavelength + Time Foundation (Prithvi-EO-2 / Clay).",
          "contrastTag": "Clay Foundation Model",
          "importance": 3
        }
      }
    ]
  }
])
