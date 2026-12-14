import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Salesforce/blip-image-captioning-base",
  "archKey": "salesforce_blip_image_captioning_base_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.qformer_bridge",
  "priority": "P1",
  "displayName": "blip-image-captioning-base",
  "paperOrFamily": "Salesforce - Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)",
  "summary": "blip-image-captioning-base (Salesforce/blip-image-captioning-base) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via BlipForConditionalGeneration (12 layers, D=768; 857,185 HF downloads).",
  "mechanisms": [
    "BlipForConditionalGeneration backbone (blip)",
    "12 layers with D=768, 12 heads",
    "Subfamily family grammar: Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)"
  ],
  "defaultDims": {
    "hidden": 768,
    "layers": 12,
    "heads": 12,
    "intermediate": 3072,
    "vocab": 30524,
    "contextLength": 512,
    "resolution": "384x384"
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Spatial Latent Grid",
        "detail": "384x384"
      }
    ],
    "rightCallouts": [
      {
        "title": "12 layers / 12 heads",
        "detail": "D=768 - BlipForConditionalGeneration"
      }
    ],
    "stageOverrides": {
      "qf_vis_enc": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Frozen Vision Transformer Encoder (EVA-CLIP / ViT-g)",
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
      "qf_bridge": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Q-Former 32-Query Cross-Attention Bottleneck",
            "sublabel": "D=768",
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
    "focusLabel": "blip-image-captioning-base Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "qf_vis_stem",
        "archetype": "vision_vit",
        "headCount": 12
      },
      {
        "stageId": "qf_vis_enc",
        "archetype": "transformer_gqa",
        "headCount": 12
      },
      {
        "stageId": "qf_bridge",
        "archetype": "cross_attn_cond",
        "headCount": 12
      },
      {
        "stageId": "qf_llm",
        "archetype": "vision_vit",
        "headCount": 12
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "blip-image-captioning-base Live Walkthrough",
    "focusSummary": "Traces blip-image-captioning-base across Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) (12 layers, D=768).",
    "stageNarrations": {
      "qf_vis_stem": {
        "headline": "blip-image-captioning-base: Frozen ViT Patch Stem & Position Embedding",
        "summary": "Splits input image into visual patches for the frozen pretrained vision encoder. Configured on blip-image-captioning-base (D=768).",
        "formula": "V_0 = PatchConv(Image) + PosEmbed",
        "intuition": "Transforms activations along VIT PATCH STEM inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)."
      },
      "qf_vis_enc": {
        "headline": "blip-image-captioning-base: Frozen Vision Transformer Encoder (EVA-CLIP / ViT-g)",
        "summary": "Produces dense visual patch representations frozen during vision-language alignment. Configured on blip-image-captioning-base (D=768).",
        "formula": "Z_vis = FrozenViT_L(V_0)",
        "intuition": "Transforms activations along FROZEN VIT inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)."
      },
      "qf_bridge": {
        "headline": "blip-image-captioning-base: Q-Former 32-Query Cross-Attention Bottleneck",
        "summary": "Compact set of K=32 learned query vectors cross-attends to dense image patches, distilling instructions-relevant visual cues. Configured on blip-image-captioning-base (D=768).",
        "formula": "Q_out = CrossAttn(SelfAttn(Q_learned), Z_vis)",
        "intuition": "Transforms activations along Q-FORMER BRIDGE inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)."
      },
      "qf_llm": {
        "headline": "blip-image-captioning-base: Projected Query Prefix + Causal LLM / T5 Head",
        "summary": "Projects the 32 distilled visual query vectors into the frozen LLM or Flan-T5 embedding space for grounded generation. Configured on blip-image-captioning-base (D=768).",
        "formula": "logits = LM_Head(LLM(Concat(Linear(Q_out), PromptTok)))",
        "intuition": "Transforms activations along LLM GENERATION inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)."
      }
    }
  }
})
