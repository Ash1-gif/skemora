import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "paige-ai/Virchow2",
  "archKey": "paige_ai_virchow2_arch",
  "family": "medical",
  "subfamilyId": "medical.whole_slide_pathology",
  "priority": "P3",
  "displayName": "Virchow2",
  "paperOrFamily": "paige-ai - Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI)",
  "summary": "Virchow2 (paige-ai/Virchow2) implements Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) via Gigapixel Whole-Slide MIL (4 architectural stages, multi-stage latent tensor pipeline; 39,571 HF downloads).",
  "mechanisms": [
    "Gigapixel Whole-Slide MIL backbone (whole_slide_pathology)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI)"
  ],
  "diagram2d": {
    "inputLabel": "2D X-ray, 3D CT/MRI volumes, WSI tiles, or EHR timelines",
    "outputLabel": "Diagnostic logits, 3D organ masks, reports, or hazard curves",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Gigapixel Whole-Slide MIL"
      }
    ],
    "rightCallouts": [
      {
        "title": "Gigapixel Whole-Slide MIL",
        "detail": "Gigapixel Whole-Slide MIL"
      }
    ],
    "stageOverrides": {
      "wsi_slide": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Slide-Level LongNet / Spatial Slide Transformer (Prov-GigaPath / CHIEF)",
            "sublabel": "[N_tiles, D_slide]",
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
    "focusLabel": "Virchow2 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "wsi_tile",
        "archetype": "vision_vit"
      },
      {
        "stageId": "wsi_slide",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "wsi_mil",
        "archetype": "cross_attn_cond"
      },
      {
        "stageId": "wsi_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Virchow2 Live Walkthrough",
    "focusSummary": "Traces Virchow2 across Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "wsi_tile": {
        "headline": "Virchow2: Gigapixel Tile Grid Slicing (256x256 @ 20x) + Frozen Patch ViT",
        "summary": "Encodes tens of thousands of foreground tissue patches from gigapixel 100k x 100k whole-slide biopsies using pretrained foundation tiles (UNI / Virchow). Configured on Virchow2 (multi-stage latent tensor pipeline).",
        "formula": "t_i = FrozenPathViT(TissueTile_i) [N = 5,000..40,000 tissue tiles/slide]",
        "intuition": "Transforms activations along GIGAPIXEL TILE VIT inside Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI)."
      },
      "wsi_slide": {
        "headline": "Virchow2: Slide-Level LongNet / Spatial Slide Transformer (Prov-GigaPath / CHIEF)",
        "summary": "Integrates cellular morphology globally across the entire tissue biopsy architecture via dilated LongNet or spatial attention. Configured on Virchow2 (multi-stage latent tensor pipeline).",
        "formula": "H_slide = SlideLongNet_or_GatedMIL(t_{1..N} + 2D_SlideCoordPos)",
        "intuition": "Transforms activations along SLIDE-LEVEL TRANS inside Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI)."
      },
      "wsi_mil": {
        "headline": "Virchow2: Gated Multiple Instance Learning (ABMIL) Evidence Attention Pool",
        "summary": "Identifies the diagnostic needle-in-a-haystack tumor regions out of thousands of benign background tiles using gated MIL attention. Configured on Virchow2 (multi-stage latent tensor pipeline).",
        "formula": "a_i = Softmax(w^T * (tanh(V t_i) * sigmoid(U t_i))); z_slide = sum_i a_i t_i",
        "intuition": "Transforms activations along GATED MIL POOL inside Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI)."
      },
      "wsi_head": {
        "headline": "Virchow2: Whole-Slide Cancer Grading, Mutation Status & Biomarker Head",
        "summary": "Predicts cancer subtypes, genetic mutation biomarkers (EGFR, BRAF, MSI), and survival alongside interpretable pathologist slide heatmaps. Configured on Virchow2 (multi-stage latent tensor pipeline).",
        "formula": "y_slide = Linear(z_slide) + HotspotHeatmap(a_1..N)",
        "intuition": "Transforms activations along SLIDE PATHOLOGY OUT inside Gigapixel Whole-Slide MIL Transformer (Prov-GigaPath / HIPT / UNI)."
      }
    }
  }
})
