import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/OMol25",
  "archKey": "facebook_omol25_arch",
  "family": "science_physics",
  "subfamilyId": "science_physics.graph_neural_operator",
  "priority": "P5",
  "displayName": "OMol25",
  "paperOrFamily": "facebook - Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO)",
  "summary": "OMol25 (facebook/OMol25) implements Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) via Irregular Mesh Graph Integral (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Irregular Mesh Graph Integral backbone (graph_neural_operator)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Physical grid/mesh fields & boundary coords (x, t)",
    "outputLabel": "Future physical state fields or PDE residuals",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Irregular Mesh Graph Integral"
      }
    ],
    "rightCallouts": [
      {
        "title": "Irregular Mesh Graph",
        "detail": "Irregular Mesh Graph Integral"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "OMol25 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "gno_enc",
        "archetype": "vision_vit"
      },
      {
        "stageId": "gno_proc",
        "archetype": "vision_vit"
      },
      {
        "stageId": "gno_sci",
        "archetype": "fno_spectral"
      },
      {
        "stageId": "gno_dec",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "OMol25 Live Walkthrough",
    "focusSummary": "Traces OMol25 across Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "gno_enc": {
        "headline": "OMol25: Irregular Mesh Graph + World Proximity Edge Builder (MeshGraphNets)",
        "summary": "Constructs dual edge sets: fixed Lagrangian mesh edges (stress/strain) AND dynamic radius-based proximity collision edges. Configured on OMol25 (multi-stage latent tensor pipeline).",
        "formula": "V_0 = NodeMLP(state_t), E_M = EdgeMLP(dx_mesh), E_W = EdgeMLP(dx_world < r)",
        "intuition": "Transforms activations along MESH + PROXIMITY inside Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO)."
      },
      "gno_proc": {
        "headline": "OMol25: K-Step Multi-Edge Integral Kernel Processor (Edge + Node MPNN)",
        "summary": "Iteratively evaluates non-linear kernel integrations across irregular geometries and deforming triangular/tetrahedral meshes. Configured on OMol25 (multi-stage latent tensor pipeline).",
        "formula": "e' = e + MLP(e, h_u, h_v); h_v' = h_v + MLP(h_v, sum_u e')",
        "intuition": "Transforms activations along INTEGRAL MPNN inside Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO)."
      },
      "gno_sci": {
        "headline": "OMol25: Momentum, Boundary & Stress Field Consistency Block",
        "summary": "Enforces rigid boundary nodes, inflow Dirichlet constraints, and physical scale invariance. Configured on OMol25 (multi-stage latent tensor pipeline).",
        "formula": "h_v = BoundaryCond(h_v, node_type=wall_or_inflow)",
        "intuition": "Transforms activations along PHYSICS BOUNDARY inside Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO)."
      },
      "gno_dec": {
        "headline": "OMol25: Next-Step Velocity / Acceleration / Stress Delta Integrator Head",
        "summary": "Predicts second-order accelerations and rolls out realistic cloth, airfoil aerodynamics, or structural solid mechanics. Configured on OMol25 (multi-stage latent tensor pipeline).",
        "formula": "x_{t+1} = x_t + dt * v_t + 0.5*dt^2 * DecoderMLP(h_v^{(K)})",
        "intuition": "Transforms activations along EULER INTEGRATOR inside Irregular Mesh Graph Integral Operator (MeshGraphNets / GNO / Geo-FNO)."
      }
    }
  }
})
