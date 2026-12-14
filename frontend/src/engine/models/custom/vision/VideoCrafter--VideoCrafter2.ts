import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "VideoCrafter/VideoCrafter2",
  "archKey": "videocrafter_videocrafter2_arch",
  "family": "vision",
  "subfamilyId": "vision.optical_flow_tracking",
  "priority": "P5",
  "displayName": "VideoCrafter2",
  "paperOrFamily": "VideoCrafter - 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR)",
  "summary": "VideoCrafter2 (VideoCrafter/VideoCrafter2) implements 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) via 4D All-Pairs Correlation + (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "4D All-Pairs Correlation + backbone (optical_flow_tracking)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "4D All-Pairs Correlation +"
      }
    ],
    "rightCallouts": [
      {
        "title": "4D All-Pairs Correlation +",
        "detail": "4D All-Pairs Correlation +"
      }
    ],
    "stageOverrides": {
      "flw_iter": {
        "innerBlocks": [
          {
            "idSuffix": "norm",
            "label": "Pre-RMSNorm + InProj",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Recurrent ConvGRU Iterative Flow Refiner",
            "sublabel": "[B, 2, H/8, W/8]",
            "kind": "ssm",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "VideoCrafter2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "flw_fnet",
        "archetype": "vision_vit"
      },
      {
        "stageId": "flw_corr",
        "archetype": "vision_vit"
      },
      {
        "stageId": "flw_iter",
        "archetype": "linear_deltanet"
      },
      {
        "stageId": "flw_up",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "VideoCrafter2 Live Walkthrough",
    "focusSummary": "Traces VideoCrafter2 across 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "flw_fnet": {
        "headline": "VideoCrafter2: Shared Siamese Feature Encoder (Frame t & t+1)",
        "summary": "Encodes adjacent video frames into dense 1/8-scale feature maps for dense visual correspondence. Configured on VideoCrafter2 (multi-stage latent tensor pipeline).",
        "formula": "F_1, F_2 = SharedResNet_8x(I_t, I_{t+1})",
        "intuition": "Transforms activations along SIAMESE FNET inside 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR)."
      },
      "flw_corr": {
        "headline": "VideoCrafter2: 4D All-Pairs Multi-Scale Correlation Volume",
        "summary": "Constructs all-pairs spatial dot-product similarity pyramid indexed cleanly by current flow estimate. Configured on VideoCrafter2 (multi-stage latent tensor pipeline).",
        "formula": "C_{ijkl} = F_1[i,j] . F_2[k,l] / sqrt(D); Pool_MultiScale(C)",
        "intuition": "Transforms activations along 4D CORR VOL inside 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR)."
      },
      "flw_iter": {
        "headline": "VideoCrafter2: Recurrent ConvGRU Iterative Flow Refiner",
        "summary": "Iteratively updates dense (dx, dy) displacement field across 12-32 recurrent ConvGRU unrolls. Configured on VideoCrafter2 (multi-stage latent tensor pipeline).",
        "formula": "f_{m+1} = f_m + DeltaConv(ConvGRU(h_m, [Corr(f_m), ctx, f_m]))",
        "intuition": "Transforms activations along CONVGRU REFINE inside 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR)."
      },
      "flw_up": {
        "headline": "VideoCrafter2: Learned Convex 8x Mask Flow Upsampler",
        "summary": "Upsamples 1/8-resolution flow cleanly to full pixel space using learned convex neighborhood masks. Configured on VideoCrafter2 (multi-stage latent tensor pipeline).",
        "formula": "Flow_full = ConvexWeightedSum_{3x3}(f_M)",
        "intuition": "Transforms activations along CONVEX UP 8X inside 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR)."
      }
    }
  }
})
