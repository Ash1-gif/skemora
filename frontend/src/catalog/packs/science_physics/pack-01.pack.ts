import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "facebook/OMol25"
    ],
    "displayName": "OMol25",
    "extendsSubFamily": "science_physics.graph_neural_operator",
    "curatedSummary": "OMol25 (facebook/OMol25) implements Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) via Irregular Mesh Graph Integral (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "facebook_omol25_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Irregular Mesh Graph",
        "tooltip": "OMol25 (facebook/OMol25) implements Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) via Irregular Mesh Graph Integral (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "OMol25 Live Walkthrough",
          "narration": "Traces OMol25 across Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_omol25_arch.spotlight",
          "title": "OMol25: Irregular Mesh Graph + World Proximity Edge Builder (MeshGraphNets)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_0 = NodeMLP(state_t), E_M = EdgeMLP(dx_mesh), E_W = EdgeMLP(dx_world < r)",
          "narration": "Constructs dual edge sets: fixed Lagrangian mesh edges (stress/strain) AND dynamic radius-based proximity collision edges. Configured on OMol25 (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MESH + PROXIMITY inside Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO).",
          "contrastTag": "OMol25",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/UMA"
    ],
    "displayName": "UMA",
    "extendsSubFamily": "science_physics.graph_neural_operator",
    "curatedSummary": "UMA (facebook/UMA) implements Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) via Irregular Mesh Graph Integral (4 architectural stages, multi-stage latent tensor pipeline; 235 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "facebook_uma_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Irregular Mesh Graph",
        "tooltip": "UMA (facebook/UMA) implements Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) via Irregular Mesh Graph Integral (4 architectural stages, multi-stage latent tensor pipeline; 235 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "UMA Live Walkthrough",
          "narration": "Traces UMA across Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_uma_arch.spotlight",
          "title": "UMA: Irregular Mesh Graph + World Proximity Edge Builder (MeshGraphNets)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_0 = NodeMLP(state_t), E_M = EdgeMLP(dx_mesh), E_W = EdgeMLP(dx_world < r)",
          "narration": "Constructs dual edge sets: fixed Lagrangian mesh edges (stress/strain) AND dynamic radius-based proximity collision edges. Configured on UMA (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MESH + PROXIMITY inside Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO).",
          "contrastTag": "UMA",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/aurora"
    ],
    "displayName": "Microsoft Aurora",
    "extendsSubFamily": "science_physics.weather_climate_model",
    "curatedSummary": "Microsoft Aurora (microsoft/aurora) implements Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora) via Icosahedral Mesh Weather & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "microsoft_aurora_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Icosahedral Mesh Weather &",
        "tooltip": "Microsoft Aurora (microsoft/aurora) implements Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora) via Icosahedral Mesh Weather & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Microsoft Aurora Live Walkthrough",
          "narration": "Traces Microsoft Aurora across Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_aurora_arch.spotlight",
          "title": "Microsoft Aurora: Lat-Lon Pressure-Level Weather Grid -> Icosahedral Mesh Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_mesh = Grid2MeshGNN(WeatherVariables[Lat, Lon, Lev])",
          "narration": "Encodes global multi-variable ERA5 weather grids (wind, geopotential, pressure, temp) onto a multi-resolution icosahedral globe mesh. Configured on Microsoft Aurora (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along GRID -> MESH GNN inside Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora).",
          "contrastTag": "Microsoft Aurora",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "microsoft/mattergen"
    ],
    "displayName": "MatterGen",
    "extendsSubFamily": "science_physics.graph_neural_operator",
    "curatedSummary": "MatterGen (microsoft/mattergen) implements Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) via Irregular Mesh Graph Integral (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "microsoft_mattergen_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Irregular Mesh Graph",
        "tooltip": "MatterGen (microsoft/mattergen) implements Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) via Irregular Mesh Graph Integral (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "MatterGen Live Walkthrough",
          "narration": "Traces MatterGen across Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "microsoft_mattergen_arch.spotlight",
          "title": "MatterGen: Irregular Mesh Graph + World Proximity Edge Builder (MeshGraphNets)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_0 = NodeMLP(state_t), E_M = EdgeMLP(dx_mesh), E_W = EdgeMLP(dx_world < r)",
          "narration": "Constructs dual edge sets: fixed Lagrangian mesh edges (stress/strain) AND dynamic radius-based proximity collision edges. Configured on MatterGen (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along MESH + PROXIMITY inside Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO).",
          "contrastTag": "MatterGen",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "tungnd/climax"
    ],
    "displayName": "ClimaX",
    "extendsSubFamily": "science_physics.weather_climate_model",
    "curatedSummary": "ClimaX (tungnd/climax) implements Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora) via Icosahedral Mesh Weather & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "tungnd_climax_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Icosahedral Mesh Weather &",
        "tooltip": "ClimaX (tungnd/climax) implements Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora) via Icosahedral Mesh Weather & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "ClimaX Live Walkthrough",
          "narration": "Traces ClimaX across Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "tungnd_climax_arch.spotlight",
          "title": "ClimaX: Lat-Lon Pressure-Level Weather Grid -> Icosahedral Mesh Encoder",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "V_mesh = Grid2MeshGNN(WeatherVariables[Lat, Lon, Lev])",
          "narration": "Encodes global multi-variable ERA5 weather grids (wind, geopotential, pressure, temp) onto a multi-resolution icosahedral globe mesh. Configured on ClimaX (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along GRID -> MESH GNN inside Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora).",
          "contrastTag": "ClimaX",
          "importance": 3
        }
      }
    ]
  }
])
