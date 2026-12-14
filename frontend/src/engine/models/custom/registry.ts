/**
 * Pluggable Auto-Discovery Registry for all Layer-3 Custom Model files under `engine/models/custom/<family>/*.ts`.
 * Dropping a new `<org>--<repo>.ts` file into any domain subdirectory automatically wires it into
 * 2D diagrams, 3D Tensor Atlas, and Watch Live Explanation without touching core engine files.
 */
import type { CustomModelBlueprint } from './types'

type LoaderFn = () => Promise<{ default: CustomModelBlueprint } | Record<string, any>>

// Lazy glob auto-discovery across all domain folders (Vite bundles cleanly per domain chunk via manualChunks)
let CUSTOM_MODULES: Record<string, LoaderFn> = {}
try {
  CUSTOM_MODULES = import.meta.glob('./*/*.ts') as Record<string, LoaderFn>
} catch {
  CUSTOM_MODULES = {}
}

const syncRegistry = new Map<string, CustomModelBlueprint>()
const repoToGlobPath = new Map<string, string>()
const slugToGlobPath = new Map<string, string>()

for (const modPath of Object.keys(CUSTOM_MODULES)) {
  const fileName = modPath.split('/').pop()?.replace(/\.ts$/, '') ?? ''
  if (fileName) {
    slugToGlobPath.set(fileName.toLowerCase(), modPath)
  }
}

function normalizeSlugKey(repoId: string): string {
  return repoId.trim().replace(/\//g, '--').replace(/[^A-Za-z0-9._-]+/g, '--').toLowerCase()
}

export function registerCustomModel(bp: CustomModelBlueprint): void {
  syncRegistry.set(bp.repoId.toLowerCase(), bp)
}

export function registerCustomModels(list: CustomModelBlueprint[]): void {
  for (const bp of list) registerCustomModel(bp)
}

export function getCustomModelBlueprint(repoId: string): CustomModelBlueprint | null {
  if (!repoId) return null
  return syncRegistry.get(repoId.toLowerCase()) ?? null
}

export function listDiscoveredCustomModelSlugs(): string[] {
  return Array.from(slugToGlobPath.keys())
}

export function listLoadedCustomModels(): CustomModelBlueprint[] {
  return Array.from(syncRegistry.values())
}

export async function loadCustomModelBlueprint(repoId: string): Promise<CustomModelBlueprint | null> {
  if (!repoId) return null
  const low = repoId.toLowerCase()
  const cached = syncRegistry.get(low)
  if (cached) return cached

  const slug = normalizeSlugKey(repoId)
  const modPath = repoToGlobPath.get(low) ?? slugToGlobPath.get(slug)
  if (!modPath || !CUSTOM_MODULES[modPath]) {
    return null
  }

  try {
    const mod = await CUSTOM_MODULES[modPath]()
    const bp = (mod.default ?? Object.values(mod)[0]) as CustomModelBlueprint | undefined
    if (bp && bp.repoId) {
      syncRegistry.set(bp.repoId.toLowerCase(), bp)
      repoToGlobPath.set(bp.repoId.toLowerCase(), modPath)
      return bp
    }
  } catch {
    return null
  }
  return null
}

export async function loadAllCustomModels(): Promise<CustomModelBlueprint[]> {
  const entries = Object.entries(CUSTOM_MODULES)
  await Promise.all(
    entries.map(async ([pathKey, loader]) => {
      try {
        const mod = await loader()
        const bp = (mod.default ?? Object.values(mod)[0]) as CustomModelBlueprint | undefined
        if (bp && bp.repoId) {
          syncRegistry.set(bp.repoId.toLowerCase(), bp)
          repoToGlobPath.set(bp.repoId.toLowerCase(), pathKey)
        }
      } catch {
        // skip unreadable module
      }
    })
  )
  return listLoadedCustomModels()
}
