/**
 * Layer 0 Multimodal, Vision, Audio & Embedding Atomic Traits (`src/traits/multimodal.ts`):
 * mm.patch_embed, mm.vit_encoder, mm.mlp_projector, mm.resampler_qformer, mm.audio_encoder.
 */
import type { AtomicTrait, GraphNode, TensorPatternSpec } from '../core/ir'
import { claimAnyMatchingTensors, findFirstTensor, fmtDimList, mkBeat, mkPresetSubgraph, toClaimedRefs } from './helpers'

function makeMmTrait(spec: {
  id: string
  displayName: string
  role: GraphNode['role']
  importanceWeight: 1 | 2 | 3
  formulaLatex: string
  contrast: string
  tensorPatterns: TensorPatternSpec
}): AtomicTrait {
  return {
    id: spec.id,
    category: 'multimodal',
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
      const t = findFirstTensor(ctx.matchedTensors, /.*/)
      return {
        outDim: t?.shape?.[0] ?? null,
        inDim: t?.shape?.[1] ?? null,
        tensorCount: Object.keys(ctx.matchedTensors).length,
      }
    },
    buildSubgraph(ctx) {
      const claimed = toClaimedRefs(ctx.matchedTensors)
      const first = findFirstTensor(ctx.matchedTensors, /.*/)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const rootNode: GraphNode = {
        id: rootId,
        role: spec.role,
        label: spec.displayName,
        sublabel: first?.shape ? fmtDimList(first.shape) : `${claimed.length} tensors`,
        minPreset: 1,
        collapsible: claimed.length > 1,
        formulaLatex: spec.formulaLatex,
        safeTensorPatterns: spec.tensorPatterns.requiredPatterns,
        claimedTensors: claimed,
      }
      const childNodes: GraphNode[] = claimed.slice(0, 4).map((t, i) => ({
        id: `${rootId}.t_${i}`,
        parentId: rootId,
        role: spec.role,
        label: t.name.split('.').slice(-2).join('.'),
        sublabel: fmtDimList(t.shape),
        minPreset: i < 2 ? 2 : 3,
      }))
      return mkPresetSubgraph(ctx, rootNode, childNodes, [])
    },
    buildExplanationBeats(ctx) {
      const m = this.extractMetrics(ctx)
      const rootId = `${ctx.prefix}${ctx.slotId}`
      const highlightTensors = Object.keys(ctx.matchedTensors).slice(0, 6)
      return [
        mkBeat(ctx, 'overview', {
          title: spec.displayName,
          subtitle: m.inDim && m.outDim ? `${m.inDim} -> ${m.outDim}` : `${m.tensorCount} tensors`,
          preset: spec.importanceWeight === 3 ? 3 : 2,
          expandNodeIds: [rootId],
          focusNodeIds: [rootId],
          formulaLatex: spec.formulaLatex,
          narration: `${spec.contrast}${m.inDim && m.outDim ? ` Verifies SafeTensors mapping from width ${m.inDim} into ${m.outDim} across ${m.tensorCount} tensors.` : ''}`,
          ...(spec.importanceWeight >= 2
            ? { insightCallout: 'Aligns non-text modality patches/frames into the language backbone token space.' }
            : {}),
          highlightTensors,
          stageKind: 'merger',
          importance: spec.importanceWeight,
        }),
      ]
    },
  }
}

export const MULTIMODAL_TRAITS: AtomicTrait[] = [
  makeMmTrait({
    id: 'mm.patch_embed',
    displayName: 'Token / Patch Embedding Stem',
    role: 'embedding',
    importanceWeight: 1,
    formulaLatex: 'X_0 = Lookup_or_Conv(input)',
    contrast: 'Projects discrete token IDs or spatial/temporal patches into dense backbone width D.',
    tensorPatterns: { requiredPatterns: ['^(?:model\\.embed_tokens|transformer\\.wte|embeddings\\.word_embeddings|patch_embed|vision_model\\.embeddings)\\.'], optionalPatterns: ['embed_tokens', 'patch_embedding'] },
  }),
  makeMmTrait({
    id: 'mm.vit_encoder',
    displayName: 'Vision Transformer Tower (ViT/SigLIP)',
    role: 'attention',
    importanceWeight: 2,
    formulaLatex: 'H_vis = BidirViT(ConvPatch(image))',
    contrast: 'Encodes image patches with non-causal bidirectional attention prior to multimodal alignment.',
    tensorPatterns: { requiredPatterns: ['^(?:vision_tower|visual|vision_model)\\.'] },
  }),
  makeMmTrait({
    id: 'mm.mlp_projector',
    displayName: 'Multimodal MLP / Spatial Merger',
    role: 'mixer',
    importanceWeight: 3,
    formulaLatex: 'H_proj = Linear2(Act(Linear1(Merge(H_vis))))',
    contrast: 'Translates visual/audio hidden states into exact text-decoder embedding space.',
    tensorPatterns: { requiredPatterns: ['^(?:multi_modal_projector|mm_projector|visual\\.merger|vision_proj)\\.'] },
  }),
  makeMmTrait({
    id: 'mm.resampler_qformer',
    displayName: 'Perceiver / Q-Former Query Resampler',
    role: 'attention',
    importanceWeight: 3,
    formulaLatex: 'Z_lat = CrossAttn(Q_learned, K=H_vis, V=H_vis)',
    contrast: 'Compresses variable-length image/video sequences into a fixed budget of learned query tokens.',
    tensorPatterns: { requiredPatterns: ['^(?:qformer|resampler|perceiver_resampler|query_tokens)\\.'] },
  }),
  makeMmTrait({
    id: 'mm.audio_encoder',
    displayName: 'Acoustic Mel / Conformer Frontend',
    role: 'mixer',
    importanceWeight: 2,
    formulaLatex: 'H_aud = AudioEnc(Conv1dSubsample(MelSpec(wav)))',
    contrast: 'Compresses raw waveform or log-Mel frames into dense acoustic embeddings.',
    tensorPatterns: { requiredPatterns: ['^(?:audio_tower|audio_encoder|feature_extractor|conv1\\.weight)'] },
  }),
]
