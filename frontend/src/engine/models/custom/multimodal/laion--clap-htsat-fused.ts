import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "laion/clap-htsat-fused",
  "archKey": "laion_clap_htsat_fused_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.dual_contrastive",
  "priority": "P0",
  "displayName": "CLAP / AST (Audio Classification & Embedding)",
  "paperOrFamily": "laion - Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)",
  "summary": "CLAP / AST (Audio Classification & Embedding) (laion/clap-htsat-fused) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via ClapModel (16 layers, D=768; 6,464,336 HF downloads).",
  "mechanisms": [
    "ClapModel backbone (clap)",
    "16 layers with D=768, 12 heads",
    "Subfamily family grammar: Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 16,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 50265,
    "contextLength": 514
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "514 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "16 layers / 12 heads",
        "detail": "D=768 - ClapModel"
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
            "sublabel": "D=768",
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
            "sublabel": "D=768",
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
    "focusLabel": "CLAP / AST (Audio Classification & Embedding) Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "dual_vis_stem",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "dual_vis_enc",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "dual_txt_enc",
        "archetype": "prompt_enc",
        "headCount": 12
      },
      {
        "stageId": "dual_sim",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "CLAP / AST (Audio Classification & Embedding) Live Walkthrough",
    "focusSummary": "Traces CLAP / AST (Audio Classification & Embedding) across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (16 layers, D=768).",
    "stageNarrations": {
      "dual_vis_stem": {
        "headline": "CLAP / AST (Audio Classification & Embedding): Vision Patch Conv & Spatial Pos Embed (ViT)",
        "summary": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on CLAP / AST (Audio Classification & Embedding) (D=768).",
        "formula": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
        "intuition": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_vis_enc": {
        "headline": "CLAP / AST (Audio Classification & Embedding): Vision Transformer Dual-Tower Stack",
        "summary": "L bidirectional ViT self-attention + MLP layers refine global visual semantics into a pooled visual feature. Configured on CLAP / AST (Audio Classification & Embedding) (D=768).",
        "formula": "v_emb = Pool(ViT_L(Z_v0))",
        "intuition": "Transforms activations along VISION VIT inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_txt_enc": {
        "headline": "CLAP / AST (Audio Classification & Embedding): Paired Text Transformer Encoder Tower",
        "summary": "Causal or bidirectional text transformer encodes captions or class prompts and extracts EOS / CLS semantic embeddings. Configured on CLAP / AST (Audio Classification & Embedding) (D=768).",
        "formula": "t_emb = Proj(TextEnc(tokens))",
        "intuition": "Transforms activations along TEXT TOWER inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_sim": {
        "headline": "CLAP / AST (Audio Classification & Embedding): L2 Normalization & InfoNCE / Sigmoid Similarity Head",
        "summary": "L2-normalizes both modality vectors into a shared hypersphere and evaluates cosine contrastive logits with temperature tau. Configured on CLAP / AST (Audio Classification & Embedding) (D=768).",
        "formula": "logits = exp(t) * (v_hat @ t_hat^T) + bias",
        "intuition": "Transforms activations along INFONCE HEAD inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      }
    }
  }
})
