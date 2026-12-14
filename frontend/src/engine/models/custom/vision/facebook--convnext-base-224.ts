import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/convnext-base-224",
  "archKey": "facebook_convnext_base_224_arch",
  "family": "vision",
  "subfamilyId": "vision.modern_cnn",
  "priority": "P4",
  "displayName": "convnext-base-224",
  "paperOrFamily": "facebook - Modern Depthwise ConvNet (ConvNeXt / InternImage)",
  "summary": "convnext-base-224 (facebook/convnext-base-224) implements Modern Depthwise ConvNet (ConvNeXt / InternImage) via ConvNextForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 2,991 HF downloads).",
  "mechanisms": [
    "ConvNextForImageClassification backbone (convnext)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Modern Depthwise ConvNet (ConvNeXt / InternImage)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "defaultDims": {
    "resolution": "224x224"
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "224x224"
      }
    ],
    "rightCallouts": [
      {
        "title": "Modern Depthwise ConvNet",
        "detail": "ConvNextForImageClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "convnext-base-224 Tensor Flow",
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
    "tourTitle": "convnext-base-224 Live Walkthrough",
    "focusSummary": "Traces convnext-base-224 across Modern Depthwise ConvNet (ConvNeXt / InternImage) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "mcnn_stem": {
        "headline": "convnext-base-224: Patchify 4x4 Conv Stem + Channels-First LayerNorm",
        "summary": "Replaces classic 7x7 stems with non-overlapping 4x4 strided convolutions matching ViT patchification. Configured on convnext-base-224 (multi-stage latent tensor pipeline).",
        "formula": "h_0 = LayerNorm(Conv2d_4x4_s4(I))",
        "intuition": "Transforms activations along PATCH STEM inside Modern Depthwise ConvNet (ConvNeXt / InternImage)."
      },
      "mcnn_dw": {
        "headline": "convnext-base-224: 7x7 Depthwise Spatial Conv + Inverted Bottleneck",
        "summary": "Applies large 7x7 depthwise spatial receptive field followed by 4x channel-expansion pointwise bottleneck and LayerScale. Configured on convnext-base-224 (multi-stage latent tensor pipeline).",
        "formula": "y = x + gamma * Linear_pw2(GELU(Linear_pw1(LN(DWConv7x7(x)))))",
        "intuition": "Transforms activations along CONVNEXT BLK inside Modern Depthwise ConvNet (ConvNeXt / InternImage)."
      },
      "mcnn_ds": {
        "headline": "convnext-base-224: Multi-Stage 2x Strided Pyramid Compression",
        "summary": "Separately normalizes and downsamples spatial maps across stages H/4 -> H/8 -> H/16 -> H/32. Configured on convnext-base-224 (multi-stage latent tensor pipeline).",
        "formula": "h_s = Conv2d_2x2_s2(LayerNorm(h_{s-1}))",
        "intuition": "Transforms activations along 4-STAGE PYRAMID inside Modern Depthwise ConvNet (ConvNeXt / InternImage)."
      },
      "mcnn_head": {
        "headline": "convnext-base-224: Global Average Pool & Classification Head",
        "summary": "Averages final 7x7 spatial features and projects to ImageNet/custom class scores. Configured on convnext-base-224 (multi-stage latent tensor pipeline).",
        "formula": "logits = Classifier(LN(Mean_{h,w}(h_4)))",
        "intuition": "Transforms activations along POOL + HEAD inside Modern Depthwise ConvNet (ConvNeXt / InternImage)."
      }
    }
  }
})
