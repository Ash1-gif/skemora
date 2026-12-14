import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "OpenGVLab/internimage_xl_22kto1k_384",
  "archKey": "opengvlab_internimage_xl_22kto1k_384_arch",
  "family": "vision",
  "subfamilyId": "vision.modern_cnn",
  "priority": "P5",
  "displayName": "InternImage",
  "paperOrFamily": "OpenGVLab - Modern Depthwise ConvNet (ConvNeXt / InternImage)",
  "summary": "InternImage (OpenGVLab/internimage_xl_22kto1k_384) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via InternImageModel (4 architectural stages, multi-stage latent tensor pipeline; 28 HF downloads).",
  "mechanisms": [
    "InternImageModel backbone (internimage)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Modern Depthwise ConvNet (ConvNeXt / InternImage)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "InternImageModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "Modern Depthwise ConvNet",
        "detail": "InternImageModel"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "InternImage Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "mcnn_stem",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mcnn_dw",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mcnn_ds",
        "archetype": "vision_vit"
      },
      {
        "stageId": "mcnn_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "InternImage Live Walkthrough",
    "focusSummary": "Traces InternImage across Modern Depthwise ConvNet (ConvNeXt / InternImage) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "mcnn_stem": {
        "headline": "InternImage: Patchify 4x4 Conv Stem + Channels-First LayerNorm",
        "summary": "Replaces classic 7x7 stems with non-overlapping 4x4 strided convolutions matching ViT patchification. Configured on InternImage (multi-stage latent tensor pipeline).",
        "formula": "h_0 = LayerNorm(Conv2d_4x4_s4(I))",
        "intuition": "Transforms activations along PATCH STEM inside Modern Depthwise ConvNet (ConvNeXt / InternImage)."
      },
      "mcnn_dw": {
        "headline": "InternImage: 7x7 Depthwise Spatial Conv + Inverted Bottleneck",
        "summary": "Applies large 7x7 depthwise spatial receptive field followed by 4x channel-expansion pointwise bottleneck and LayerScale. Configured on InternImage (multi-stage latent tensor pipeline).",
        "formula": "y = x + gamma * Linear_pw2(GELU(Linear_pw1(LN(DWConv7x7(x)))))",
        "intuition": "Transforms activations along CONVNEXT BLK inside Modern Depthwise ConvNet (ConvNeXt / InternImage)."
      },
      "mcnn_ds": {
        "headline": "InternImage: Multi-Stage 2x Strided Pyramid Compression",
        "summary": "Separately normalizes and downsamples spatial maps across stages H/4 -> H/8 -> H/16 -> H/32. Configured on InternImage (multi-stage latent tensor pipeline).",
        "formula": "h_s = Conv2d_2x2_s2(LayerNorm(h_{s-1}))",
        "intuition": "Transforms activations along 4-STAGE PYRAMID inside Modern Depthwise ConvNet (ConvNeXt / InternImage)."
      },
      "mcnn_head": {
        "headline": "InternImage: Global Average Pool & Classification Head",
        "summary": "Averages final 7x7 spatial features and projects to ImageNet/custom class scores. Configured on InternImage (multi-stage latent tensor pipeline).",
        "formula": "logits = Classifier(LN(Mean_{h,w}(h_4)))",
        "intuition": "Transforms activations along POOL + HEAD inside Modern Depthwise ConvNet (ConvNeXt / InternImage)."
      }
    }
  }
})
