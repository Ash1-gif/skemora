/**
 * Layer 0 Output & Head Atomic Traits (`src/traits/heads.ts`):
 * head.lm_tied, head.lm_untied, head.mtp, head.classification, head.diffusion_out.
 */
import type { AtomicTrait, GraphNode, TensorPatternSpec } from '../core/ir'
import { claimAnyMatchingTensors, findFirstTensor, fmtDimList, mkBeat, mkPresetSubgraph, toClaimedRefs } from './helpers'

function makeHeadTrait(spec: {
  id: string
  displayName: string
  importanceWeight: 1 | 2 | 3
  formulaLatex: string
  contrast: string
  tensorPatterns: TensorPatternSpec
}): AtomicTrait {
  return {
    id: spec.id,
    category: 'heads',
    displayName: spec.displayName,
    importanceWeight: spec.importanceWeight,
    tensorPatterns: spec.tensorPatterns,
    claimTensors(tensors) {
      return claimAnyMatchingTensors(tensors, [
        ...spec.tensorPatterns.requiredPatterns,
        ...(spec.tensorPatterns.optionalPatterns ?? []),
      ])
    },
    extractMetrics(ctx) {
      const h = findFirstTensor(ctx.matchedTensors, /(?:lm_head|proj_out|conv_out|classifier|mtp)/)
      return {
        vocabOrOut: h?.shape?.[0] ?? null,
        dModel: h?.shape?.[1] ?? null,
        tensorCount: Object.keys(ctx.matchedTensors).length,
      }
    },
    buildSubgraph(ctx) {
      const m = this.extractMetrics(ctx)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const claimed = toClaimedRefs(ctx.matchedTensors)
      const h = findFirstTensor(ctx.matchedTensors, /.*/)
      const rootNode: GraphNode = {
        id: rootId,
        role: 'head',
        label: spec.displayName,
        sublabel: m.vocabOrOut ? `out=${m.vocabOrOut} (${fmtDimList(h?.shape)})` : spec.id === 'head.lm_tied' ? 'Tied W_E^T' : `${claimed.length} tensors`,
        minPreset: 1,
        collapsible: claimed.length > 1,
        formulaLatex: spec.formulaLatex,
        safeTensorPatterns: spec.tensorPatterns.requiredPatterns,
        claimedTensors: claimed,
      }
      const projChild: GraphNode[] = h
        ? [{ id: `${rootId}.proj`, parentId: rootId, role: 'head', label: 'Head Projection Matrix', sublabel: fmtDimList(h.shape), minPreset: 2 }]
        : []
      return mkPresetSubgraph(ctx, rootNode, projChild, [])
    },
    buildExplanationBeats(ctx) {
      const m = this.extractMetrics(ctx)
      const highlightTensors = Object.keys(ctx.matchedTensors).slice(0, 6)
      return [
        mkBeat(ctx, 'overview', {
          title: spec.displayName,
          subtitle: m.vocabOrOut ? `Out=${m.vocabOrOut}` : `${m.tensorCount} SafeTensors`,
          preset: spec.importanceWeight === 3 ? 3 : 1,
          focusNodeIds: [`${ctx.prefix}${ctx.slotId}`],
          formulaLatex: spec.formulaLatex,
          narration: `${spec.contrast}${m.vocabOrOut && m.dModel ? ` Projects hidden vectors (${m.dModel}) into ${m.vocabOrOut} output dimensions.` : ''}`,
          ...(spec.importanceWeight >= 2
            ? {
                insightCallout:
                  spec.id === 'head.mtp'
                    ? 'Multi-Token Prediction densifies training supervision and speeds speculative inference.'
                    : 'Maps terminal latent representations to task logits or target coordinates.',
              }
            : {}),
          highlightTensors,
          stageKind: 'logits',
          importance: spec.importanceWeight,
        }),
      ]
    },
  }
}

export const HEAD_TRAITS: AtomicTrait[] = [
  makeHeadTrait({
    id: 'head.lm_tied',
    displayName: 'Tied Output LM Head',
    importanceWeight: 1,
    formulaLatex: 'logits = h_L @ W_E^T',
    contrast: 'Reuses the token embedding matrix transposed as the output classifier, saving V x D parameters.',
    tensorPatterns: { requiredPatterns: ['^(?:model\\.|transformer\\.)?(?:norm|final_layernorm|ln_f)\\.weight$'], optionalPatterns: ['embed_tokens.weight', 'wte.weight'] },
  }),
  makeHeadTrait({
    id: 'head.lm_untied',
    displayName: 'Dedicated Output LM Head',
    importanceWeight: 1,
    formulaLatex: 'logits = Norm(h_L) @ W_head^T',
    contrast: 'Learns an independent output vocabulary projection uncoupled from input token embeddings.',
    tensorPatterns: { requiredPatterns: ['^lm_head\\.'], optionalPatterns: ['^(?:model\\.)?norm\\.'] },
  }),
  makeHeadTrait({
    id: 'head.mtp',
    displayName: 'Multi-Token Prediction Module (MTP)',
    importanceWeight: 3,
    formulaLatex: 'h_{t+k} = MTPBlock(Proj(Concat(h_t, E[y_{t+k}])))',
    contrast: 'Adds lightweight sequential speculative heads enabling dense training signal and parallel draft tokens.',
    tensorPatterns: { requiredPatterns: ['(?:^|\\.)mtp\\.|^model\\.layers\\.\\d+\\.eh_proj'], optionalPatterns: ['enorm', 'hnorm', 'shared_head'] },
  }),
  makeHeadTrait({
    id: 'head.classification',
    displayName: 'Sequence / Token Classification Head',
    importanceWeight: 1,
    formulaLatex: 'p(y|x) = Softmax(W_cls @ Pool(h_L) + b)',
    contrast: 'Maps pooled encoder states onto discrete class or detection target logits.',
    tensorPatterns: { requiredPatterns: ['^(?:classifier|score|class_labels_classifier)\\.'] },
  }),
  makeHeadTrait({
    id: 'head.diffusion_out',
    displayName: 'Diffusion Flow / Noise Prediction Head',
    importanceWeight: 2,
    formulaLatex: 'v_theta = Unpatchify(ProjOut(AdaLN(h_L, t)))',
    contrast: 'Projects denoised latent tokens back into continuous image/video/audio patch coordinates.',
    tensorPatterns: { requiredPatterns: ['^(?:proj_out|conv_out|final_layer)\\.'], optionalPatterns: ['norm_out'] },
  }),
]
