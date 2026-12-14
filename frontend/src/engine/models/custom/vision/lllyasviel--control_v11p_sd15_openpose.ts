import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "lllyasviel/control_v11p_sd15_openpose",
  "archKey": "lllyasviel_control_v11p_sd15_openpose_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_spatial_control_adapters",
  "priority": "P3",
  "displayName": "control_v11p_sd15_openpose",
  "paperOrFamily": "lllyasviel - Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)",
  "summary": "control_v11p_sd15_openpose (lllyasviel/control_v11p_sd15_openpose) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via ControlNetModel (2 layers, D=768; 30,082 HF downloads).",
  "mechanisms": [
    "ControlNetModel backbone (ControlNetModel)",
    "2 layers with D=768",
    "Subfamily family grammar: Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 2
  },
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "ControlNetModel"
      }
    ],
    "rightCallouts": [
      {
        "title": "2 layers",
        "detail": "D=768 - ControlNetModel"
      }
    ],
    "stageOverrides": {
      "ctrl_branch": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Trainable Control Encoder Copy + Zero-Convs",
            "sublabel": "D=768",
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
      },
      "ctrl_inject": {
        "innerBlocks": [
          {
            "idSuffix": "gn",
            "label": "GroupNorm + TimeShift + SiLU",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Locked Base Decoder Skip Injection & VAE Decode",
            "sublabel": "D=768",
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
            "label": "2x Nearest Upsample + Skip",
            "kind": "pool"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "control_v11p_sd15_openpose Tensor Flow",
    "layoutStyle": "hourglass_unet",
    "stages": [
      {
        "stageId": "ctrl_hint",
        "archetype": "vision_vit"
      },
      {
        "stageId": "ctrl_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "ctrl_branch",
        "archetype": "unet_pyramid",
        "skipToStageId": "ctrl_inject",
        "bridgeLabel": "U-Net Skip Residuals"
      },
      {
        "stageId": "ctrl_inject",
        "archetype": "unet_pyramid"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "control_v11p_sd15_openpose Live Walkthrough",
    "focusSummary": "Traces control_v11p_sd15_openpose across Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) (2 layers, D=768).",
    "stageNarrations": {
      "ctrl_hint": {
        "headline": "control_v11p_sd15_openpose: Spatial Hint Conv Embed (Canny / Depth / Pose)",
        "summary": "Downsamples pixel-space control signals (Canny edges, depth maps, OpenPose skeletons) into latent spatial resolution. Configured on control_v11p_sd15_openpose (D=768).",
        "formula": "h_cond = ZeroConv(ConvDown_8x(HintImage))",
        "intuition": "Transforms activations along HINT CONV inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)."
      },
      "ctrl_time": {
        "headline": "control_v11p_sd15_openpose: Diffusion Timestep & Prompt Conditioning",
        "summary": "Conditioning stream synchronized with base diffusion timestep t and prompt embeddings. Configured on control_v11p_sd15_openpose (D=768).",
        "formula": "t_emb = MLP(Sinusoid(t))",
        "intuition": "Transforms activations along TIME + TEXT inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)."
      },
      "ctrl_branch": {
        "headline": "control_v11p_sd15_openpose: Trainable Control Encoder Copy + Zero-Convs",
        "summary": "Clones base encoder weights and passes each resolution output through zero-initialized 1x1 convolutions so structure adds cleanly without noise. Configured on control_v11p_sd15_openpose (D=768).",
        "formula": "r_s = Conv_{1x1, W=0, b=0}(ControlBlock_s(z_t + h_cond, c_txt))",
        "intuition": "Transforms activations along ZERO-CONV COPY inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)."
      },
      "ctrl_inject": {
        "headline": "control_v11p_sd15_openpose: Locked Base Decoder Skip Injection & VAE Decode",
        "summary": "Injects weighted zero-conv control residuals into the frozen base U-Net/DiT decoder across denoising steps. Configured on control_v11p_sd15_openpose (D=768).",
        "formula": "h_dec_s = BaseDec_s(h_up_s + lambda_ctrl * r_s)",
        "intuition": "Transforms activations along BASE INJECT + VAE inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)."
      }
    }
  }
})
