import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "Etched/oasis-500m"
    ],
    "displayName": "Decart Oasis 500M",
    "extendsSubFamily": "world_models.video_diffusion_dynamics",
    "curatedSummary": "Decart Oasis 500M (Etched/oasis-500m) implements Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen) via Action-Conditioned Frame (4 architectural stages, multi-stage latent tensor pipeline; 461 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "etched_oasis_500m_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Action-Conditioned Frame",
        "tooltip": "Decart Oasis 500M (Etched/oasis-500m) implements Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen) via Action-Conditioned Frame (4 architectural stages, multi-stage latent tensor pipeline; 461 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Decart Oasis 500M Live Walkthrough",
          "narration": "Traces Decart Oasis 500M across Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "etched_oasis_500m_arch.spotlight",
          "title": "Decart Oasis 500M: History Observation Frames + Control Action / Timestep Pack (DIAMOND)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_in = Concat(ObsBuffer_{t-L:t}, NoisyFrame_k) [Pixel Frame Stack]",
          "narration": "Stacks clean recent video frames channel-wise alongside noisy candidate next frame x_t^{(k)} for razor-sharp game detail preservation. Configured on Decart Oasis 500M (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HISTORY + ACTION inside Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen).",
          "contrastTag": "Decart Oasis 500M",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/ijepa_vith14_1k"
    ],
    "displayName": "I-JEPA",
    "extendsSubFamily": "world_models.joint_embedding_predictive",
    "curatedSummary": "I-JEPA (facebook/ijepa_vith14_1k) implements Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2) via IJepaModel (32 layers, D=1280; 17,905 HF downloads).",
    "verifiedSpecs": {
      "priority": "P3",
      "archKey": "facebook_ijepa_vith14_1k_arch",
      "hidden": 1280,
      "layers": 32,
      "heads": 16,
      "intermediate": 5120,
      "resolution": "224x224"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "32 layers / 16 heads",
        "tooltip": "I-JEPA (facebook/ijepa_vith14_1k) implements Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2) via IJepaModel (32 layers, D=1280; 17,905 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "I-JEPA Live Walkthrough",
          "narration": "Traces I-JEPA across Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2) (32 layers, D=1280)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_ijepa_vith14_1k.spotlight",
          "title": "I-JEPA: Unmasked Visible Patch Context ViT Encoder (I-JEPA / V-JEPA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "S_x = ContextViT_theta(VisiblePatches(x)) [No pixel decoder!]",
          "narration": "Encodes ONLY visible context regions cleanly without generating high-frequency stochastic pixel clutter. Configured on I-JEPA (D=1280).",
          "insightCallout": "Transforms activations along CONTEXT VIT ENC inside Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2).",
          "contrastTag": "I-JEPA",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "facebook/vjepa2-vitl-fpc64-256"
    ],
    "displayName": "Meta V-JEPA 2",
    "extendsSubFamily": "world_models.joint_embedding_predictive",
    "curatedSummary": "Meta V-JEPA 2 (facebook/vjepa2-vitl-fpc64-256) implements Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2) via VJEPA2Model (24 layers, D=1024; 281,592 HF downloads).",
    "verifiedSpecs": {
      "priority": "P2",
      "archKey": "facebook_vjepa2_vitl_fpc64_256_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "resolution": "256x256"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "Meta V-JEPA 2 (facebook/vjepa2-vitl-fpc64-256) implements Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2) via VJEPA2Model (24 layers, D=1024; 281,592 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Meta V-JEPA 2 Live Walkthrough",
          "narration": "Traces Meta V-JEPA 2 across Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "facebook_vjepa2_vitl_fpc.spotlight",
          "title": "Meta V-JEPA 2: Unmasked Visible Patch Context ViT Encoder (I-JEPA / V-JEPA)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "S_x = ContextViT_theta(VisiblePatches(x)) [No pixel decoder!]",
          "narration": "Encodes ONLY visible context regions cleanly without generating high-frequency stochastic pixel clutter. Configured on Meta V-JEPA 2 (D=1024).",
          "insightCallout": "Transforms activations along CONTEXT VIT ENC inside Joint-Embedding Predictive World Model (I-JEPA / V-JEPA / V-JEPA 2).",
          "contrastTag": "Meta V-JEPA 2",
          "importance": 3
        }
      }
    ]
  }
])
