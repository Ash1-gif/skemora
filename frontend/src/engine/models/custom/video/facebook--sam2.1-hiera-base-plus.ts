import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/sam2.1-hiera-base-plus",
  "archKey": "facebook_sam2_1_hiera_base_plus_arch",
  "family": "video",
  "subfamilyId": "video.streaming_memory",
  "priority": "P3",
  "displayName": "SAM 2.1 Hiera Base+",
  "paperOrFamily": "facebook - Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem)",
  "summary": "SAM 2.1 Hiera Base+ (facebook/sam2.1-hiera-base-plus) implements Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) via Sam2VideoModel (4 architectural stages, multi-stage latent tensor pipeline; 43,395 HF downloads).",
  "mechanisms": [
    "Sam2VideoModel backbone (sam2_video)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem)"
  ],
  "defaultDims": {
    "resolution": "1024x1024"
  },
  "diagram2d": {
    "inputLabel": "Video frames [B, C, T, H, W]",
    "outputLabel": "Clip representations, frame tracks, or synthesized video",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "1024x1024"
      }
    ],
    "rightCallouts": [
      {
        "title": "Streaming Video Memory",
        "detail": "Sam2VideoModel"
      }
    ],
    "stageOverrides": {
      "strm_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Streaming Frame Visual Encoder",
            "sublabel": "[B, H_p*W_p, D]",
            "kind": "attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "Feed Forward MLP",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          }
        ]
      },
      "strm_memattn": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Memory Cross-Attention Against Rolling Frame Bank",
            "sublabel": "[B, H_p*W_p, D]",
            "kind": "cross_attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "Feed Forward MLP",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "SAM 2.1 Hiera Base+ Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "strm_enc",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "strm_memattn",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "strm_dec",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "strm_bank",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "SAM 2.1 Hiera Base+ Live Walkthrough",
    "focusSummary": "Traces SAM 2.1 Hiera Base+ across Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "strm_enc": {
        "headline": "SAM 2.1 Hiera Base+: Streaming Frame Visual Encoder",
        "summary": "Encodes live incoming video frame t online without needing future frames. Configured on SAM 2.1 Hiera Base+ (multi-stage latent tensor pipeline).",
        "formula": "F_t = FrameEncoder(I_t)",
        "intuition": "Transforms activations along FRAME ENC inside Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem)."
      },
      "strm_memattn": {
        "headline": "SAM 2.1 Hiera Base+: Memory Cross-Attention Against Rolling Frame Bank",
        "summary": "Retrieves tracked object identities, appearance cues, and occlusion masks from past frames stored in the rolling FIFO ring buffer. Configured on SAM 2.1 Hiera Base+ (multi-stage latent tensor pipeline).",
        "formula": "F_cond = CrossAttn(Q = F_t + Pos, KV = MemoryBank_{t-K..t-1})",
        "intuition": "Transforms activations along MEMORY X-ATTN inside Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem)."
      },
      "strm_dec": {
        "headline": "SAM 2.1 Hiera Base+: Prompted Two-Way Mask Prediction Decoder",
        "summary": "Decodes crisp per-frame segmentation mask and object pointer embedding for frame t. Configured on SAM 2.1 Hiera Base+ (multi-stage latent tensor pipeline).",
        "formula": "Mask_t = MaskDecoder(F_cond, ObjectPointer_t)",
        "intuition": "Transforms activations along MASK DECODER inside Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem)."
      },
      "strm_bank": {
        "headline": "SAM 2.1 Hiera Base+: Memory Encoder & Rolling FIFO Ring Update",
        "summary": "Encodes current mask + appearance into compact memory slot written into ring buffer for frame t+1. Configured on SAM 2.1 Hiera Base+ (multi-stage latent tensor pipeline).",
        "formula": "Mem_new = MemoryEnc(F_t, Mask_t); PushFIFO(Mem_new)",
        "intuition": "Transforms activations along FIFO UPDATE inside Streaming Video Memory Attention (SAM 2 Video / Cutie / XMem)."
      }
    }
  }
})
