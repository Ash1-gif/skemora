import { describe, expect, it } from 'vitest'
import {
  CATALOG_OVERRIDE_LOADERS,
  CATALOG_SEARCH_LIST,
  FEATURED_EXAMPLES,
  lookupCatalogEntry,
} from '../../catalog'
import { getFamilyBlueprint } from '../../families'
import {
  loadSubFamilyDomain,
  resolveCanonicalSubFamilyId,
  SUBFAMILY_MATCH_INDEX,
} from '../../subfamilies'
import { adaptModelGraphIR } from '../../renderer'
import { compileModelFromManifest } from '../compiler'
import {
  validateCuratedModelRecord,
  validateModelGraphIR,
  validateStoryboardIR,
  type SubFamilyRecipe,
} from '../ir'
import { parseTensorTopology } from '../safetensors'
import { synthesizeManifestForRecipe } from './manifestSynth'

const RAW_OVERRIDE_SOURCES = import.meta.glob('../../catalog/overrides/*.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

describe('Phase 7 Sparse Curated Overrides & No-Empty-Stubs Gate', () => {
  it('enforces zero React/SVG/JSX coupling, zero empty metadata stubs, and clean compilation across every flagship override', async () => {
    const overrideFiles = Object.entries(RAW_OVERRIDE_SOURCES)
    expect(overrideFiles.length).toBeGreaterThanOrEqual(6)

    for (const [filePath, src] of overrideFiles) {
      expect(src, `banned React/Three/JSX/SVG import inside ${filePath}`).not.toMatch(
        /from\s+['"](?:react|react-dom|three|@react-three|.*\/visualization)|<svg\b|<div\b|JSX\.Element/i
      )
      expect(src, `unfilled TODO placeholder inside ${filePath}`).not.toMatch(/TODO:/i)
    }

    const subFamilyById = new Map<string, SubFamilyRecipe>()
    const domains = Array.from(new Set(SUBFAMILY_MATCH_INDEX.map(e => e.familyId)))
    for (const dom of domains) {
      const recs = await loadSubFamilyDomain(dom)
      for (const r of recs) subFamilyById.set(r.id, r)
    }

    const seenRepos = new Set<string>()
    const loaderIds = Object.keys(CATALOG_OVERRIDE_LOADERS)
    expect(loaderIds.length).toBe(overrideFiles.length)

    for (const overrideId of loaderIds) {
      const rec = await CATALOG_OVERRIDE_LOADERS[overrideId]()
      const recVal = validateCuratedModelRecord(rec)
      expect(recVal.ok, `invalid record in ${overrideId}: ${recVal.errors.join('; ')}`).toBe(true)

      // Strict No-Empty-Stubs Gate: every override must add real graphPatches or explanationPatches
      const patchCount = (rec.graphPatches?.length ?? 0) + (rec.explanationPatches?.length ?? 0)
      expect(
        patchCount,
        `Override '${overrideId}' (${rec.repoIds[0]}) is an empty metadata stub — add non-weight graphPatches or editorial explanationPatches.`
      ).toBeGreaterThanOrEqual(1)

      for (const repoId of rec.repoIds) {
        const norm = repoId.toLowerCase()
        expect(seenRepos.has(norm), `duplicate repoId '${repoId}' across overrides`).toBe(false)
        seenRepos.add(norm)
        expect(lookupCatalogEntry(repoId)?.overrideId).toBe(overrideId)
      }

      const canonicalSubId = resolveCanonicalSubFamilyId(rec.extendsSubFamily)
      const subFamily = subFamilyById.get(canonicalSubId)
      expect(
        subFamily,
        `${overrideId} references missing extendsSubFamily '${rec.extendsSubFamily}'`
      ).toBeDefined()

      const family = getFamilyBlueprint(subFamily!.familyId)
      expect(family, `missing family '${subFamily!.familyId}' for ${overrideId}`).toBeDefined()

      for (const shaped of [false, true] as const) {
        const manifest = synthesizeManifestForRecipe(subFamily!, {
          modelId: rec.repoIds[0],
          shaped,
        })
        const topology = parseTensorTopology(manifest, subFamily!.tensorMatch.layerPrefixPatterns ?? [])

        const bundle = compileModelFromManifest({
          modelId: rec.repoIds[0],
          displayName: rec.displayName,
          manifest,
          topology,
          family: family!,
          subFamily: subFamily!,
          curatedRecord: rec,
        })

        expect(
          bundle.graph.warnings,
          `patch warnings emitted for ${overrideId} (shaped=${shaped})`
        ).toEqual([])
        expect(bundle.graph.curationLevel).toBe('curated')
        expect(validateModelGraphIR(bundle.graph).ok, `GraphIR invalid for ${overrideId}`).toBe(true)

        const validNodeIds = new Set(bundle.graph.nodes.map(n => n.id))
        const validEdgeIds = new Set(bundle.graph.edges.map(e => e.id))
        const explicitMax = rec.explanationPatches?.find(p => p.op === 'setPacing')?.maxBeats
        const minBeats = typeof explicitMax === 'number' && explicitMax < 5 ? explicitMax : 5
        expect(
          validateStoryboardIR(bundle.storyboard, validNodeIds, validEdgeIds, { minBeats }).ok,
          `StoryboardIR invalid for ${overrideId} (shaped=${shaped})`
        ).toBe(true)

        const adapted = adaptModelGraphIR({
          graph: bundle.graph,
          storyboard: bundle.storyboard,
          topology,
          manifest,
        })
        const svg = adapted.renderSvg({ preset: 2 })
        expect(svg).toContain('<svg')
        expect(svg).not.toMatch(/NaN|undefined|\[object Object\]|\?x/)
      }
    }

    expect(CATALOG_SEARCH_LIST.length).toBe(seenRepos.size)
    expect(FEATURED_EXAMPLES.length).toBeGreaterThanOrEqual(8)
  })
})
