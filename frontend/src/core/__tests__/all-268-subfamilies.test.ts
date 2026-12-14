import { describe, expect, it } from 'vitest'
import { getFamilyBlueprint } from '../../families'
import { loadSubFamilyDomain, SUBFAMILY_MATCH_INDEX } from '../../subfamilies'
import { adaptModelGraphIR } from '../../renderer'
import { compileModelFromManifest } from '../compiler'
import { validateModelGraphIR, validateStoryboardIR } from '../ir'
import { parseTensorTopology } from '../safetensors'
import { synthesizeManifestForRecipe } from './manifestSynth'

describe('Phase 6 Matrix Gate: All 268 Sub-Families (Keys-Only + Shaped)', () => {
  it('compiles every single one of all 268 sub-families across 18 domains into valid ModelGraphIR, StoryboardIR (>=5 beats), and 2D/3D layout', async () => {
    expect(SUBFAMILY_MATCH_INDEX.length).toBe(268)
    const domains = Array.from(new Set(SUBFAMILY_MATCH_INDEX.map(e => e.familyId)))
    expect(domains.length).toBe(18)

    let totalVerified = 0
    for (const domainId of domains) {
      const family = getFamilyBlueprint(domainId)
      expect(family, `missing family blueprint for '${domainId}'`).toBeDefined()
      const recipes = await loadSubFamilyDomain(domainId)

      for (const recipe of recipes) {
        for (const shaped of [false, true]) {
          const manifest = synthesizeManifestForRecipe(recipe, { shaped })
          const topology = parseTensorTopology(manifest, recipe.tensorMatch.layerPrefixPatterns ?? [])
          const bundle = compileModelFromManifest({
            modelId: manifest.modelId ?? recipe.id,
            displayName: recipe.displayName,
            manifest,
            topology,
            family: family!,
            subFamily: recipe,
          })

          const validNodeIds = new Set(bundle.graph.nodes.map(n => n.id))
          const validEdgeIds = new Set(bundle.graph.edges.map(e => e.id))

          const gRes = validateModelGraphIR(bundle.graph)
          expect(gRes.ok, `GraphIR invalid for ${recipe.id} (shaped=${shaped}): ${gRes.errors.join('; ')}`).toBe(true)

          const sbRes = validateStoryboardIR(bundle.storyboard, validNodeIds, validEdgeIds, { minBeats: 5 })
          expect(sbRes.ok, `StoryboardIR invalid for ${recipe.id} (shaped=${shaped}): ${sbRes.errors.join('; ')}`).toBe(true)
          expect(bundle.storyboard.beats.length).toBeGreaterThanOrEqual(5)

          const adapted = adaptModelGraphIR({
            graph: bundle.graph,
            storyboard: bundle.storyboard,
            topology,
            manifest,
          })
          const layout = adapted.computeLayout({ preset: 2 })
          expect(layout.rootNodes.length, `empty layout for ${recipe.id}`).toBeGreaterThan(0)
          expect(adapted.flowStages.length).toBe(bundle.storyboard.beats.length)
        }
        totalVerified++
      }
    }

    expect(totalVerified).toBe(268)
  }, 30000)
})
