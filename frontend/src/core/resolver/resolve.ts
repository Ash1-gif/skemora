/**
 * Bounded Resolution Cascade (`src/core/resolver/resolve.ts`).
 * Resolves any SafeTensorsManifest strictly through:
 *   1) Layer-3 Curated Model Match
 *   2) Layer-2 Sub-Family Tensor Signature Match
 *   3) Layer-1 18-Family Structural Match
 *   4) Bounded UnsupportedModelState (zero fragile catch-all hacks)
 */
import type {
  ModelGraphIR,
  SafeTensorsManifest,
  StoryboardIR,
  SubFamilyRecipe,
  TensorTopology,
  UnsupportedModelState,
} from '../ir'
import { compileModelFromManifest } from '../compiler'
import { parseTensorTopology } from '../safetensors'
import { getFamilyBlueprint, inferFamilyIdFromTopology, listFamilyBlueprints } from '../../families'
import { loadCuratedModelRecord } from '../../catalog'
import {
  loadSubFamilyRecipe,
  matchSubFamilyIndexEntry,
  resolveCanonicalSubFamilyId,
} from '../../subfamilies'
import { CURATED_SHOWCASE_MODELS, findCuratedModelRecord } from './curatedModels'
import { BUILTIN_SUBFAMILY_RECIPES } from './recipes'

export type ResolutionKind = 'curated' | 'subfamily' | 'family'

export interface ResolvedModelResult {
  status: 'resolved'
  resolutionKind: ResolutionKind
  graph: ModelGraphIR
  storyboard: StoryboardIR
  topology: TensorTopology
}

export type ResolveFromManifestResult = ResolvedModelResult | UnsupportedModelState

export interface ResolveManifestInput {
  repoId?: string
  displayName?: string
  manifest: SafeTensorsManifest
  extraRecipes?: SubFamilyRecipe[]
  overrideSubFamilyId?: string
}

function scoreRecipe(recipe: SubFamilyRecipe, allKeys: string[], topology: TensorTopology): number {
  const { requiredPatterns, optionalPatterns = [], forbiddenPatterns = [], layerPrefixPatterns } = recipe.tensorMatch

  for (const fp of forbiddenPatterns) {
    const re = new RegExp(fp, 'i')
    if (allKeys.some(k => re.test(k))) {
      return -1
    }
  }

  for (const rp of requiredPatterns) {
    const re = new RegExp(rp, 'i')
    if (!allKeys.some(k => re.test(k))) {
      return -1
    }
  }

  let score = requiredPatterns.length * 10
  for (const op of optionalPatterns) {
    const re = new RegExp(op, 'i')
    if (allKeys.some(k => re.test(k))) score += 3
  }
  for (const lp of layerPrefixPatterns) {
    const re = new RegExp(lp, 'i')
    if (allKeys.some(k => re.test(k))) score += 5
  }
  if (topology.layerCount > 0) score += 2
  return score
}

export function matchSubFamilyFromTopology(
  manifest: SafeTensorsManifest,
  topology: TensorTopology,
  extraRecipes: SubFamilyRecipe[] = []
): SubFamilyRecipe | undefined {
  const allKeys = Object.keys(manifest.weightMap)
  if (allKeys.length === 0) return undefined

  const candidates = [...extraRecipes, ...BUILTIN_SUBFAMILY_RECIPES]
  let best: SubFamilyRecipe | undefined
  let bestScore = -1

  for (const recipe of candidates) {
    const sc = scoreRecipe(recipe, allKeys, topology)
    if (sc > bestScore) {
      bestScore = sc
      best = recipe
    }
  }
  return bestScore > 0 ? best : undefined
}

function isRecognizableNeuralTopology(topology: TensorTopology): boolean {
  if (topology.allTensors.length === 0) return false
  if (topology.layerCount > 0) return true

  const recognizedNeuralKeys = topology.allTensors.filter(t =>
    /(?:embed_tokens|wte|word_embeddings|patch_embed|lm_head|q_proj|k_proj|v_proj|o_proj|gate_proj|up_proj|down_proj|fc1|fc2|norm\.weight|layernorm|rmsnorm|conv1|classifier|proj_out|vision_tower|time_embed)/i.test(
      t.key
    )
  )
  return recognizedNeuralKeys.length >= 3
}

function buildUnsupportedState(
  repoId: string | undefined,
  manifest: SafeTensorsManifest,
  topology: TensorTopology,
  reason: string
): UnsupportedModelState {
  const keys = Object.keys(manifest.weightMap)
  const prefixCounts = new Map<string, number>()
  for (const k of keys) {
    const seg = k.split('.').slice(0, 2).join('.')
    prefixCounts.set(seg, (prefixCounts.get(seg) ?? 0) + 1)
  }
  const topPrefixes = Array.from(prefixCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([p, c]) => `${p} (${c})`)

  const closestFamilyId = keys.length > 0 ? inferFamilyIdFromTopology(topology) : undefined
  const suggestions = listFamilyBlueprints()
    .slice(0, 3)
    .map(f => ({
      familyId: f.id,
      confidence: f.id === closestFamilyId ? 0.5 : 0.1,
      reason: f.id === closestFamilyId ? 'Closest tensor key stem heuristic match' : f.description,
    }))

  return {
    modelId: repoId ?? manifest.modelId,
    status: 'unsupported',
    reason,
    tensorSummary: {
      totalTensors: keys.length,
      totalSizeBytes: manifest.totalSizeBytes ?? null,
      hasShapes: Boolean(manifest.tensorMeta && Object.keys(manifest.tensorMeta).length > 0),
      topPrefixes,
    },
    detectedLayerCount: topology.layerCount,
    sampleKeys: keys.slice(0, 12),
    closestFamilyId,
    closestFamilySuggestions: suggestions,
  }
}

export function resolveFromManifest(input: ResolveManifestInput): ResolveFromManifestResult {
  const { manifest, extraRecipes = [] } = input
  const repoId = input.repoId ?? manifest.modelId
  const allKeys = Object.keys(manifest.weightMap)

  if (allKeys.length === 0) {
    const emptyTopo = parseTensorTopology(manifest)
    return buildUnsupportedState(
      repoId,
      manifest,
      emptyTopo,
      'Empty SafeTensors manifest: no weight keys found in weight_map.'
    )
  }

  // Build custom prefix patterns from curated override if matched
  const curated = findCuratedModelRecord(repoId)
  const allRecipes = [...extraRecipes, ...BUILTIN_SUBFAMILY_RECIPES]
  const canonicalCuratedSub = curated ? resolveCanonicalSubFamilyId(curated.extendsSubFamily) : undefined
  const curatedRecipe = curated
    ? allRecipes.find(r => r.id === curated.extendsSubFamily || resolveCanonicalSubFamilyId(r.id) === canonicalCuratedSub)
    : undefined
  const initialTopo = parseTensorTopology(manifest, curatedRecipe?.tensorMatch.layerPrefixPatterns)

  // 1. Curated Layer-3 Sparse Override Match
  if (curated && curatedRecipe) {
    const family = getFamilyBlueprint(curatedRecipe.familyId)
    if (family) {
      const compiled = compileModelFromManifest({
        modelId: repoId ?? curated.repoIds[0],
        displayName: input.displayName ?? curated.displayName,
        manifest,
        topology: initialTopo,
        family,
        subFamily: curatedRecipe,
        curatedRecord: curated,
      })
      return {
        status: 'resolved',
        resolutionKind: 'curated',
        graph: compiled.graph,
        storyboard: compiled.storyboard,
        topology: initialTopo,
      }
    }
  }

  // 2. Layer-2 Sub-Family Signature Match
  const matchedSubFamily = matchSubFamilyFromTopology(manifest, initialTopo, extraRecipes)
  if (matchedSubFamily) {
    const family = getFamilyBlueprint(matchedSubFamily.familyId)
    if (family) {
      const topo = parseTensorTopology(manifest, matchedSubFamily.tensorMatch.layerPrefixPatterns)
      const compiled = compileModelFromManifest({
        modelId: repoId ?? matchedSubFamily.id,
        displayName: input.displayName,
        manifest,
        topology: topo,
        family,
        subFamily: matchedSubFamily,
      })
      return {
        status: 'resolved',
        resolutionKind: 'subfamily',
        graph: compiled.graph,
        storyboard: compiled.storyboard,
        topology: topo,
      }
    }
  }

  // 3. Layer-1 18-Family Structural Fallback (strictly gated on recognizable neural topology)
  if (isRecognizableNeuralTopology(initialTopo)) {
    const inferredFamilyId = inferFamilyIdFromTopology(initialTopo)
    const family = getFamilyBlueprint(inferredFamilyId)
    if (family) {
      const compiled = compileModelFromManifest({
        modelId: repoId ?? `family/${family.id}`,
        displayName: input.displayName,
        manifest,
        topology: initialTopo,
        family,
      })
      return {
        status: 'resolved',
        resolutionKind: 'family',
        graph: compiled.graph,
        storyboard: compiled.storyboard,
        topology: initialTopo,
      }
    }
  }

  // 4. Bounded UnsupportedModelState (zero fragile catch-all hacks)
  return buildUnsupportedState(
    repoId,
    manifest,
    initialTopo,
    `Tensor keys in '${repoId ?? 'manifest'}' do not match any of the 18 neural architecture families or supported sub-family recipes.`
  )
}

/**
 * Lazy-loaded SafeTensors Resolution Cascade across all 1,203 curated models (53 packs)
 * and all 268 Layer-2 sub-family recipes (18 domain shards).
 */
export async function resolveFromManifestAsync(
  input: ResolveManifestInput
): Promise<ResolveFromManifestResult> {
  const { manifest, extraRecipes = [] } = input
  const repoId = input.repoId ?? manifest.modelId
  const allKeys = Object.keys(manifest.weightMap)

  if (allKeys.length === 0) {
    const emptyTopo = parseTensorTopology(manifest)
    return buildUnsupportedState(
      repoId,
      manifest,
      emptyTopo,
      'Empty SafeTensors manifest: no weight keys found in weight_map.'
    )
  }

  // Allow explicit sub-family override (e.g. scaffold_model.ts --subfamily <id>)
  if (input.overrideSubFamilyId) {
    const explicitRecipe = await loadSubFamilyRecipe(input.overrideSubFamilyId)
    if (explicitRecipe) {
      const fam = getFamilyBlueprint(explicitRecipe.familyId)
      if (fam) {
        const topo = parseTensorTopology(manifest, explicitRecipe.tensorMatch.layerPrefixPatterns)
        const curatedRec = (await loadCuratedModelRecord(repoId)) ?? findCuratedModelRecord(repoId)
        const compiled = compileModelFromManifest({
          modelId: repoId ?? explicitRecipe.id,
          displayName: input.displayName ?? curatedRec?.displayName,
          manifest,
          topology: topo,
          family: fam,
          subFamily: explicitRecipe,
          curatedRecord: curatedRec,
        })
        return {
          status: 'resolved',
          resolutionKind: curatedRec ? 'curated' : 'subfamily',
          graph: compiled.graph,
          storyboard: compiled.storyboard,
          topology: topo,
        }
      }
    }
  }

  // 1. Lazy Sparse Flagship Override Match (`catalog/overrides/*.ts` -> `curationLevel: 'curated'`)
  const curated = (await loadCuratedModelRecord(repoId)) ?? findCuratedModelRecord(repoId)
  if (curated) {
    const canonicalSubId = resolveCanonicalSubFamilyId(curated.extendsSubFamily)
    const subFamily =
      (await loadSubFamilyRecipe(canonicalSubId)) ??
      BUILTIN_SUBFAMILY_RECIPES.find(
        r => r.id === curated.extendsSubFamily || resolveCanonicalSubFamilyId(r.id) === canonicalSubId
      )
    if (subFamily) {
      const fam = getFamilyBlueprint(subFamily.familyId)
      if (fam) {
        const topo = parseTensorTopology(manifest, subFamily.tensorMatch.layerPrefixPatterns)
        const compiled = compileModelFromManifest({
          modelId: repoId ?? curated.repoIds[0],
          displayName: input.displayName ?? curated.displayName,
          manifest,
          topology: topo,
          family: fam,
          subFamily,
          curatedRecord: curated,
        })
        return {
          status: 'resolved',
          resolutionKind: 'curated',
          graph: compiled.graph,
          storyboard: compiled.storyboard,
          topology: topo,
        }
      }
    }
  }

  // 2. Generated Compact Index Match across all 268 Sub-Families -> lazy load single domain shard
  const idxEntry = matchSubFamilyIndexEntry(manifest)
  if (idxEntry) {
    const subFamily = await loadSubFamilyRecipe(idxEntry.id)
    if (subFamily) {
      const fam = getFamilyBlueprint(subFamily.familyId)
      if (fam) {
        const topo = parseTensorTopology(manifest, subFamily.tensorMatch.layerPrefixPatterns)
        const compiled = compileModelFromManifest({
          modelId: repoId ?? subFamily.id,
          displayName: input.displayName,
          manifest,
          topology: topo,
          family: fam,
          subFamily,
        })
        return {
          status: 'resolved',
          resolutionKind: 'subfamily',
          graph: compiled.graph,
          storyboard: compiled.storyboard,
          topology: topo,
        }
      }
    }
  }

  // 3-4. Built-in recipes + 18-Family structural fallback + Bounded UnsupportedModelState
  return resolveFromManifest({ ...input, extraRecipes })
}

export { CURATED_SHOWCASE_MODELS, BUILTIN_SUBFAMILY_RECIPES }
