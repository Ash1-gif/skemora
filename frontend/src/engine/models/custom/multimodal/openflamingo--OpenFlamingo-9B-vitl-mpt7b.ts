import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openflamingo/OpenFlamingo-9B-vitl-mpt7b",
  "archKey": "openflamingo_openflamingo_9b_vitl_mpt7b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.perceiver_resampler",
  "priority": "P5",
  "displayName": "OpenFlamingo 9B",
  "paperOrFamily": "openflamingo - Perceiver / Flamingo Latent Resampler VLM",
  "summary": "OpenFlamingo 9B (openflamingo/OpenFlamingo-9B-vitl-mpt7b) implements Perceiver / Flamingo Latent Resampler VLM via Perceiver / Flamingo Latent (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Perceiver / Flamingo Latent backbone (perceiver_resampler)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Perceiver / Flamingo Latent Resampler VLM"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Perceiver / Flamingo Latent"
      }
    ],
    "rightCallouts": [
      {
        "title": "Perceiver / Flamingo Latent",
        "detail": "Perceiver / Flamingo Latent"
      }
    ],
    "stageOverrides": {
      "pr_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Vision Transformer Stack over Arbitrary Frame Counts",
            "sublabel": "[B, T*N_p, D_v]",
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
      "pr_latents": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Perceiver Fixed-Latent Cross-Attention Resampler",
            "sublabel": "[B, N_lat, D_llm]",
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
    "focusLabel": "OpenFlamingo 9B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "pr_enc_stem",
        "archetype": "vision_vit"
      },
      {
        "stageId": "pr_enc",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "pr_latents",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "pr_out",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "OpenFlamingo 9B Live Walkthrough",
    "focusSummary": "Traces OpenFlamingo 9B across Perceiver / Flamingo Latent Resampler VLM (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "pr_enc_stem": {
        "headline": "OpenFlamingo 9B: Variable-Resolution Vision / Video Frame Patch Stem",
        "summary": "Extracts patch grids from arbitrary numbers of multi-image or multi-frame video inputs. Configured on OpenFlamingo 9B (multi-stage latent tensor pipeline).",
        "formula": "V_0 = FramePatches(Images_or_Video)",
        "intuition": "Transforms activations along MULTI-FRAME STEM inside Perceiver / Flamingo Latent Resampler VLM."
      },
      "pr_enc": {
        "headline": "OpenFlamingo 9B: Vision Transformer Stack over Arbitrary Frame Counts",
        "summary": "Produces high-dimensional visual sequences of variable length across multiple images/crops. Configured on OpenFlamingo 9B (multi-stage latent tensor pipeline).",
        "formula": "Z_vis = SigLIP_or_CLIP(V_0)",
        "intuition": "Transforms activations along VISION ENCODER inside Perceiver / Flamingo Latent Resampler VLM."
      },
      "pr_latents": {
        "headline": "OpenFlamingo 9B: Perceiver Fixed-Latent Cross-Attention Resampler",
        "summary": "Compresses thousands of variable-length visual tokens into a fixed M=64..144 latent budget using Perceiver cross-attention. Configured on OpenFlamingo 9B (multi-stage latent tensor pipeline).",
        "formula": "L_out = PerceiverAttn(Q=Latents, K=Concat(Z_vis, Latents))",
        "intuition": "Transforms activations along PERCEIVER RESAMPLE inside Perceiver / Flamingo Latent Resampler VLM."
      },
      "pr_out": {
        "headline": "OpenFlamingo 9B: Downstream Language Backbone & Output Head",
        "summary": "Feeds constant-count resampled visual tokens cleanly into the LLM decoder without overflowing context limits. Configured on OpenFlamingo 9B (multi-stage latent tensor pipeline).",
        "formula": "logits = LLM(Concat(L_out, TextTokens))",
        "intuition": "Transforms activations along RESAMPLED LM inside Perceiver / Flamingo Latent Resampler VLM."
      }
    }
  }
})
