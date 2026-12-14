import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "kyutai/stt-2.6b-en",
  "archKey": "kyutai_stt_2_6b_en_arch",
  "family": "audio",
  "subfamilyId": "audio.conversational_speech_ar",
  "priority": "P5",
  "displayName": "Kyutai STT 2.6B",
  "paperOrFamily": "kyutai - Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)",
  "summary": "Kyutai STT 2.6B (kyutai/stt-2.6b-en) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via Backbone + Depth Dual-AR Speech (48 layers, D=2048; verified HF checkpoint).",
  "mechanisms": [
    "Backbone + Depth Dual-AR Speech backbone (stt)",
    "48 layers with D=2048, 32 heads",
    "Subfamily family grammar: Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)"
  ],
  "defaultDims": {
    "hidden": 2048,
    "layers": 48,
    "heads": 32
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
        "title": "48 layers / 32 heads",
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
    "focusLabel": "Kyutai STT 2.6B Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "csar_in",
        "archetype": "vision_vit",
        "headCount": 32
      },
      {
        "stageId": "csar_back",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "csar_depth",
        "archetype": "transformer_gqa",
        "headCount": 32
      },
      {
        "stageId": "csar_wav",
        "archetype": "flow_tts",
        "headCount": 32
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Kyutai STT 2.6B Live Walkthrough",
    "focusSummary": "Traces Kyutai STT 2.6B across Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) (48 layers, D=2048).",
    "stageNarrations": {
      "csar_in": {
        "headline": "Kyutai STT 2.6B: Interleaved Multimodal Dialogue Turn & Frame-Code Embedding",
        "summary": "Merges speaker-attributed text tokens and summed Q-book audio tokens from previous conversational frames into Backbone width D_big. Configured on Kyutai STT 2.6B (D=2048).",
        "formula": "E_t = TextEmb(word_t) + sum_{q=0..Q} AudioEmb_q(c_{t-1, q})",
        "intuition": "Transforms activations along TURN + CODE EMB inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      },
      "csar_back": {
        "headline": "Kyutai STT 2.6B: Large Temporal Backbone Transformer (Semantic c_0 + Context)",
        "summary": "Maintains full conversation history and outputs hidden context vector h_t plus primary semantic codebook c_0. Configured on Kyutai STT 2.6B (D=2048).",
        "formula": "h_t = Backbone_L(E_{<=t}); c_{t,0} ~ Softmax(Head_0(h_t))",
        "intuition": "Transforms activations along TEMPORAL BACKBONE inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      },
      "csar_depth": {
        "headline": "Kyutai STT 2.6B: Fast Inner Depth Transformer Predicting Fine Residual Books c_1..c_Q",
        "summary": "Performs rapid inner auto-regression across codebook axis q = 1..Q inside ONE temporal frame to recover crisp voice timbre. Configured on Kyutai STT 2.6B (D=2048).",
        "formula": "for q in 1..Q: c_{t,q} ~ DepthLM(h_t, c_{t,0..q-1})",
        "intuition": "Transforms activations along DEPTH AR DECODER inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      },
      "csar_wav": {
        "headline": "Kyutai STT 2.6B: Zero-Latency Mimi / Codec Streaming Waveform Decoder",
        "summary": "Streams synthesized 80ms PCM speech chunks immediately per conversational frame for sub-200ms dialogue. Configured on Kyutai STT 2.6B (D=2048).",
        "formula": "wav_chunk_t = StreamingMimiDec(c_{t, 0..Q})",
        "intuition": "Transforms activations along STREAM MIMI DEC inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      }
    }
  }
})
