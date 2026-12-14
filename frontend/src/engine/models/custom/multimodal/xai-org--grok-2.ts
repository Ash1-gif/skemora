import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "xai-org/grok-2",
  "archKey": "xai_org_grok_2_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.image_prefix_captioner",
  "priority": "P4",
  "displayName": "Grok 2.5 270B",
  "paperOrFamily": "xai-org - Visual-Prefix Causal Text Decoder (GIT)",
  "summary": "Grok 2.5 270B (xai-org/grok-2) implements Visual-Prefix Causal Text Decoder (GIT) via Grok1ForCausalLM (64 layers, D=8192; 3,333 HF downloads).",
  "mechanisms": [
    "Grok1ForCausalLM backbone (git)",
    "64 layers with D=8192, 64 heads",
    "Subfamily family grammar: Visual-Prefix Causal Text Decoder (GIT)",
    "Mixture-of-Experts routing (2/8 experts active)"
  ],
  "defaultDims": {
    "hidden": 8192,
    "layers": 64,
    "heads": 64,
    "kvHeads": 8,
    "intermediate": 32768,
    "vocab": 131072,
    "contextLength": 131072,
    "experts": 8,
    "activeExperts": 2
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Context Window",
        "detail": "131,072 tokens"
      }
    ],
    "rightCallouts": [
      {
        "title": "64 layers / 64 heads (8 KV)",
        "detail": "D=8192 - Grok1ForCausalLM"
      }
    ],
    "stageOverrides": {
      "git_dec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Single-Stream Prefix-LM Transformer (Bidirectional Img + Causal Txt)",
            "sublabel": "D=8192",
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
    "focusLabel": "Grok 2.5 270B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "git_vis_stem",
        "archetype": "vision_vit",
        "headCount": 64
      },
      {
        "stageId": "git_tok",
        "archetype": "vision_vit",
        "headCount": 64
      },
      {
        "stageId": "git_dec",
        "archetype": "transformer_gqa",
        "headCount": 64
      },
      {
        "stageId": "git_head",
        "archetype": "vision_vit",
        "headCount": 64
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Grok 2.5 270B Live Walkthrough",
    "focusSummary": "Traces Grok 2.5 270B across Visual-Prefix Causal Text Decoder (GIT) (64 layers, D=8192).",
    "stageNarrations": {
      "git_vis_stem": {
        "headline": "Grok 2.5 270B: CLIP / Florence Visual Patch Embedder & Projection",
        "summary": "Extracts grid visual tokens plus optional video frame temporal embeddings into unified dimension D. Configured on Grok 2.5 270B (D=8192).",
        "formula": "V_tok = Proj(ImagePatches) + SpatialTempEmb",
        "intuition": "Transforms activations along IMAGE PREFIX inside Visual-Prefix Causal Text Decoder (GIT)."
      },
      "git_tok": {
        "headline": "Grok 2.5 270B: Prefix Multimodal Packing ([Img Tokens | Prompt Text])",
        "summary": "Concatenates image tokens as a prefix ahead of text tokens with asymmetric prefix-LM mask rules. Configured on Grok 2.5 270B (D=8192).",
        "formula": "X_0 = Concat(V_tok, TextEmbed(tokens))",
        "intuition": "Transforms activations along PREFIX PACK inside Visual-Prefix Causal Text Decoder (GIT)."
      },
      "git_dec": {
        "headline": "Grok 2.5 270B: Single-Stream Prefix-LM Transformer (Bidirectional Img + Causal Txt)",
        "summary": "Applies bidirectional attention among image prefix patches while causally decoding caption tokens conditioned on all image patches. Configured on Grok 2.5 270B (D=8192).",
        "formula": "H = PrefixTransformer_L(X_0; mask=BiDirImg_CausalTxt)",
        "intuition": "Transforms activations along PREFIX-LM TR inside Visual-Prefix Causal Text Decoder (GIT)."
      },
      "git_head": {
        "headline": "Grok 2.5 270B: Autoregressive Image Captioning & VQA Logits Head",
        "summary": "Samples next word in captioning, OCR, or visual question answering generation. Configured on Grok 2.5 270B (D=8192).",
        "formula": "P(w_t) = Softmax(LM_Head(H_txt))",
        "intuition": "Transforms activations along CAPTION HEAD inside Visual-Prefix Causal Text Decoder (GIT)."
      }
    }
  }
})
