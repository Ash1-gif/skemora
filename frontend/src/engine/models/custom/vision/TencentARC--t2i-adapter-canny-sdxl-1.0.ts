import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "TencentARC/t2i-adapter-canny-sdxl-1.0",
  "archKey": "tencentarc_t2i_adapter_canny_sdxl_1_0_arch",
  "family": "vision",
  "subfamilyId": "vision.diffusion_spatial_control_adapters",
  "priority": "P4",
  "displayName": "T2I-Adapter",
  "paperOrFamily": "TencentARC - Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)",
  "summary": "T2I-Adapter (TencentARC/t2i-adapter-canny-sdxl-1.0) implements Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) via T2IAdapter (4 architectural stages, multi-stage latent tensor pipeline; 2,652 HF downloads).",
  "mechanisms": [
    "T2IAdapter backbone (T2IAdapter)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)"
  ],
  "diagram2d": {
    "inputLabel": "Image tensor [B, C, H, W]",
    "outputLabel": "Image features, detections, masks, or synthesized pixels",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "T2IAdapter"
      }
    ],
    "rightCallouts": [
      {
        "title": "Zero-Conv Spatial Control &",
        "detail": "T2IAdapter"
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
            "sublabel": "List[[B, C_s, H_s, W_s]]",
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
            "sublabel": "[B, C_lat, H_lat, W_lat]",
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
    "focusLabel": "T2I-Adapter Tensor Flow",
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
    "tourTitle": "T2I-Adapter Live Walkthrough",
    "focusSummary": "Traces T2I-Adapter across Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "ctrl_hint": {
        "headline": "T2I-Adapter: Spatial Hint Conv Embed (Canny / Depth / Pose)",
        "summary": "Downsamples pixel-space control signals (Canny edges, depth maps, OpenPose skeletons) into latent spatial resolution. Configured on T2I-Adapter (multi-stage latent tensor pipeline).",
        "formula": "h_cond = ZeroConv(ConvDown_8x(HintImage))",
        "intuition": "Transforms activations along HINT CONV inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)."
      },
      "ctrl_time": {
        "headline": "T2I-Adapter: Diffusion Timestep & Prompt Conditioning",
        "summary": "Conditioning stream synchronized with base diffusion timestep t and prompt embeddings. Configured on T2I-Adapter (multi-stage latent tensor pipeline).",
        "formula": "t_emb = MLP(Sinusoid(t))",
        "intuition": "Transforms activations along TIME + TEXT inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)."
      },
      "ctrl_branch": {
        "headline": "T2I-Adapter: Trainable Control Encoder Copy + Zero-Convs",
        "summary": "Clones base encoder weights and passes each resolution output through zero-initialized 1x1 convolutions so structure adds cleanly without noise. Configured on T2I-Adapter (multi-stage latent tensor pipeline).",
        "formula": "r_s = Conv_{1x1, W=0, b=0}(ControlBlock_s(z_t + h_cond, c_txt))",
        "intuition": "Transforms activations along ZERO-CONV COPY inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)."
      },
      "ctrl_inject": {
        "headline": "T2I-Adapter: Locked Base Decoder Skip Injection & VAE Decode",
        "summary": "Injects weighted zero-conv control residuals into the frozen base U-Net/DiT decoder across denoising steps. Configured on T2I-Adapter (multi-stage latent tensor pipeline).",
        "formula": "h_dec_s = BaseDec_s(h_up_s + lambda_ctrl * r_s)",
        "intuition": "Transforms activations along BASE INJECT + VAE inside Zero-Conv Spatial Control & Adapter Branch (ControlNet / T2I)."
      }
    }
  }
})
