import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "laion/CLIP-ViT-H-14-laion2B-s32B-b79K",
  "archKey": "laion_clip_vit_h_14_laion2b_s32b_b79k_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.dual_contrastive",
  "priority": "P2",
  "displayName": "OpenCLIP ViT-H/14",
  "paperOrFamily": "laion - Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)",
  "summary": "OpenCLIP ViT-H/14 (laion/CLIP-ViT-H-14-laion2B-s32B-b79K) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (24 layers, D=1024; 541,054 HF downloads).",
  "mechanisms": [
    "CLIPModel backbone (clip)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096,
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
        "title": "24 layers / 16 heads",
        "detail": "D=1024 - CLIPModel"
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
            "sublabel": "D=1024",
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
            "sublabel": "D=1024",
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
    "focusLabel": "OpenCLIP ViT-H/14 Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "dual_vis_stem",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "dual_vis_enc",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "dual_txt_enc",
        "archetype": "prompt_enc",
        "headCount": 16
      },
      {
        "stageId": "dual_sim",
        "archetype": "vision_vit",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "OpenCLIP ViT-H/14 Live Walkthrough",
    "focusSummary": "Traces OpenCLIP ViT-H/14 across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (24 layers, D=1024).",
    "stageNarrations": {
      "dual_vis_stem": {
        "headline": "OpenCLIP ViT-H/14: Vision Patch Conv & Spatial Pos Embed (ViT)",
        "summary": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on OpenCLIP ViT-H/14 (D=1024).",
        "formula": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
        "intuition": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_vis_enc": {
        "headline": "OpenCLIP ViT-H/14: Vision Transformer Dual-Tower Stack",
        "summary": "L bidirectional ViT self-attention + MLP layers refine global visual semantics into a pooled visual feature. Configured on OpenCLIP ViT-H/14 (D=1024).",
        "formula": "v_emb = Pool(ViT_L(Z_v0))",
        "intuition": "Transforms activations along VISION VIT inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_txt_enc": {
        "headline": "OpenCLIP ViT-H/14: Paired Text Transformer Encoder Tower",
        "summary": "Causal or bidirectional text transformer encodes captions or class prompts and extracts EOS / CLS semantic embeddings. Configured on OpenCLIP ViT-H/14 (D=1024).",
        "formula": "t_emb = Proj(TextEnc(tokens))",
        "intuition": "Transforms activations along TEXT TOWER inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_sim": {
        "headline": "OpenCLIP ViT-H/14: L2 Normalization & InfoNCE / Sigmoid Similarity Head",
        "summary": "L2-normalizes both modality vectors into a shared hypersphere and evaluates cosine contrastive logits with temperature tau. Configured on OpenCLIP ViT-H/14 (D=1024).",
        "formula": "logits = exp(t) * (v_hat @ t_hat^T) + bias",
        "intuition": "Transforms activations along INFONCE HEAD inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      }
    }
  }
})
