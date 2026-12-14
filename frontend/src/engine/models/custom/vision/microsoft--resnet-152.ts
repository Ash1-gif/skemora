import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "microsoft/resnet-152",
  "archKey": "microsoft_resnet_152_arch",
  "family": "vision",
  "subfamilyId": "vision.residual_cnn",
  "priority": "P5",
  "displayName": "ResNet-152",
  "paperOrFamily": "microsoft - Multi-Stage Residual ConvNet (ResNet / RegNet / BiT)",
  "summary": "ResNet-152 (microsoft/resnet-152) implements Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) via ResNetForImageClassification (4 architectural stages, multi-stage latent tensor pipeline; 1,689 HF downloads).",
  "mechanisms": [
    "ResNetForImageClassification backbone (resnet)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Multi-Stage Residual ConvNet (ResNet / RegNet / BiT)"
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
        "detail": "ResNetForImageClassification"
      }
    ],
    "rightCallouts": [
      {
        "title": "Multi-Stage Residual ConvNet",
        "detail": "ResNetForImageClassification"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "ResNet-152 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "rcnn_stem",
        "archetype": "vision_vit"
      },
      {
        "stageId": "rcnn_b1",
        "archetype": "vision_vit"
      },
      {
        "stageId": "rcnn_b2",
        "archetype": "vision_vit"
      },
      {
        "stageId": "rcnn_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "ResNet-152 Live Walkthrough",
    "focusSummary": "Traces ResNet-152 across Multi-Stage Residual ConvNet (ResNet / RegNet / BiT) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "rcnn_stem": {
        "headline": "ResNet-152: 7x7 Strided Conv1 + BatchNorm + MaxPool Stem",
        "summary": "Compresses raw RGB pixels 4x cleanly using initial 7x7 convolution and spatial pooling. Configured on ResNet-152 (multi-stage latent tensor pipeline).",
        "formula": "h_0 = MaxPool_3x3(ReLU(BN(Conv7x7_s2(I))))",
        "intuition": "Transforms activations along CONV1 STEM inside Multi-Stage Residual ConvNet (ResNet / RegNet / BiT)."
      },
      "rcnn_b1": {
        "headline": "ResNet-152: Bottleneck ResNet Stages 1-2 (Fine Spatial)",
        "summary": "Processes high-res edges & textures using 1x1 -> 3x3 -> 1x1 bottleneck blocks with identity skip shortcuts. Configured on ResNet-152 (multi-stage latent tensor pipeline).",
        "formula": "y = ReLU(Conv3(Conv2_3x3(Conv1(x))) + Skip(x))",
        "intuition": "Transforms activations along STAGE 1-2 inside Multi-Stage Residual ConvNet (ResNet / RegNet / BiT)."
      },
      "rcnn_b2": {
        "headline": "ResNet-152: Deep ResNet Stages 3-4 (Semantic Features)",
        "summary": "Expands channels to 1024-2048 while modeling semantic object parts across deeper residual stages. Configured on ResNet-152 (multi-stage latent tensor pipeline).",
        "formula": "y = ReLU(BottleneckConv(h_s) + ProjSkip(h_{s-1}))",
        "intuition": "Transforms activations along STAGE 3-4 inside Multi-Stage Residual ConvNet (ResNet / RegNet / BiT)."
      },
      "rcnn_head": {
        "headline": "ResNet-152: Global AvgPool & Linear Classification Head",
        "summary": "Flattens pooled spatial feature vector into class logits. Configured on ResNet-152 (multi-stage latent tensor pipeline).",
        "formula": "logits = W_fc * Flatten(AvgPool2d(h_4))",
        "intuition": "Transforms activations along AVGPOOL + FC inside Multi-Stage Residual ConvNet (ResNet / RegNet / BiT)."
      }
    }
  }
})
