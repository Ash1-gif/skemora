/**
 * Normalization, Embeddings & Output Head Primitives (`src/modular/primitives/norms_io.ts`).
 */
import type { ComponentPrimitive } from './types'

export const NORM_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.norm',
  category: 'norm',
  displayName: 'Normalization (RMSNorm / LayerNorm / Sandwich / AdaLN)',
  matchesEvidence(evidence, spec) {
    return Boolean(spec?.norm_type) || evidence.schedule.allTensors.some(t => /norm|ln_/i.test(t.key))
  },
  atlasFlowIds({ spec }) {
    const out = ['norm_1', 'norm_2']
    if (spec.norm_mode === 'sandwich') out.push('post_attn_norm', 'post_ffn_norm')
    return out
  },
}

export const EMBED_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.embed',
  category: 'io',
  displayName: 'Token & Position Embedding Stem',
  matchesEvidence(evidence, spec) {
    return Boolean(spec?.vocab_size) || evidence.schedule.globalTensors.some(t => /embed_tokens|wte|word_embeddings/i.test(t.key))
  },
  atlasFlowIds() {
    return ['input_tokens', 'tokenizer', 'embed_tokens', 'pos_embed']
  },
}

export const OUTPUT_HEAD_PRIMITIVE: ComponentPrimitive = {
  id: 'prim.output_head',
  category: 'io',
  displayName: 'Output LM / Classifier / MTP Head',
  matchesEvidence(evidence, spec) {
    return (
      spec?.modality !== 'vision' ||
      evidence.schedule.globalTensors.some(t => /lm_head|classifier|proj_out|eh_proj/i.test(t.key))
    )
  },
  atlasFlowIds({ spec }) {
    return spec.modality === 'encoder_only' ? ['lm_head', 'output_logits'] : ['final_norm', 'lm_head', 'output_logits']
  },
  narrate(stage, base, ctx) {
    if (stage.id !== 'lm_head' && stage.id !== 'output_logits') return base
    const softcap = ctx.spec.final_logit_softcapping
    const nextLegend =
      softcap && stage.id === 'output_logits'
        ? [...base.legend, { role: 'act' as const, text: `final_logit_softcapping=${softcap} (tanh-bounded output logits)` }]
        : base.legend
    if (stage.id !== 'lm_head') {
      return nextLegend === base.legend ? base : { ...base, legend: nextLegend }
    }
    return {
      ...base,
      ...(softcap ? { legend: [...base.legend, { role: 'act' as const, text: `final_logit_softcapping=${softcap}` }] } : {}),
      analogy: ctx.spec.tied_embeddings
        ? 'Output projection shares weights (weight-tying) directly with the input token embedding table.'
        : 'Untied output projection uses dedicated learned weights separate from input embeddings.',
    }
  },
}
