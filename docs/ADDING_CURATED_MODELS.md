# Adding Flagship Model Overrides to LLMViz Studio

LLMViz Studio uses a **4-Layer SafeTensors-First Modular Engine**:

1. **Layer 0 (`frontend/src/traits/`):** 66 reusable **Atomic Traits** defining SafeTensors regexes, shape/insight math, Presets `1/2/3` subgraphs, and contrastive Live Explanation beats.
2. **Layer 1 (`frontend/src/families/`):** 18 Domain Family blueprints.
3. **Layer 2 (`frontend/src/subfamilies/`):** 268 declarative `SubFamilyRecipe` manifests resolving **any** Hugging Face checkpoint dynamically on Day-0 directly from its SafeTensors topology (`curationLevel: "subfamily"`).
4. **Layer 3 (`frontend/src/catalog/overrides/`):** **Sparse Flagship Overrides** ONLY (`~20–50` lines per file, **zero JSX/SVG/React/Three.js imports**). Any new Hugging Face model already resolves seamlessly through Layer 2 without needing a file in `catalog/`—add a file in `overrides/` **only** when a checkpoint needs:
   - Non-weight runtime mechanics that `model.safetensors.index.json` cannot reveal (`top_k` routing, logit soft-capping, sliding/global cadence, aux-loss-free bias balancing, decoupled head dimensions), OR
   - Custom editorial Live Explanation beats (`explanationPatches`).

Landing page quick-picks and search hints are maintained separately in [frontend/src/catalog/featured.ts](../frontend/src/catalog/featured.ts) (`FEATURED_EXAMPLES`).

---

## 1. Quick Start: Scaffold an Override From Hugging Face

Run the one-command scaffolder to inspect a Hugging Face repo's `model.safetensors.index.json` (or `model.safetensors` / `model_index.json`), verify sub-family matching and tensor coverage, list available `nodeIds` and `beatIds`, and create `frontend/src/catalog/overrides/<slug>.ts`:

```bash
npm --prefix frontend run new:model -- <hf-org/model-name> --dry-run
```

Optionally force a target sub-family before writing the override file:

```bash
npm --prefix frontend run new:model -- <hf-org/model-name> --subfamily text.causal_moe
```

---

## 2. Sparse Override File Format (`frontend/src/catalog/overrides/<slug>.ts`)

Use `defineModelOverride(...)` from [frontend/src/catalog/types.ts](../frontend/src/catalog/types.ts):

```ts
import { defineModelOverride } from '../types'

export default defineModelOverride({
  repoIds: ['org/My-New-Model-7B'],
  displayName: 'My New Model 7B',
  extendsSubFamily: 'text.causal_moe',
  releaseYear: 2026,
  curatedSummary: 'Sparse 128-expert MoE with Top-8 routing and per-head QK-Norm.',
  verifiedSpecs: { priority: 'P1', experts: 128, topK: 8 },
  graphPatches: [
    {
      op: 'annotateNode',
      targetNodeId: 'v0.attention',
      badge: 'QK-Norm + GQA',
      tooltip: 'Per-head RMSNorm stabilizes BF16 logits before RoPE.',
    },
  ],
  explanationPatches: [
    {
      op: 'injectBeatAfter',
      anchorBeatId: 'macro.intro',
      beat: {
        id: 'curated.my_highlight',
        title: 'Signature Architecture Choice',
        preset: 2,
        focusNodeIds: ['v0.attention'],
        narration: 'Detailed quantitative insight derived directly from SafeTensors shapes.',
        insightCallout: 'Why this matters compared to standard GQA.',
        importance: 3,
      },
    },
  ],
})
```

### Strict No-Empty-Stubs & Layer Separation Rules
- **No Empty Metadata Stubs:** Every file under `frontend/src/catalog/overrides/` MUST provide at least one genuine non-boilerplate entry in `graphPatches` or `explanationPatches` (enforced by [curated-overrides.test.ts](../frontend/src/core/__tests__/curated-overrides.test.ts)). Plain metadata-only files fail CI.
- **No Raw UI Code in Layer 3:** Never import React, SVG, JSX, or Three.js inside `overrides/*.ts`.
- **Promote Novel Mechanisms to Layer 0:** If a checkpoint introduces a genuinely new computational primitive not in [frontend/src/traits/](../frontend/src/traits), add an `AtomicTrait` there and attach/swap it via `swapTrait` / `attachTrait` instead of hardcoding model-specific geometry.
- **No Duplicate `repoIds`:** Every `repoId` across `overrides/*.ts` must be unique (case-insensitive).

---

## 3. Rebuild Indexes & Verify Before Committing

Regenerate the sparse `< 5 kB` catalog override index (`prebuild`) and run the full test & quality gates:

```bash
npm --prefix frontend run prebuild
npm --prefix frontend run typecheck
npm --prefix frontend test
bash scripts/pre_pr_check.sh --all
python3 scripts/test_detailed_subfamilies.py --all
```

Every override is automatically verified by:
- [curated-overrides.test.ts](../frontend/src/core/__tests__/curated-overrides.test.ts) (`extendsSubFamily`, zero duplicate `repoIds`, strict No-Empty-Stubs check, valid `graphPatches` & `explanationPatches` in both keys-only and shaped modes).
- [architecture-boundaries.test.ts](../frontend/src/core/__tests__/architecture-boundaries.test.ts) (strict Layer separation and bounded `UnsupportedModelState`).
