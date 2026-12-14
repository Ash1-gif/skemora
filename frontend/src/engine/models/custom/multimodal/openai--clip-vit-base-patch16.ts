import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "openai/clip-vit-base-patch16",
  "archKey": "openai_clip_vit_base_patch16_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.dual_contrastive",
  "priority": "P1",
  "displayName": "clip-vit-base-patch16",
  "paperOrFamily": "openai - Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)",
  "summary": "clip-vit-base-patch16 (openai/clip-vit-base-patch16) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (12 layers, D=512; 1,521,007 HF downloads).",
  "mechanisms": [
    "CLIPModel backbone (clip)",
    "12 layers with D=512, 8 heads",
    "Subfamily family grammar: Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)"
  ],
  "defaultDims": {
    "hidden": 512,
    "layers": 12,
    "heads": 8,
    "intermediate": 2048,
    "vocab": 49408,
    "contextLength": 77,
    "resolution": "224x224"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "224x224"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 8 heads",
        "detail": "D=512 - CLIPModel"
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
            "sublabel": "D=512",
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
            "sublabel": "D=512",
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
    "focusLabel": "clip-vit-base-patch16 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "dual_vis_stem",
        "archetype": "vision_vit",
        "headCount": 8
      },
      {
        "stageId": "dual_vis_enc",
        "archetype": "transformer_gqa",
        "headCount": 8
      },
      {
        "stageId": "dual_txt_enc",
        "archetype": "prompt_enc",
        "headCount": 8
      },
      {
        "stageId": "dual_sim",
        "archetype": "vision_vit",
        "headCount": 8
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "clip-vit-base-patch16 Live Walkthrough",
    "focusSummary": "Traces clip-vit-base-patch16 across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (12 layers, D=512).",
    "stageNarrations": {
      "dual_vis_stem": {
        "headline": "clip-vit-base-patch16: Vision Patch Conv & Spatial Pos Embed (ViT)",
        "summary": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on clip-vit-base-patch16 (D=512).",
        "formula": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
        "intuition": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_vis_enc": {
        "headline": "clip-vit-base-patch16: Vision Transformer Dual-Tower Stack",
        "summary": "L bidirectional ViT self-attention + MLP layers refine global visual semantics into a pooled visual feature. Configured on clip-vit-base-patch16 (D=512).",
        "formula": "v_emb = Pool(ViT_L(Z_v0))",
        "intuition": "Transforms activations along VISION VIT inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_txt_enc": {
        "headline": "clip-vit-base-patch16: Paired Text Transformer Encoder Tower",
        "summary": "Causal or bidirectional text transformer encodes captions or class prompts and extracts EOS / CLS semantic embeddings. Configured on clip-vit-base-patch16 (D=512).",
        "formula": "t_emb = Proj(TextEnc(tokens))",
        "intuition": "Transforms activations along TEXT TOWER inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_sim": {
        "headline": "clip-vit-base-patch16: L2 Normalization & InfoNCE / Sigmoid Similarity Head",
        "summary": "L2-normalizes both modality vectors into a shared hypersphere and evaluates cosine contrastive logits with temperature tau. Configured on clip-vit-base-patch16 (D=512).",
        "formula": "logits = exp(t) * (v_hat @ t_hat^T) + bias",
        "intuition": "Transforms activations along INFONCE HEAD inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      }
    }
  }
})
