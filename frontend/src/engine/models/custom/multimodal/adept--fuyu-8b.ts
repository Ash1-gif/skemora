import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "adept/fuyu-8b",
  "archKey": "adept_fuyu_8b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.encoder_free_vlm",
  "priority": "P4",
  "displayName": "fuyu-8b",
  "paperOrFamily": "adept - ViT-Free Linear-Patch Decoder VLM (Fuyu-8B)",
  "summary": "fuyu-8b (adept/fuyu-8b) implements ViT-Free Linear-Patch Decoder VLM (Fuyu-8B) via FuyuForCausalLM (36 layers, D=4096; 10,625 HF downloads).",
  "mechanisms": [
    "FuyuForCausalLM backbone (fuyu)",
    "36 layers with D=4096, 64 heads",
    "Subfamily family grammar: ViT-Free Linear-Patch Decoder VLM (Fuyu-8B)"
  ],
  "defaultDims": {
    "hidden": 4096,
    "layers": 36,
    "heads": 64,
    "intermediate": 16384,
    "vocab": 262144,
    "contextLength": 16384,
    "resolution": "300x300"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "300x300"
      }
    ],
    "rightCallouts": [
      {
        "title": "36 layers / 64 heads",
        "detail": "D=4096 - FuyuForCausalLM"
      }
    ],
    "stageOverrides": {
      "fuyu_dec": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Unified Decoder Stack Processing Both Pixels & Words (Persimmon)",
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
      }
    }
  },
  "atlas3d": {
    "focusLabel": "fuyu-8b Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "fuyu_lin",
        "archetype": "vision_vit",
        "headCount": 64
      },
      {
        "stageId": "fuyu_tok",
        "archetype": "vision_vit",
        "headCount": 64
      },
      {
        "stageId": "fuyu_dec",
        "archetype": "transformer_gqa",
        "headCount": 64
      },
      {
        "stageId": "fuyu_head",
        "archetype": "vision_vit",
        "headCount": 64
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "fuyu-8b Live Walkthrough",
    "focusSummary": "Traces fuyu-8b across ViT-Free Linear-Patch Decoder VLM (Fuyu-8B) (36 layers, D=4096).",
    "stageNarrations": {
      "fuyu_lin": {
        "headline": "fuyu-8b: Raw 30x30 RGB Raster Patch Linear Projection (Zero ViT)",
        "summary": "Directly projects raw pixel patches through ONE learned linear layer without any Vision Transformer, ResNet, or ViT stem. Configured on fuyu-8b (D=4096).",
        "formula": "P_img = Linear(Flatten_30x30x3(RawImage))",
        "intuition": "Transforms activations along RAW PIXEL PROJ inside ViT-Free Linear-Patch Decoder VLM (Fuyu-8B)."
      },
      "fuyu_tok": {
        "headline": "fuyu-8b: Text Token Embed + Raw Pixel Sequence Packing",
        "summary": "Packs variable-resolution raster lines directly alongside text tokens with special row-break tokens. Configured on fuyu-8b (D=4096).",
        "formula": "X_0 = Interleave([P_img, row_breaks, TextEmbed(tokens)])",
        "intuition": "Transforms activations along PIXEL+TEXT PACK inside ViT-Free Linear-Patch Decoder VLM (Fuyu-8B)."
      },
      "fuyu_dec": {
        "headline": "fuyu-8b: Unified Decoder Stack Processing Both Pixels & Words (Persimmon)",
        "summary": "Uses every transformer decoder layer for BOTH low-level pixel perception and high-level language generation. Configured on fuyu-8b (D=4096).",
        "formula": "H = UnifiedCausalDecoder_L(QKNorm_Attn, ReLU2_MLP)(X_0)",
        "intuition": "Transforms activations along UNIFIED DECODER inside ViT-Free Linear-Patch Decoder VLM (Fuyu-8B)."
      },
      "fuyu_head": {
        "headline": "fuyu-8b: Causal Text Vocabulary Prediction Head",
        "summary": "Generates UI coordinates, chart parses, and natural answers straight from unified pixel+text hidden states. Configured on fuyu-8b (D=4096).",
        "formula": "logits = Norm(H) * W_lm^T",
        "intuition": "Transforms activations along TEXT LM HEAD inside ViT-Free Linear-Patch Decoder VLM (Fuyu-8B)."
      }
    }
  }
})
