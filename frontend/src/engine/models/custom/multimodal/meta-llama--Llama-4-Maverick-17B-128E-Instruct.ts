import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "meta-llama/Llama-4-Maverick-17B-128E-Instruct",
  "archKey": "meta_llama_llama_4_maverick_17b_128e_instruct_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.early_fusion_moe_vlm",
  "priority": "P3",
  "displayName": "Llama 4 Maverick (17B-128E)",
  "paperOrFamily": "meta-llama - Early-Fusion Chunked-Attention MoE VLM (Llama 4)",
  "summary": "Llama 4 Maverick (17B-128E) (meta-llama/Llama-4-Maverick-17B-128E-Instruct) implements Early-Fusion Chunked-Attention MoE VLM (Llama 4) via Llama4ForConditionalGeneration (5 architectural stages, multi-stage latent tensor pipeline; 21,836 HF downloads).",
  "mechanisms": [
    "Llama4ForConditionalGeneration backbone (llama4)",
    "5 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Early-Fusion Chunked-Attention MoE VLM (Llama 4)"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Llama4ForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "Early-Fusion",
        "detail": "Llama4ForConditionalGeneration"
      }
    ],
    "stageOverrides": {
      "l4_attn": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Chunked Local + NoPE Global Attention Blocks (iRoPE)",
            "sublabel": "[B, S, D]",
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
      "l4_moe": {
        "innerBlocks": [
          {
            "idSuffix": "norm",
            "label": "RMSNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Sparse Routed + Always-On Shared Expert MoE FFN",
            "sublabel": "[B, S, D]",
            "kind": "moe",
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
    "focusLabel": "Llama 4 Maverick (17B-128E) Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "l4_vis_stem",
        "archetype": "vision_vit"
      },
      {
        "stageId": "l4_tok_embed",
        "archetype": "vision_vit"
      },
      {
        "stageId": "l4_attn",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "l4_moe",
        "archetype": "moe_router"
      },
      {
        "stageId": "l4_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Llama 4 Maverick (17B-128E) Live Walkthrough",
    "focusSummary": "Traces Llama 4 Maverick (17B-128E) across Early-Fusion Chunked-Attention MoE VLM (Llama 4) (5 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "l4_vis_stem": {
        "headline": "Llama 4 Maverick (17B-128E): MetaCLIP Native ViT & Pixel-Shuffle Vision Projector",
        "summary": "Encodes image tiles with MetaCLIP ViT and compresses 2x2 patch neighborhoods into unified model dimension D. Configured on Llama 4 Maverick (17B-128E) (multi-stage latent tensor pipeline).",
        "formula": "V_tok = MLP(PixelShuffle_2x2(MetaCLIP(Image)))",
        "intuition": "Transforms activations along VISION + SHUFFLE inside Early-Fusion Chunked-Attention MoE VLM (Llama 4)."
      },
      "l4_tok_embed": {
        "headline": "Llama 4 Maverick (17B-128E): Unified Text + Early-Fusion Image Token Stream",
        "summary": "Interleaves compressed visual tokens alongside text BPE tokens prior to layer-0 decoder entry. Configured on Llama 4 Maverick (17B-128E) (multi-stage latent tensor pipeline).",
        "formula": "H_0 = Interleave([TextTok, V_tok])",
        "intuition": "Transforms activations along EARLY FUSION inside Early-Fusion Chunked-Attention MoE VLM (Llama 4)."
      },
      "l4_attn": {
        "headline": "Llama 4 Maverick (17B-128E): Chunked Local + NoPE Global Attention Blocks (iRoPE)",
        "summary": "Alternates 8K-chunked RoPE local attention layers with un-rotated NoPE global layers for extreme multi-million context. Configured on Llama 4 Maverick (17B-128E) (multi-stage latent tensor pipeline).",
        "formula": "H_attn = iRoPE_ChunkedGQA(QKNorm(H))",
        "intuition": "Transforms activations along IROPE ATTN inside Early-Fusion Chunked-Attention MoE VLM (Llama 4)."
      },
      "l4_moe": {
        "headline": "Llama 4 Maverick (17B-128E): Sparse Routed + Always-On Shared Expert MoE FFN",
        "summary": "Routes each visual and text token dynamically across sparse SwiGLU experts plus a dedicated always-active shared expert. Configured on Llama 4 Maverick (17B-128E) (multi-stage latent tensor pipeline).",
        "formula": "y = x + SharedExpert(x) + TopK(Router(x)) * Experts(x)",
        "intuition": "Transforms activations along SPARSE + SHARED MOE inside Early-Fusion Chunked-Attention MoE VLM (Llama 4)."
      },
      "l4_head": {
        "headline": "Llama 4 Maverick (17B-128E): Causal Multimodal LM Output Head",
        "summary": "Predicts next multimodal text tokens conditioned natively on fused image and text representations. Configured on Llama 4 Maverick (17B-128E) (multi-stage latent tensor pipeline).",
        "formula": "logits = RMSNorm(H) * W_lm^T",
        "intuition": "Transforms activations along LM HEAD inside Early-Fusion Chunked-Attention MoE VLM (Llama 4)."
      }
    }
  }
})
