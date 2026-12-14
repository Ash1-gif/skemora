import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "sentence-transformers/clip-ViT-B-32",
  "archKey": "sentence_transformers_clip_vit_b_32_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.dual_contrastive",
  "priority": "P5",
  "displayName": "clip-ViT-B-32",
  "paperOrFamily": "sentence-transformers - Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)",
  "summary": "clip-ViT-B-32 (sentence-transformers/clip-ViT-B-32) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via Symmetric Dual-Tower Contrastive (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Symmetric Dual-Tower Contrastive backbone (dual_contrastive)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)"
  ],
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Symmetric Dual-Tower Contrastive"
      }
    ],
    "rightCallouts": [
      {
        "title": "Symmetric Dual-Tower",
        "detail": "Symmetric Dual-Tower"
      }
    ],
    "stageOverrides": {
      "dual_vis_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Vision Transformer Dual-Tower Stack",
            "sublabel": "[B, N_patches, D_v]",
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
      "dual_txt_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Paired Text Transformer Encoder Tower",
            "sublabel": "[B, L_txt, D_t]",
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
      }
    }
  },
  "atlas3d": {
    "focusLabel": "clip-ViT-B-32 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "dual_vis_stem",
        "archetype": "vision_vit"
      },
      {
        "stageId": "dual_vis_enc",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "dual_txt_enc",
        "archetype": "prompt_enc"
      },
      {
        "stageId": "dual_sim",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "clip-ViT-B-32 Live Walkthrough",
    "focusSummary": "Traces clip-ViT-B-32 across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "dual_vis_stem": {
        "headline": "clip-ViT-B-32: Vision Patch Conv & Spatial Pos Embed (ViT)",
        "summary": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on clip-ViT-B-32 (multi-stage latent tensor pipeline).",
        "formula": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
        "intuition": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_vis_enc": {
        "headline": "clip-ViT-B-32: Vision Transformer Dual-Tower Stack",
        "summary": "L bidirectional ViT self-attention + MLP layers refine global visual semantics into a pooled visual feature. Configured on clip-ViT-B-32 (multi-stage latent tensor pipeline).",
        "formula": "v_emb = Pool(ViT_L(Z_v0))",
        "intuition": "Transforms activations along VISION VIT inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_txt_enc": {
        "headline": "clip-ViT-B-32: Paired Text Transformer Encoder Tower",
        "summary": "Causal or bidirectional text transformer encodes captions or class prompts and extracts EOS / CLS semantic embeddings. Configured on clip-ViT-B-32 (multi-stage latent tensor pipeline).",
        "formula": "t_emb = Proj(TextEnc(tokens))",
        "intuition": "Transforms activations along TEXT TOWER inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_sim": {
        "headline": "clip-ViT-B-32: L2 Normalization & InfoNCE / Sigmoid Similarity Head",
        "summary": "L2-normalizes both modality vectors into a shared hypersphere and evaluates cosine contrastive logits with temperature tau. Configured on clip-ViT-B-32 (multi-stage latent tensor pipeline).",
        "formula": "logits = exp(t) * (v_hat @ t_hat^T) + bias",
        "intuition": "Transforms activations along INFONCE HEAD inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      }
    }
  }
})
