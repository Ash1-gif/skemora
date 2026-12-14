/**
 * Unified 4-Stage Storyboard Compiler (`src/core/explainer/storyboard-compiler.ts`).
 * Single source of truth driving BOTH 2D Walkthrough Cards AND 3D Stage3D FlowTimeline:
 *   Stage 1: Layer 1 Macro Hook
 *   Stage 2: Smart-Paced Layer 0 Trait Walkthrough (importanceWeight pacing to 6-10 beats)
 *   Stage 3: Automatic Heterogeneous Layer Variant Spotlight
 *   Stage 4: Layer 3 Editorial ExplanationPatchOp[] Overlay + Strict Graph/Edge Validation
 */
import type {
  CuratedModelRecord,
  ExplanationBeat,
  FamilyBlueprint,
  ModelGraphIR,
  SafeTensorsManifest,
  StoryboardIR,
  SubFamilyRecipe,
  TensorTopology,
} from '../ir'
import { validateStoryboardIR } from '../ir'
import type { FlowAnimationKind, FlowStage, FlowStageRole } from '../../engine/semantic/flowSimulation'
import type { WalkthroughStep } from '../../engine/semantic/walkthroughSteps'
import type { TensorInfo } from '../../graph/types'
import type { StageNarration } from '../../visualization/diagram/scene3dNarration'
import type { AtlasRole } from '../../visualization/diagram/scene3dModels'
import { applyExplanationPatches } from '../compiler/patch-applier'

export interface CompileStoryboardInput {
  modelId: string
  displayName?: string
  family: FamilyBlueprint
  subFamily?: SubFamilyRecipe
  curatedRecord?: CuratedModelRecord
  manifest: SafeTensorsManifest
  topology: TensorTopology
  graph: ModelGraphIR
  variantBeats: ExplanationBeat[]
}

function fmtCompactCount(n: number | null | undefined): string {
  if (!n || n <= 0) return ''
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`
  return String(n)
}

function smartPaceBeats(rawBeats: ExplanationBeat[], targetMax = 8): ExplanationBeat[] {
  if (rawBeats.length <= targetMax) return rawBeats

  // Summarize/merge adjacent importance=1 boilerplate beats while keeping importance 2 & 3 crisp
  const merged: ExplanationBeat[] = []
  let boilerplateCluster: ExplanationBeat[] = []

  const flushCluster = () => {
    if (boilerplateCluster.length === 0) return
    if (boilerplateCluster.length === 1) {
      merged.push(boilerplateCluster[0])
    } else {
      const first = boilerplateCluster[0]
      const titles = boilerplateCluster.map(b => b.title).join(' & ')
      merged.push({
        id: `${first.id}.merged`,
        title: `Normalization & Auxiliary Path (${boilerplateCluster.length} ops)`,
        subtitle: titles,
        preset: Math.max(...boilerplateCluster.map(b => b.preset)) as 1 | 2 | 3,
        focusNodeIds: Array.from(new Set(boilerplateCluster.flatMap(b => b.focusNodeIds))).slice(0, 4),
        narration: boilerplateCluster.map(b => b.narration).join(' '),
        highlightTensors: Array.from(new Set(boilerplateCluster.flatMap(b => b.highlightTensors ?? []))).slice(0, 6),
        stageKind: first.stageKind ?? 'norm',
        importance: 1,
      })
    }
    boilerplateCluster = []
  }

  for (const beat of rawBeats) {
    if (beat.importance === 1) {
      boilerplateCluster.push(beat)
    } else {
      flushCluster()
      merged.push(beat)
    }
  }
  flushCluster()

  if (merged.length <= targetMax) return merged

  // Still above target: rank by importance (3 > 2 > 1) and keep chronological order
  const indexed = merged.map((b, idx) => ({ b, idx }))
  indexed.sort((a, b) => (b.b.importance - a.b.importance) || (a.idx - b.idx))
  const keep = new Set(indexed.slice(0, targetMax).map(x => x.idx))
  return merged.filter((_, i) => keep.has(i))
}

/**
 * Compiles all 4 stages into a strictly validated StoryboardIR.
 */
export function compileStoryboard(input: CompileStoryboardInput): StoryboardIR {
  const { modelId, family, curatedRecord, manifest, topology, graph, variantBeats } = input
  const totalTensors = topology.allTensors.length
  const m = graph.metrics

  // Stage 1: Layer 1 Macro Hook enriched with real footprint numbers
  const macroRaw = family.buildMacroBeats({
    modelId,
    manifest,
    topology,
    variantCount: graph.variants.length,
  })

  const paramHeadline = m.totalParams
    ? m.activeParams && m.activeParams < m.totalParams
      ? `${fmtCompactCount(m.activeParams)} active / ${fmtCompactCount(m.totalParams)} total`
      : `${fmtCompactCount(m.totalParams)} parameters`
    : `${totalTensors} verified tensors`

  const stage1Intro: ExplanationBeat = {
    ...(macroRaw[0] ?? {
      id: 'macro.intro',
      title: `${family.displayName} Macro Architecture`,
      preset: 1,
      focusNodeIds: ['input', 'stem', 'backbone', 'head'],
      narration: family.description,
      importance: 2,
    }),
    id: 'macro.intro',
    subtitle: `${Math.max(1, m.numLayers)} layers · ${paramHeadline}`,
    narration: `${macroRaw[0]?.narration ?? family.description} Snapshot footprint: ${paramHeadline}${m.dModel ? ` at D=${m.dModel}` : ''}.`,
    insightCallout: `${family.displayName} macro blueprint mapped ${graph.tensorCoveragePct}% of checkpoint keys cleanly.`,
    stageKind: 'embed',
  }

  // Stage 2: Smart-paced Layer 0 Trait beats (target 6-10 total beats per model)
  const pacedTraitBeats = smartPaceBeats(variantBeats, 6)

  // Stage 3: Automatic Heterogeneous Layer Variant Spotlight (whenever >1 structural cluster detected)
  const stage3Variants: ExplanationBeat[] = []
  if (graph.variants.length > 1) {
    const summaryPairs = graph.variants
      .map(v => `${v.label} (${v.layerIndices.length} layers)`)
      .join(' vs ')
    const focusVariantIds = ['backbone', ...graph.variants.slice(0, 3).map(v => v.id)]
    const switchTarget = graph.variants[1]?.layerIndices[0] ?? 0
    stage3Variants.push({
      id: 'macro.heterogeneous',
      title: `Heterogeneous Schedule (${graph.variants.length} Layer Variants)`,
      subtitle: summaryPairs,
      preset: 2,
      expandNodeIds: graph.variants.slice(0, 2).map(v => v.id),
      focusNodeIds: focusVariantIds,
      variantLayerIndex: switchTarget,
      narration: `SafeTensors signature clustering across ${m.numLayers} layers discovered ${graph.variants.length} distinct structural blocks: ${summaryPairs}. Switching Layer Selector inspects each variant in place.`,
      insightCallout: 'Mixes specialized layer variants (e.g., dense warmup + sparse MoE or linear + full attention) cleanly across depth.',
      contrastTag: `${graph.variants.length} Block Signatures`,
      stageKind: 'layer_stack',
      importance: 3,
    })
  }

  const closingBeat: ExplanationBeat = {
    id: 'macro.output',
    title: 'Output Head & SafeTensors Verification',
    subtitle: `${graph.claimedTensors.length}/${totalTensors} tensors verified (${graph.tensorCoveragePct}%)`,
    preset: 1,
    focusNodeIds: ['head', 'output'],
    narration: `Projects final normalized features into ${m.vocabSize ? `${m.vocabSize.toLocaleString()} output logits` : 'target task outputs'}. Verified structural mapping covers ${graph.claimedTensors.length}/${totalTensors} checkpoint keys (${graph.tensorCoveragePct}%).`,
    insightCallout: `${graph.tensorCoveragePct}% structural coverage across ${manifest.source} checkpoint topology.`,
    contrastTag: `${graph.tensorCoveragePct}% Coverage`,
    stageKind: 'logits',
    importance: 2,
  }

  let storyboard: StoryboardIR = {
    modelId,
    totalEstimatedSeconds: 0,
    beats: [stage1Intro, ...stage3Variants, ...pacedTraitBeats, closingBeat],
  }

  // Stage 4: Layer 3 Curated ExplanationPatchOp[] Overlay
  if (curatedRecord?.explanationPatches && curatedRecord.explanationPatches.length > 0) {
    storyboard = applyExplanationPatches(storyboard, curatedRecord.explanationPatches)
  }

  storyboard.totalEstimatedSeconds = Math.max(12, storyboard.beats.length * 6)

  // Strict validator enforcing node IDs, expandNodeIds, and traceEdges[].edgeId against ModelGraphIR
  const validNodeIds = new Set(graph.nodes.map(n => n.id))
  const validEdgeIds = new Set(graph.edges.map(e => e.id))
  const validation = validateStoryboardIR(storyboard, validNodeIds, validEdgeIds)
  if (!validation.ok) {
    throw new Error(`StoryboardCompiler validation failed for '${modelId}': ${validation.errors.join('; ')}`)
  }

  return storyboard
}

function mapStageKindToAnim(stageKind?: string): { role: FlowStageRole; anim: FlowAnimationKind; visual: string } {
  const k = (stageKind ?? '').toLowerCase()
  if (k === 'tokens') return { role: 'tokenizer', anim: 'tokens', visual: 'tokens' }
  if (k === 'embed' || k === 'vae_codec') return { role: 'weights', anim: 'embed', visual: k === 'vae_codec' ? 'vae_spatial' : 'embed' }
  if (k === 'norm') return { role: 'activation', anim: 'norm', visual: 'norm' }
  if (k === 'rope') return { role: 'activation', anim: 'rope', visual: 'rope' }
  if (k === 'moe') return { role: 'aggregate', anim: 'moe', visual: 'moe' }
  if (k === 'swiglu') return { role: 'weights', anim: 'swiglu', visual: 'swiglu' }
  if (k === 'merger') return { role: 'adapter', anim: 'merger', visual: 'merger' }
  if (k === 'logits' || k === 'flow_matching') return { role: 'output', anim: 'logits', visual: 'logits' }
  if (k === 'ssm_scan' || k === 'linear_rnn') return { role: 'weights', anim: 'qkv', visual: 'ssm_scan' }
  if (k === 'dit_diffusion' || k === 'unet_hourglass') return { role: 'vision', anim: 'patchify', visual: 'denoising_loop' }
  return { role: 'weights', anim: 'qkv', visual: 'qkv' }
}

/**
 * Projects `StoryboardIR` into `FlowStage[]` so 3D `Stage3D` / `Scene3DCanvas` and `StepCard`
 * consume the exact same compiled narrative beats as 2D diagrams.
 */
export function storyboardToFlowStages(storyboard: StoryboardIR, ir: ModelGraphIR): FlowStage[] {
  const nodesById = new Map(ir.nodes.map(n => [n.id, n]))
  const edgesById = new Map(ir.edges.map(e => [e.id, e]))
  const defaultShape = ir.metrics.dModel ? `[B, S, ${ir.metrics.dModel}]` : '[B, S, D]'

  return storyboard.beats.map((beat, idx) => {
    const primaryNode = beat.focusNodeIds.length > 0 ? nodesById.get(beat.focusNodeIds[0]) : undefined
    const mapped = mapStageKindToAnim(beat.stageKind)
    const fromIds: string[] = []
    const toIds: string[] = []
    for (const te of beat.traceEdges ?? []) {
      const e = edgesById.get(te.edgeId)
      if (e) {
        fromIds.push(e.source)
        toIds.push(e.target)
      }
    }

    const body = [beat.narration]
    if (beat.insightCallout) {
      body.push(`Why it matters: ${beat.insightCallout}`)
    }
    const legend: Array<{ role: AtlasRole; text: string }> = [
      { role: 'weight', text: `${beat.title}: ${beat.subtitle ?? beat.contrastTag ?? 'Model Architecture Block'}` },
      ...(beat.highlightTensors?.length
        ? [{ role: 'act' as AtlasRole, text: `SafeTensors: ${beat.highlightTensors.slice(0, 3).join(', ')}` }]
        : []),
    ]

    return {
      id: beat.id,
      title: beat.title,
      subtitle: beat.subtitle ?? beat.contrastTag ?? `Step ${idx + 1}`,
      formula: beat.formulaLatex ?? primaryNode?.formulaLatex ?? '',
      role: mapped.role,
      animationKind: mapped.anim,
      targetNodeIds: beat.focusNodeIds,
      edgeFlowFromIds: fromIds,
      edgeFlowToIds: toIds,
      tensorShape: primaryNode?.tensorOut ?? beat.traceEdges?.[0]?.tensorShapeLabel ?? defaultShape,
      minPreset: beat.preset,
      dwell: beat.importance === 3 ? 1.5 : 1,
      ...(typeof beat.variantLayerIndex === 'number'
        ? { layerRange: [beat.variantLayerIndex, beat.variantLayerIndex] as [number, number] }
        : {}),
      richMeta: {
        chapter: `Stage ${idx + 1} · ${beat.contrastTag ?? ir.familyId.toUpperCase()}`,
        headline: beat.title,
        body,
        legend,
        analogy: beat.insightCallout,
        tensorPatterns: beat.highlightTensors,
      },
    }
  })
}

export function storyboardToStageNarrations(storyboard: StoryboardIR, ir: ModelGraphIR): StageNarration[] {
  return storyboard.beats.map((beat, idx) => {
    const body = [beat.narration]
    return {
      chapter: `Beat ${idx + 1} · ${beat.contrastTag ?? ir.displayName}`,
      headline: beat.title,
      body,
      legend: [
        { role: 'weight', text: beat.subtitle ?? beat.title },
        ...(beat.highlightTensors?.length
          ? [{ role: 'act' as AtlasRole, text: `Verified keys: ${beat.highlightTensors.slice(0, 3).join(', ')}` }]
          : []),
      ],
      analogy: beat.insightCallout,
    }
  })
}

export function storyboardToWalkthroughStepsFromIR(
  ir: ModelGraphIR,
  storyboard: StoryboardIR,
  tensorsByName: Map<string, TensorInfo>
): WalkthroughStep[] {
  const irNodesById = new Map(ir.nodes.map(n => [n.id, n]))

  return storyboard.beats.map((beat, idx) => {
    const claimed: WalkthroughStep['tensors'] = []
    const seen = new Set<string>()

    // Prefer explicit beat.highlightTensors first, then claimedTensors on focusNodeIds
    for (const tk of beat.highlightTensors ?? []) {
      if (seen.has(tk)) continue
      seen.add(tk)
      const ti = tensorsByName.get(tk)
      claimed.push({
        name: tk,
        shape: ti?.shape ?? null,
        dtype: ti?.dtype ?? null,
        numel: ti?.numel ?? null,
        verified: Boolean(ti?.shape),
      })
      if (claimed.length >= 10) break
    }

    for (const fid of beat.focusNodeIds) {
      if (claimed.length >= 10) break
      const irNode = irNodesById.get(fid)
      for (const ref of irNode?.claimedTensors ?? []) {
        if (seen.has(ref.name)) continue
        seen.add(ref.name)
        const ti = tensorsByName.get(ref.name)
        claimed.push({
          name: ref.name,
          shape: ref.shape ?? ti?.shape ?? null,
          dtype: ref.dtype ?? ti?.dtype ?? null,
          numel: ref.numel ?? ti?.numel ?? null,
          verified: Boolean(ref.shape ?? ti?.shape),
        })
        if (claimed.length >= 10) break
      }
    }

    const firstNode = beat.focusNodeIds.length > 0 ? irNodesById.get(beat.focusNodeIds[0]) : undefined
    const dStr = ir.metrics.dModel ? `[B, S, ${ir.metrics.dModel}]` : '[B, S, D]'

    return {
      id: beat.id,
      phase: `Step ${idx + 1}`,
      title: beat.title,
      nodeId: beat.focusNodeIds[0],
      component:
        ir.familyId === 'vision'
          ? 'vision'
          : beat.focusNodeIds.includes('head') || beat.focusNodeIds.includes('output')
            ? 'head'
            : beat.focusNodeIds.includes('input')
              ? 'io'
              : 'text',
      summary: beat.insightCallout ? `${beat.narration} (${beat.insightCallout})` : beat.narration,
      formula: beat.formulaLatex ?? firstNode?.formulaLatex ?? '',
      inputShape: firstNode?.tensorIn ?? dStr,
      outputShape: firstNode?.tensorOut ?? dStr,
      pills: beat.contrastTag ? [{ label: beat.contrastTag, role: 'dim' }] : [],
      tensors: claimed,
      flopsPerToken: null,
      kvCacheBytesPerToken: ir.metrics.kvCacheBytesPerToken ?? null,
    }
  })
}
