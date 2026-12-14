import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "tungnd/climax",
  "archKey": "tungnd_climax_arch",
  "family": "science_physics",
  "subfamilyId": "science_physics.weather_climate_model",
  "priority": "P5",
  "displayName": "ClimaX",
  "paperOrFamily": "tungnd - Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora)",
  "summary": "ClimaX (tungnd/climax) implements Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora) via Icosahedral Mesh Weather & (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Icosahedral Mesh Weather & backbone (weather_climate_model)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora)"
  ],
  "diagram2d": {
    "inputLabel": "Physical grid/mesh fields & boundary coords (x, t)",
    "outputLabel": "Future physical state fields or PDE residuals",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Icosahedral Mesh Weather &"
      }
    ],
    "rightCallouts": [
      {
        "title": "Icosahedral Mesh Weather &",
        "detail": "Icosahedral Mesh Weather &"
      }
    ],
    "stageOverrides": {
      "sci_dyn": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Spherical Harmonic & Energy-Consistent Time Integration Step",
            "sublabel": "[N_grid, D_var]",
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
      }
    }
  },
  "atlas3d": {
    "focusLabel": "ClimaX Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "sci_grid2mesh",
        "archetype": "vision_vit"
      },
      {
        "stageId": "sci_proc",
        "archetype": "fno_spectral"
      },
      {
        "stageId": "sci_dyn",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "sci_mesh2grid",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "ClimaX Live Walkthrough",
    "focusSummary": "Traces ClimaX across Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "sci_grid2mesh": {
        "headline": "ClimaX: Lat-Lon Pressure-Level Weather Grid -> Icosahedral Mesh Encoder",
        "summary": "Encodes global multi-variable ERA5 weather grids (wind, geopotential, pressure, temp) onto a multi-resolution icosahedral globe mesh. Configured on ClimaX (multi-stage latent tensor pipeline).",
        "formula": "V_mesh = Grid2MeshGNN(WeatherVariables[Lat, Lon, Lev])",
        "intuition": "Transforms activations along GRID -> MESH GNN inside Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora)."
      },
      "sci_proc": {
        "headline": "ClimaX: Multi-Mesh Hierarchical Earth Processor / 3D Earth Swin Stack",
        "summary": "Propagates synoptic storm systems and Rossby waves across nested coarse-to-fine global mesh resolutions simultaneously. Configured on ClimaX (multi-stage latent tensor pipeline).",
        "formula": "V_mesh' = MultiMeshMP_16x(V_mesh) [r=0..6 nested subdivisions]",
        "intuition": "Transforms activations along MULTI-MESH PROC inside Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora)."
      },
      "sci_dyn": {
        "headline": "ClimaX: Spherical Harmonic & Energy-Consistent Time Integration Step",
        "summary": "Stabilizes baroclinic dynamics and atmospheric energy balance prior to mapping back onto target weather grids. Configured on ClimaX (multi-stage latent tensor pipeline).",
        "formula": "Delta_State = EquivOrSphericalProj(V_mesh')",
        "intuition": "Transforms activations along PHYSICS STEP inside Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora)."
      },
      "sci_mesh2grid": {
        "headline": "ClimaX: Mesh-to-Grid Autoregressive State Rollout Head",
        "summary": "Maps updated mesh representations back onto regular lat-lon atmospheric grids to output next-6h forecast trajectories. Configured on ClimaX (multi-stage latent tensor pipeline).",
        "formula": "State_{t+6h} = State_t + Mesh2GridGNN(V_mesh')",
        "intuition": "Transforms activations along 6H FORECAST HEAD inside Icosahedral Mesh Weather & Climate Model (GraphCast / WeatherNext2 / Pangu / Aurora)."
      }
    }
  }
})
