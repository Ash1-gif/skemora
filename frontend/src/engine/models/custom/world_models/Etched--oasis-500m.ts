import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Etched/oasis-500m",
  "archKey": "etched_oasis_500m_arch",
  "family": "world_models",
  "subfamilyId": "world_models.video_diffusion_dynamics",
  "priority": "P5",
  "displayName": "Decart Oasis 500M",
  "paperOrFamily": "Etched - Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen)",
  "summary": "Decart Oasis 500M (Etched/oasis-500m) implements Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen) via Action-Conditioned Frame (4 architectural stages, multi-stage latent tensor pipeline; 461 HF downloads).",
  "mechanisms": [
    "Action-Conditioned Frame backbone (video_diffusion_dynamics)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen)"
  ],
  "diagram2d": {
    "inputLabel": "Observation history + latent/discrete agent actions",
    "outputLabel": "Predicted future latent states, rollouts, or rewards",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Action-Conditioned Frame"
      }
    ],
    "rightCallouts": [
      {
        "title": "Action-Conditioned Frame",
        "detail": "Action-Conditioned Frame"
      }
    ],
    "stageOverrides": {
      "dmnd_unet": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Action-Conditioned Diffusion UNet (Fast 3-Step Sampling World Engine)",
            "sublabel": "[B, C_out, H, W]",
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
            "label": "2x Strided Downsample Conv",
            "kind": "pool"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "Decart Oasis 500M Tensor Flow",
    "layoutStyle": "hourglass_unet",
    "stages": [
      {
        "stageId": "dmnd_in",
        "archetype": "vision_vit"
      },
      {
        "stageId": "dmnd_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "dmnd_unet",
        "archetype": "unet_pyramid"
      },
      {
        "stageId": "dmnd_out",
        "archetype": "vla_action"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Decart Oasis 500M Live Walkthrough",
    "focusSummary": "Traces Decart Oasis 500M across Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "dmnd_in": {
        "headline": "Decart Oasis 500M: History Observation Frames + Control Action / Timestep Pack (DIAMOND)",
        "summary": "Stacks clean recent video frames channel-wise alongside noisy candidate next frame x_t^{(k)} for razor-sharp game detail preservation. Configured on Decart Oasis 500M (multi-stage latent tensor pipeline).",
        "formula": "X_in = Concat(ObsBuffer_{t-L:t}, NoisyFrame_k) [Pixel Frame Stack]",
        "intuition": "Transforms activations along HISTORY + ACTION inside Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen)."
      },
      "dmnd_time": {
        "headline": "Decart Oasis 500M: EDM Preconditioned Diffusion Sigma & Action AdaGN Modulation",
        "summary": "Preconditions noise scaling via EDM (c_skip, c_out, c_in) and injects discrete controller/gamepad action embeddings via AdaGN. Configured on Decart Oasis 500M (multi-stage latent tensor pipeline).",
        "formula": "c_mod = EDM_TimeEmb(sigma) + DiscreteActionEmb(a_t)",
        "intuition": "Transforms activations along EDM + ACTION COND inside Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen)."
      },
      "dmnd_unet": {
        "headline": "Decart Oasis 500M: Action-Conditioned Diffusion UNet (Fast 3-Step Sampling World Engine)",
        "summary": "Operates directly in visual pixel space cleanly preserving tiny bullets, text HUDs, and crisp sprites where VAEs blur out. Configured on Decart Oasis 500M (multi-stage latent tensor pipeline).",
        "formula": "x_hat_0 = EDM_DenoiseUNet(X_in, c_mod) -> 3-Step Sampler [@ 10Hz+]",
        "intuition": "Transforms activations along WORLD DIFFUSION UNET inside Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen)."
      },
      "dmnd_out": {
        "headline": "Decart Oasis 500M: Synthesized Next Interactive Environment Frame & RL Horizon Head",
        "summary": "Generates photorealistic or pixel-faithful interactive CS:GO / Atari environment continuations inside live human or agent loops. Configured on Decart Oasis 500M (multi-stage latent tensor pipeline).",
        "formula": "Obs_{t+1} = c_skip * Noisy + c_out * UNetOut -> Feed Back to History Buffer",
        "intuition": "Transforms activations along NEXT ENV FRAME inside Action-Conditioned Frame Diffusion Simulator (DIAMOND / GameNGen)."
      }
    }
  }
})
