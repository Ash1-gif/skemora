import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "facebook/metaclip-h14-fullcc2.5b",
  "archKey": "facebook_metaclip_h14_fullcc2_5b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.dual_contrastive",
  "priority": "P4",
  "displayName": "MetaCLIP",
  "paperOrFamily": "facebook - Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)",
  "summary": "MetaCLIP (facebook/metaclip-h14-fullcc2.5b) implements Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) via CLIPModel (24 layers, D=1024; 2,111 HF downloads).",
  "mechanisms": [
    "CLIPModel backbone (clip)",
    "24 layers with D=1024, 16 heads",
    "Subfamily family grammar: Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)"
  ],
  "defaultDims": {
    "hidden": 1024,
    "layers": 24,
    "heads": 16,
    "intermediate": 4096
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "CLIPModel"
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
    "focusLabel": "MetaCLIP Tensor Flow",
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
    "tourTitle": "MetaCLIP Live Walkthrough",
    "focusSummary": "Traces MetaCLIP across Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP) (24 layers, D=1024).",
    "stageNarrations": {
      "dual_vis_stem": {
        "headline": "MetaCLIP: Vision Patch Conv & Spatial Pos Embed (ViT)",
        "summary": "Splits RGB images into non-overlapping Conv2d patches and injects 2D spatial embeddings before visual encoding. Configured on MetaCLIP (D=1024).",
        "formula": "Z_v0 = ConvPatch(I) + PosEmbed_2D",
        "intuition": "Transforms activations along VISION STEM inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_vis_enc": {
        "headline": "MetaCLIP: Vision Transformer Dual-Tower Stack",
        "summary": "L bidirectional ViT self-attention + MLP layers refine global visual semantics into a pooled visual feature. Configured on MetaCLIP (D=1024).",
        "formula": "v_emb = Pool(ViT_L(Z_v0))",
        "intuition": "Transforms activations along VISION VIT inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_txt_enc": {
        "headline": "MetaCLIP: Paired Text Transformer Encoder Tower",
        "summary": "Causal or bidirectional text transformer encodes captions or class prompts and extracts EOS / CLS semantic embeddings. Configured on MetaCLIP (D=1024).",
        "formula": "t_emb = Proj(TextEnc(tokens))",
        "intuition": "Transforms activations along TEXT TOWER inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      },
      "dual_sim": {
        "headline": "MetaCLIP: L2 Normalization & InfoNCE / Sigmoid Similarity Head",
        "summary": "L2-normalizes both modality vectors into a shared hypersphere and evaluates cosine contrastive logits with temperature tau. Configured on MetaCLIP (D=1024).",
        "formula": "logits = exp(t) * (v_hat @ t_hat^T) + bias",
        "intuition": "Transforms activations along INFONCE HEAD inside Symmetric Dual-Tower Contrastive Encoder (CLIP / SigLIP / CLAP)."
      }
    }
  }
})
