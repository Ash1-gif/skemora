import { defineModelPack } from '../../types'

export default defineModelPack([
  {
    "repoIds": [
      "warp-ai/wuerstchen"
    ],
    "displayName": "Wuerstchen",
    "extendsSubFamily": "vision.diffusion_prior_cascade_unclip",
    "curatedSummary": "Wuerstchen (warp-ai/wuerstchen) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via WuerstchenDecoderPipeline (24 layers, D=1024; 153 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "warp_ai_wuerstchen_arch",
      "hidden": 1024,
      "layers": 24,
      "heads": 16,
      "intermediate": 4096,
      "vocab": 49408,
      "contextLength": 77
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "24 layers / 16 heads",
        "tooltip": "Wuerstchen (warp-ai/wuerstchen) implements Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) via WuerstchenDecoderPipeline (24 layers, D=1024; 153 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "Wuerstchen Live Walkthrough",
          "narration": "Traces Wuerstchen across Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen) (24 layers, D=1024)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "warp_ai_wuerstchen_arch.spotlight",
          "title": "Wuerstchen: CLIP Text Prompt Encoder & Token Projection",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "c_txt = CLIP_Text(prompt)",
          "narration": "Encodes input text tokens into the shared CLIP text-image latent manifold. Configured on Wuerstchen (D=1024).",
          "insightCallout": "Transforms activations along CLIP TEXT inside Prior Cascade & unCLIP Diffusion (Kandinsky 2/3 / Wuerstchen).",
          "contrastTag": "Wuerstchen",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "wondervictor/YOLO-World"
    ],
    "displayName": "YOLO-World",
    "extendsSubFamily": "vision.object_detection_set",
    "curatedSummary": "YOLO-World (wondervictor/YOLO-World) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 31 HF downloads).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "wondervictor_yolo_world_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Set-Prediction Object",
        "tooltip": "YOLO-World (wondervictor/YOLO-World) implements Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) via Set-Prediction Object Detector (4 architectural stages, multi-stage latent tensor pipeline; 31 HF downloads)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "YOLO-World Live Walkthrough",
          "narration": "Traces YOLO-World across Set-Prediction Object Detector (DETR / RT-DETR / D-FINE) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wondervictor_yolo_world_.spotlight",
          "title": "YOLO-World: Multi-Scale Vision Backbone + FPN Neck",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_ms = FPN(Backbone(I))",
          "narration": "Extracts multi-scale C3/C4/C5 spatial pyramid feature maps projected into shared d_model=256 channels. Configured on YOLO-World (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along BACKBONE FPN inside Set-Prediction Object Detector (DETR / RT-DETR / D-FINE).",
          "contrastTag": "YOLO-World",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "wyysf/CraftsMan"
    ],
    "displayName": "CraftsMan",
    "extendsSubFamily": "vision.optical_flow_tracking",
    "curatedSummary": "CraftsMan (wyysf/CraftsMan) implements 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) via 4D All-Pairs Correlation + (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "wyysf_craftsman_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "4D All-Pairs Correlation +",
        "tooltip": "CraftsMan (wyysf/CraftsMan) implements 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) via 4D All-Pairs Correlation + (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "CraftsMan Live Walkthrough",
          "narration": "Traces CraftsMan across 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "wyysf_craftsman_arch.spotlight",
          "title": "CraftsMan: Shared Siamese Feature Encoder (Frame t & t+1)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1, F_2 = SharedResNet_8x(I_t, I_{t+1})",
          "narration": "Encodes adjacent video frames into dense 1/8-scale feature maps for dense visual correspondence. Configured on CraftsMan (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along SIAMESE FNET inside 4D All-Pairs Correlation + Iterative Tracker (RAFT / CoTracker / TAPIR).",
          "contrastTag": "CraftsMan",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "xdecoder/SEEM"
    ],
    "displayName": "SEEM",
    "extendsSubFamily": "vision.dense_segmentation",
    "curatedSummary": "SEEM (xdecoder/SEEM) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via Universal Pixel-Decoder Masked (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "xdecoder_seem_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Universal Pixel-Decoder",
        "tooltip": "SEEM (xdecoder/SEEM) implements Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) via Universal Pixel-Decoder Masked (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "SEEM Live Walkthrough",
          "narration": "Traces SEEM across Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "xdecoder_seem_arch.spotlight",
          "title": "SEEM: Hierarchical Vision Backbone (Swin / ConvNeXt)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_1..4 = HierarchicalBackbone(I)",
          "narration": "Produces 4-stage multi-scale spatial feature pyramid from fine 1/4 res to semantic 1/32 res. Configured on SEEM (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along HIER BACKBONE inside Universal Pixel-Decoder Masked Attention (Mask2Former / SegFormer).",
          "contrastTag": "SEEM",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "yunyangx/EfficientSAM"
    ],
    "displayName": "EfficientSAM",
    "extendsSubFamily": "vision.promptable_segmentation",
    "curatedSummary": "EfficientSAM (yunyangx/EfficientSAM) implements Promptable Two-Way Mask Transformer (SAM 1-3) via Promptable Two-Way Mask (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "yunyangx_efficientsam_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Promptable Two-Way Mask",
        "tooltip": "EfficientSAM (yunyangx/EfficientSAM) implements Promptable Two-Way Mask Transformer (SAM 1-3) via Promptable Two-Way Mask (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "EfficientSAM Live Walkthrough",
          "narration": "Traces EfficientSAM across Promptable Two-Way Mask Transformer (SAM 1-3) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "yunyangx_efficientsam_ar.spotlight",
          "title": "EfficientSAM: High-Res ViT / Hiera Image Encoder (Window+Global)",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "F_img = NeckConv(WindowGlobalViT(PatchEmbed(I_1024)))",
          "narration": "Encodes high-resolution 1024px frames using windowed local self-attention with periodic global cross-patch blocks into [64, 64] spatial neck embeddings. Configured on EfficientSAM (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along IMAGE ENC inside Promptable Two-Way Mask Transformer (SAM 1-3).",
          "contrastTag": "EfficientSAM",
          "importance": 3
        }
      }
    ]
  },
  {
    "repoIds": [
      "yzd-v/DWPose"
    ],
    "displayName": "DWPose",
    "extendsSubFamily": "vision.pose_keypoint",
    "curatedSummary": "DWPose (yzd-v/DWPose) implements Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet) via Human Pose & Keypoint (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
    "verifiedSpecs": {
      "priority": "P5",
      "archKey": "yzd_v_dwpose_arch"
    },
    "graphPatches": [
      {
        "op": "annotateNode",
        "targetNodeId": "backbone",
        "badge": "Human Pose & Keypoint",
        "tooltip": "DWPose (yzd-v/DWPose) implements Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet) via Human Pose & Keypoint (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint)."
      }
    ],
    "explanationPatches": [
      {
        "op": "replaceBeat",
        "beatId": "macro.intro",
        "patch": {
          "title": "DWPose Live Walkthrough",
          "narration": "Traces DWPose across Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet) (4 architectural stages, multi-stage latent tensor pipeline)."
        }
      },
      {
        "op": "injectBeatBefore",
        "anchorBeatId": "macro.output",
        "beat": {
          "id": "yzd_v_dwpose_arch.spotlight",
          "title": "DWPose: High-Res Human/Body Crop Patchify",
          "preset": 2,
          "focusNodeIds": [
            "backbone"
          ],
          "formulaLatex": "X_0 = PatchEmbed(I_person_crop) + Pos2D",
          "narration": "Embeds detected person bounding crops at fine spatial granularity. Configured on DWPose (multi-stage latent tensor pipeline).",
          "insightCallout": "Transforms activations along CROP EMBED inside Human Pose & Keypoint Transformer (ViTPose / Sapiens2 / HRNet).",
          "contrastTag": "DWPose",
          "importance": 3
        }
      }
    ]
  }
])
