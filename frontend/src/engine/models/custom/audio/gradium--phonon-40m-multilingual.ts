import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "gradium/phonon-40m-multilingual",
  "archKey": "gradium_phonon_40m_multilingual_arch",
  "family": "audio",
  "subfamilyId": "audio.conversational_speech_ar",
  "priority": "P3",
  "displayName": "Phonon 40M Multilingual",
  "paperOrFamily": "gradium - Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)",
  "summary": "Phonon 40M Multilingual (gradium/phonon-40m-multilingual) implements Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) via GradiumPhononTTSForConditionalGeneration (4 architectural stages, multi-stage latent tensor pipeline; 25,473 HF downloads).",
  "mechanisms": [
    "GradiumPhononTTSForConditionalGeneration backbone (gradium_phonon_tts)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)"
  ],
  "diagram2d": {
    "inputLabel": "Waveform [B, T_wav] or Log-Mel [B, F, T]",
    "outputLabel": "Transcripts, speech tokens, speaker embeddings, or waveforms",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "GradiumPhononTTSForConditionalGeneration"
      }
    ],
    "rightCallouts": [
      {
        "title": "Backbone + Depth Dual-AR",
        "detail": "GradiumPhononTTSForConditional"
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
            "sublabel": "[B, T_turn, D_big]",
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
            "sublabel": "[B, Q, D_small]",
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
    "focusLabel": "Phonon 40M Multilingual Tensor Flow",
    "layoutStyle": "codec_cascade",
    "stages": [
      {
        "stageId": "csar_in",
        "archetype": "vision_vit"
      },
      {
        "stageId": "csar_back",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "csar_depth",
        "archetype": "transformer_gqa"
      },
      {
        "stageId": "csar_wav",
        "archetype": "flow_tts"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Phonon 40M Multilingual Live Walkthrough",
    "focusSummary": "Traces Phonon 40M Multilingual across Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "csar_in": {
        "headline": "Phonon 40M Multilingual: Interleaved Multimodal Dialogue Turn & Frame-Code Embedding",
        "summary": "Merges speaker-attributed text tokens and summed Q-book audio tokens from previous conversational frames into Backbone width D_big. Configured on Phonon 40M Multilingual (multi-stage latent tensor pipeline).",
        "formula": "E_t = TextEmb(word_t) + sum_{q=0..Q} AudioEmb_q(c_{t-1, q})",
        "intuition": "Transforms activations along TURN + CODE EMB inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      },
      "csar_back": {
        "headline": "Phonon 40M Multilingual: Large Temporal Backbone Transformer (Semantic c_0 + Context)",
        "summary": "Maintains full conversation history and outputs hidden context vector h_t plus primary semantic codebook c_0. Configured on Phonon 40M Multilingual (multi-stage latent tensor pipeline).",
        "formula": "h_t = Backbone_L(E_{<=t}); c_{t,0} ~ Softmax(Head_0(h_t))",
        "intuition": "Transforms activations along TEMPORAL BACKBONE inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      },
      "csar_depth": {
        "headline": "Phonon 40M Multilingual: Fast Inner Depth Transformer Predicting Fine Residual Books c_1..c_Q",
        "summary": "Performs rapid inner auto-regression across codebook axis q = 1..Q inside ONE temporal frame to recover crisp voice timbre. Configured on Phonon 40M Multilingual (multi-stage latent tensor pipeline).",
        "formula": "for q in 1..Q: c_{t,q} ~ DepthLM(h_t, c_{t,0..q-1})",
        "intuition": "Transforms activations along DEPTH AR DECODER inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      },
      "csar_wav": {
        "headline": "Phonon 40M Multilingual: Zero-Latency Mimi / Codec Streaming Waveform Decoder",
        "summary": "Streams synthesized 80ms PCM speech chunks immediately per conversational frame for sub-200ms dialogue. Configured on Phonon 40M Multilingual (multi-stage latent tensor pipeline).",
        "formula": "wav_chunk_t = StreamingMimiDec(c_{t, 0..Q})",
        "intuition": "Transforms activations along STREAM MIMI DEC inside Backbone + Depth Dual-AR Speech Model (CSM / Dia / Moshi)."
      }
    }
  }
})
