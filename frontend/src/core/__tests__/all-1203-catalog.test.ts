import { describe, expect, it } from 'vitest'
import { CATALOG_PACK_LOADERS, CATALOG_SEARCH_LIST } from '../../catalog'
import { getFamilyBlueprint } from '../../families'
import { loadSubFamilyDomain, SUBFAMILY_MATCH_INDEX } from '../../subfamilies'
import { compileModelFromManifest } from '../compiler'
import { validateCuratedModelRecord, validateModelGraphIR, validateStoryboardIR, type SubFamilyRecipe } from '../ir'
import { parseTensorTopology } from '../safetensors'
import { synthesizeManifestForRecipe } from './manifestSynth'

const RAW_PACK_SOURCES = import.meta.glob('../../catalog/packs/**/*.pack.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

describe('Phase 6 Matrix Gate: All 1,203 Curated Custom Models Across 53 Packs', () => {
  it('validates zero duplicate repoIds, thin plugin discipline, and 100% patch/storyboard compilation across all 1,203 models', async () => {
    expect(CATALOG_SEARCH_LIST.length).toBeGreaterThanOrEqual(1203)
    const subFamilyById = new Map<string, SubFamilyRecipe>()
    const domains = Array.from(new Set(SUBFAMILY_MATCH_INDEX.map(e => e.familyId)))
    for (const dom of domains) {
      const recs = await loadSubFamilyDomain(dom)
      for (const r of recs) subFamilyById.set(r.id, r)
    }

    // Thin Curated Plugin Budget: ZERO JSX/React/Three/SVG inside any .pack.ts source file
    const packFiles = Object.entries(RAW_PACK_SOURCES)
    expect(packFiles.length).toBe(53)
    for (const [filePath, src] of packFiles) {
      expect(src, `banned React/Three/JSX/SVG import inside ${filePath}`).not.toMatch(
        /from\s+['"](?:react|react-dom|three|@react-three|.*\/visualization)|<svg\b|<div\b|JSX\.Element/i
      )
    }

    const seenRepos = new Set<string>()
    const synthCache = new Map<string, { manifest: ReturnType<typeof synthesizeManifestForRecipe>; topology: ReturnType<typeof parseTensorTopology> }>()
    let compiledCount = 0

    for (const packId of Object.keys(CATALOG_PACK_LOADERS)) {
      const records = await CATALOG_PACK_LOADERS[packId]()
      for (const rec of records) {
        const recVal = validateCuratedModelRecord(rec)
        expect(recVal.ok, `invalid record in ${packId}: ${recVal.errors.join('; ')}`).toBe(true)

        for (const repoId of rec.repoIds) {
          const norm = repoId.toLowerCase()
          expect(seenRepos.has(norm), `duplicate repoId '${repoId}' across catalog`).toBe(false)
          seenRepos.add(norm)
        }

        const subFamily = subFamilyById.get(rec.extendsSubFamily)
        expect(subFamily, `${rec.repoIds[0]} references missing extendsSubFamily '${rec.extendsSubFamily}'`).toBeDefined()
        const family = getFamilyBlueprint(subFamily!.familyId)
        expect(family, `missing family '${subFamily!.familyId}' for ${rec.repoIds[0]}`).toBeDefined()

        let cached = synthCache.get(subFamily!.id)
        if (!cached) {
          const manifest = synthesizeManifestForRecipe(subFamily!, { modelId: rec.repoIds[0], shaped: true })
          const topology = parseTensorTopology(manifest, subFamily!.tensorMatch.layerPrefixPatterns ?? [])
          cached = { manifest, topology }
          synthCache.set(subFamily!.id, cached)
        }

        const bundle = compileModelFromManifest({
          modelId: rec.repoIds[0],
          displayName: rec.displayName,
          manifest: cached.manifest,
          topology: cached.topology,
          family: family!,
          subFamily,
          curatedRecord: rec,
        })

        expect(bundle.graph.warnings, `warnings emitted for ${rec.repoIds[0]}`).toEqual([])
        expect(validateModelGraphIR(bundle.graph).ok, `GraphIR invalid for ${rec.repoIds[0]}`).toBe(true)

        const validNodeIds = new Set(bundle.graph.nodes.map(n => n.id))
        const validEdgeIds = new Set(bundle.graph.edges.map(e => e.id))
        const explicitMax = rec.explanationPatches?.find(p => p.op === 'setPacing')?.maxBeats
        const minBeats = typeof explicitMax === 'number' && explicitMax < 5 ? explicitMax : 5
        expect(
          validateStoryboardIR(bundle.storyboard, validNodeIds, validEdgeIds, { minBeats }).ok,
          `StoryboardIR invalid for ${rec.repoIds[0]}`
        ).toBe(true)

        compiledCount++
      }
    }

    expect(compiledCount).toBe(1203)
  }, 30000)
})
