import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "GSAI-ML/LLaDA-8B-Instruct",
  "archKey": "gsai_ml_llada_8b_instruct_arch",
  "family": "text",
  "subfamilyId": "text.discrete_diffusion_lm",
  "priority": "P3",
  "displayName": "LLaDA / Dream 7B (Discrete Diffusion LLM)",
  "paperOrFamily": "GSAI-ML - Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM)",
  "summary": "LLaDA / Dream 7B (Discrete Diffusion LLM) (GSAI-ML/LLaDA-8B-Instruct) implements Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM) via LLaDAModelLM (4 architectural stages, D=4096; 72,938 HF downloads).",
  "mechanisms": [
    "LLaDAModelLM backbone (llada)",
    "4 architectural stages with D=4096",
    "Subfamily family grammar: Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "vocab": 126464
  },
  "diagram2d": {
    "inputLabel": "Tokenized sequence [B, S]",
    "outputLabel": "Token logits / contextual embeddings",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "LLaDAModelLM"
      }
    ],
    "rightCallouts": [
      {
        "title": "Masked Discrete",
        "detail": "D=4096 - LLaDAModelLM"
      }
    ],
    "stageOverrides": {
      "dlm_bidir": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Unmasked Bidirectional Diffusion Transformer",
            "sublabel": "D=4096",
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
      "dlm_unmask": {
        "innerBlocks": [
          {
            "idSuffix": "adaln1",
            "label": "AdaLN-Zero (t + cond)",
            "sublabel": "gamma_1, beta_1, alpha_1",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Confidence-Ranked Iterative Unmasking Schedule",
            "sublabel": "D=4096",
            "kind": "attn",
            "expandable": true
          },
          {
            "idSuffix": "res1",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "xattn",
            "label": "Prompt / Cond Cross-Attn",
            "sublabel": "K, V from conditioner",
            "kind": "cross_attn"
          },
          {
            "idSuffix": "res2",
            "label": "+",
            "kind": "residual"
          },
          {
            "idSuffix": "norm2",
            "label": "AdaLN Pre-FFN Norm",
            "kind": "norm"
          },
          {
            "idSuffix": "ffn",
            "label": "SwiGLU / GeGLU FFN",
            "kind": "ffn",
            "expandable": true
          },
          {
            "idSuffix": "res3",
            "label": "+",
            "kind": "residual"
          }
        ]
      }
    }
  },
  "atlas3d": {
    "focusLabel": "LLaDA / Dream 7B (Discrete Diffusion LLM) Tensor Flow",
    "layoutStyle": "flow_trajectory",
    "stages": [
      {
        "stageId": "dlm_mask",
        "archetype": "vision_vit"
      },
      {
        "stageId": "dlm_time",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "dlm_bidir",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "dlm_unmask",
        "archetype": "dit_adaln"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "LLaDA / Dream 7B (Discrete Diffusion LLM) Live Walkthrough",
    "focusSummary": "Traces LLaDA / Dream 7B (Discrete Diffusion LLM) across Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM) (4 architectural stages, D=4096).",
    "stageNarrations": {
      "dlm_mask": {
        "headline": "LLaDA / Dream 7B (Discrete Diffusion LLM): Noisy [MASK] Token Canvas & Timestep Cond",
        "summary": "Constructs fixed-length token canvas partially corrupted with [MASK] tokens at noise ratio t in [0, 1]. Configured on LLaDA / Dream 7B (Discrete Diffusion LLM) (D=4096).",
        "formula": "x_t ~ MaskSchedule(x_0, p_mask = t), X_0 = E[x_t] + TimeEmbed(t)",
        "intuition": "Transforms activations along MASK CANVAS inside Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM)."
      },
      "dlm_time": {
        "headline": "LLaDA / Dream 7B (Discrete Diffusion LLM): Noise Ratio Schedule t in [0, 1] Conditioning",
        "summary": "Encodes discrete mask-schedule noise level t informing the bidirectional backbone how aggressively to reconstruct missing slots. Configured on LLaDA / Dream 7B (Discrete Diffusion LLM) (D=4096).",
        "formula": "t_emb = MLP(Sinusoid(mask_ratio_t))",
        "intuition": "Transforms activations along NOISE SCHEDULE inside Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM)."
      },
      "dlm_bidir": {
        "headline": "LLaDA / Dream 7B (Discrete Diffusion LLM): Unmasked Bidirectional Diffusion Transformer",
        "summary": "Processes all visible context tokens and [MASK] slots simultaneously using full bidirectional self-attention (no causal mask). Configured on LLaDA / Dream 7B (Discrete Diffusion LLM) (D=4096).",
        "formula": "H_L = BidirTransformer_RoPE(X_t)  (All positions attend symmetrically)",
        "intuition": "Transforms activations along BIDIR TRANSF inside Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM)."
      },
      "dlm_unmask": {
        "headline": "LLaDA / Dream 7B (Discrete Diffusion LLM): Confidence-Ranked Iterative Unmasking Schedule",
        "summary": "Iteratively predicts missing vocabulary tokens in parallel, keeps highest-confidence tokens unmasked, and remasks uncertain slots across T steps. Configured on LLaDA / Dream 7B (Discrete Diffusion LLM) (D=4096).",
        "formula": "Remask_lowest_conf(Sample(Softmax(W_lm * H_L))) for step t = T .. 1",
        "intuition": "Transforms activations along DENOISE UNMASK inside Masked Discrete Diffusion Language Model (Diffusion-Gemma / LLaDA / Dream / MDLM)."
      }
    }
  }
})
