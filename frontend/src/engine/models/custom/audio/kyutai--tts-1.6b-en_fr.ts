import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "kyutai/tts-1.6b-en_fr",
  "archKey": "kyutai_tts_1_6b_en_fr_arch",
  "family": "audio",
  "subfamilyId": "audio.conversational_speech_ar",
  "priority": "P3",
  "displayName": "tts-1.6b-en_fr",
  "paperOrFamily": "kyutai - Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)",
  "summary": "tts-1.6b-en_fr (kyutai/tts-1.6b-en_fr) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via Backbone + Depth Dual-AR Speech (16 layers, D=2048; 106,745 HF downloads).",
  "mechanisms": [
    "Backbone + Depth Dual-AR Speech backbone (tts)",
    "16 layers with D=2048, 16 heads",
    "Subfamily family grammar: Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 16,
    "heads": 16
  },
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Backbone + Depth Dual-AR Speech"
      }
    ],
    "rightCallouts": [
      {
        "title": "16 layers / 16 heads",
        "detail": "D=2048 - Backbone + Depth Dual-AR Speech"
      }
    ],
    "stageOverrides": {
      "csar_back": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Large Temporal Backbone Transformer (Semantic c_0 + Context)",
            "sublabel": "D=2048",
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
      "csar_depth": {
        "innerBlocks": [
          {
            "idSuffix": "norm1",
            "label": "Pre-LayerNorm",
            "kind": "norm"
          },
          {
            "idSuffix": "hero",
            "label": "Fast Inner Depth Transformer Predicting Fine Residual Books c_1..c_Q",
            "sublabel": "D=2048",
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
    "focusLabel": "tts-1.6b-en_fr Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "csar_in",
        "archetype": "vision_vit",
        "headCount": 16
      },
      {
        "stageId": "csar_back",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "csar_depth",
        "archetype": "transformer_gqa",
        "headCount": 16
      },
      {
        "stageId": "csar_wav",
        "archetype": "flow_tts",
        "headCount": 16
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "tts-1.6b-en_fr Live Walkthrough",
    "focusSummary": "Traces tts-1.6b-en_fr across Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) (16 layers, D=2048).",
    "stageNarrations": {
      "csar_in": {
        "headline": "tts-1.6b-en_fr: Interleaved Multimodal Dialogue Turn & Frame-Code Embedding",
        "summary": "Merges speaker-attributed text tokens and summed Q-book audio tokens from previous conversational frames into Backbone width D_big. Configured on tts-1.6b-en_fr (D=2048).",
        "formula": "E_t = TextEmb(word_t) + sum_{q=0..Q} AudioEmb_q(c_{t-1, q})",
        "intuition": "Transforms activations along TURN + CODE EMB inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      },
      "csar_back": {
        "headline": "tts-1.6b-en_fr: Large Temporal Backbone Transformer (Semantic c_0 + Context)",
        "summary": "Maintains full conversation history and outputs hidden context vector h_t plus primary semantic codebook c_0. Configured on tts-1.6b-en_fr (D=2048).",
        "formula": "h_t = Backbone_L(E_{<=t}); c_{t,0} ~ Softmax(Head_0(h_t))",
        "intuition": "Transforms activations along TEMPORAL BACKBONE inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      },
      "csar_depth": {
        "headline": "tts-1.6b-en_fr: Fast Inner Depth Transformer Predicting Fine Residual Books c_1..c_Q",
        "summary": "Performs rapid inner auto-regression across codebook axis q = 1..Q inside ONE temporal frame to recover crisp voice timbre. Configured on tts-1.6b-en_fr (D=2048).",
        "formula": "for q in 1..Q: c_{t,q} ~ DepthLM(h_t, c_{t,0..q-1})",
        "intuition": "Transforms activations along DEPTH AR DECODER inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      },
      "csar_wav": {
        "headline": "tts-1.6b-en_fr: Zero-Latency Mimi / Codec Streaming Waveform Decoder",
        "summary": "Streams synthesized 80ms PCM speech chunks immediately per conversational frame for sub-200ms dialogue. Configured on tts-1.6b-en_fr (D=2048).",
        "formula": "wav_chunk_t = StreamingMimiDec(c_{t, 0..Q})",
        "intuition": "Transforms activations along STREAM MIMI DEC inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      }
    }
  }
})
