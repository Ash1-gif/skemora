import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "Salesforce/blip2-opt-2.7b",
  "archKey": "salesforce_blip2_opt_2_7b_arch",
  "family": "multimodal",
  "subfamilyId": "multimodal.qformer_bridge",
  "priority": "P2",
  "displayName": "BLIP-2 OPT-2.7B",
  "paperOrFamily": "Salesforce - Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)",
  "summary": "BLIP-2 OPT-2.7B (Salesforce/blip2-opt-2.7b) implements Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) via Blip2ForConditionalGeneration (32 layers, D=2560; 132,315 HF downloads).",
  "mechanisms": [
    "Blip2ForConditionalGeneration backbone (blip-2)",
    "32 layers with D=2560, 32 heads",
    "Subfamily family grammar: Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)"
  ],
  "defaultDims": {
    "hidden": 2560,
    "layers": 32,
    "heads": 32,
    "intermediate": 10240,
    "vocab": 50304
  },
  "diagram2d": {
    "inputLabel": "Paired Text + Image / Audio / Video / Layout",
    "outputLabel": "Joint representations or autoregressive multimodal tokens",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Blip2ForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "32 layers / 32 heads",
        "detail": "D=2560 - Blip2ForConditionalGeneration"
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
            "sublabel": "D=2560",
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
            "sublabel": "D=2560",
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
    "focusLabel": "BLIP-2 OPT-2.7B Tensor Flow",
    "layoutStyle": "dual_branch_vlm",
    "stages": [
      {
        "stageId": "qf_vis_stem",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "qf_vis_enc",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "qf_bridge",
        "archetype": "cross_attn_cond",
        "headCount": 32
      },
      {
        "stageId": "qf_llm",
        "archetype": "vision_vit",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "BLIP-2 OPT-2.7B Live Walkthrough",
    "focusSummary": "Traces BLIP-2 OPT-2.7B across Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP) (32 layers, D=2560).",
    "stageNarrations": {
      "qf_vis_stem": {
        "headline": "BLIP-2 OPT-2.7B: Frozen ViT Patch Stem & Position Embedding",
        "summary": "Splits input image into visual patches for the frozen pretrained vision encoder. Configured on BLIP-2 OPT-2.7B (D=2560).",
        "formula": "V_0 = PatchConv(Image) + PosEmbed",
        "intuition": "Transforms activations along VIT PATCH STEM inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)."
      },
      "qf_vis_enc": {
        "headline": "BLIP-2 OPT-2.7B: Frozen Vision Transformer Encoder (EVA-CLIP / ViT-g)",
        "summary": "Produces dense visual patch representations frozen during vision-language alignment. Configured on BLIP-2 OPT-2.7B (D=2560).",
        "formula": "Z_vis = FrozenViT_L(V_0)",
        "intuition": "Transforms activations along FROZEN VIT inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)."
      },
      "qf_bridge": {
        "headline": "BLIP-2 OPT-2.7B: Q-Former 32-Query Cross-Attention Bottleneck",
        "summary": "Compact set of K=32 learned query vectors cross-attends to dense image patches, distilling instructions-relevant visual cues. Configured on BLIP-2 OPT-2.7B (D=2560).",
        "formula": "Q_out = CrossAttn(SelfAttn(Q_learned), Z_vis)",
        "intuition": "Transforms activations along Q-FORMER BRIDGE inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)."
      },
      "qf_llm": {
        "headline": "BLIP-2 OPT-2.7B: Projected Query Prefix + Causal LLM / T5 Head",
        "summary": "Projects the 32 distilled visual query vectors into the frozen LLM or Flan-T5 embedding space for grounded generation. Configured on BLIP-2 OPT-2.7B (D=2560).",
        "formula": "logits = LM_Head(LLM(Concat(Linear(Q_out), PromptTok)))",
        "intuition": "Transforms activations along LLM GENERATION inside Q-Former Query Bridge VLM (BLIP-2 / InstructBLIP)."
      }
    }
  }
})
