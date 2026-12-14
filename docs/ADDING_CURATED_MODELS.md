# Adding Curated Models to LLMViz Studio

LLMViz Studio uses a **4-Layer SafeTensors-First Modular Engine**:

1. **Layer 0 (`frontend/src/traits/`):** 66 reusable **Atomic Traits** defining SafeTensors regexes, shape/insight math, Presets `1/2/3` subgraphs, and contrastive Live Explanation beats.
2. **Layer 1 (`frontend/src/families/`):** 18 Domain Family blueprints.
3. **Layer 2 (`frontend/src/subfamilies/`):** 268 declarative `SubFamilyRecipe` manifests.
4. **Layer 3 (`frontend/src/catalog/packs/<domain>/`):** Thin `CuratedModelRecord` entries (`15–45` lines, **zero JSX/SVG/React/Three.js imports**) extending a sub-family via declarative `graphPatches` and `explanationPatches`.

---

## 1. Quick Start: Scaffold From Hugging Face

Run the one-command scaffolder to inspect a Hugging Face repo's `model.safetensors.index.json` (or `model.safetensors` / `model_index.json`), match the closest sub-family, verify tensor coverage, and generate a thin starter entry:

```bash
npm --prefix frontend run new:model -- <hf-org/model-name> --dry-run
```

Optionally override the target sub-family:

```bash
npm --prefix frontend run new:model -- <hf-org/model-name> --subfamily text.causal_moe
```

---

## 2. Manual Entry Format (`frontend/src/catalog/packs/<domain>/pack-XX.pack.ts`)

Add an entry to the appropriate family pack using `defineModelPack([...])`:

```ts
{
  repoIds: ['org/My-New-Model-7B'],
  displayName: 'My New Model 7B',
  extendsSubFamily: 'text.causal_moe',
  releaseYear: 2026,
  curatedSummary: 'Sparse 128-expert MoE with QK-Norm and GQA 32/8 heads.',
  verifiedSpecs: { priority: 'P1', experts: 128, topK: 8 },
  graphPatches: [
    {
      op: 'annotateNode',
      targetNodeId: 'slot.attention',
      badge: 'QK-Norm + GQA',
      tooltip: 'Per-head RMSNorm stabilizes BF16 logits before RoPE.',
    },
  ],
  explanationPatches: [
    {
      op: 'injectBeatAfter',
      anchorBeatId: 'macro.overview',
      beat: {
        id: 'curated.my_highlight',
        title: 'Signature Architecture Choice',
        preset: 2,
        focusNodeIds: ['slot.attention'],
        narration: 'Detailed quantitative insight derived directly from SafeTensors shapes.',
        insightCallout: 'Why this matters compared to standard GQA.',
        importance: 3,
      },
    },
  ],
}
```

### Strict Rules
- **No Raw UI Code in Layer 3:** Never import React, SVG, JSX, or Three.js inside `packs/**/*.pack.ts`.
- **Promote Novel Mechanisms to Layer 0:** If the checkpoint introduces a genuinely new computational primitive not in [frontend/src/traits/](../frontend/src/traits), add a new `AtomicTrait` there and attach/swap it via `swapTrait` / `attachTrait` instead of hardcoding model-specific geometry.
- **No Duplicate `repoIds`:** Every `repoId` across all 53 packs must be unique (case-insensitive).

---

## 3. Rebuild Indexes & Verify Before Committing

Regenerate the O(1) indexes automatically via `prebuild` and run the full catalog & boundary checks:

```bash
npm --prefix frontend run prebuild
npm --prefix frontend run typecheck
npm --prefix frontend test
bash scripts/pre_pr_check.sh --all
python3 scripts/test_detailed_subfamilies.py --all
```

Every pack entry is automatically verified by:
- [all-1203-catalog.test.ts](../frontend/src/core/__tests__/all-1203-catalog.test.ts) (`extendsSubFamily`, zero duplicate `repoIds`, valid `graphPatches` & `explanationPatches`, `>= 5` valid `StoryboardIR` beats).
- [architecture-boundaries.test.ts](../frontend/src/core/__tests__/architecture-boundaries.test.ts) (strict Layer separation and bounded `UnsupportedModelState`).
