import type { CustomModelBlueprint, CustomModelBlueprintInput } from './types'

export function sanitizeRepoSlug(repoId: string): string {
  return repoId.replace(/[^A-Za-z0-9._-]+/g, '--').replace(/^--|--$/g, '')
}

/**
 * Layer-3 factory helper for defining a bespoke Hugging Face model file cleanly.
 * Automatically normalizes slug identity and binds Layer-1 family + Layer-2 subfamily inheritance.
 */
export function defineCustomModel(input: CustomModelBlueprintInput): CustomModelBlueprint {
  return {
    ...input,
    isCustomModelFile: true,
    slug: sanitizeRepoSlug(input.repoId),
  }
}
