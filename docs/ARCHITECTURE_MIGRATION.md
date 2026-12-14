# Architecture Audit & Phase 1 Migration Blueprint

This document records the concrete baseline audit of **LLMViz Studio** prior to refactoring into the strictly bounded 4-Layer Modular Architecture (`Layer 0: Atomic Traits` -> `Layer 1: 18 Families` -> `Layer 2: Sub-Families` -> `Layer 3: Curated Model Patches`) driven by `src/core/ir/`.

---

## 1. Current Repository Directory Tree (2–3 Levels Deep)

### Frontend (`frontend/src/`)

```text
frontend/src/
├── App.tsx                             # Root router, landing gallery, HF model search, URL param sync
├── main.tsx                            # Client entry point
├── style.css                           # Application & modal stylesheets
├── theme.ts                            # Light/dark theme state + storage sync
├── data/
│   └── curatedModels.ts                # Ungated landing showcase cards (EXAMPLES)
├── shared/
│   ├── api/api.ts                      # HF fetch/cache, generateDiagramSvg(), SVG->PNG export
│   ├── architecture-parsing/           # Shared config helpers
│   ├── model-metadata/types.ts         # Metadata interface definitions
│   └── ui/Icons.tsx                    # Crisp SVG icon components
├── engine/
│   ├── spec.ts                         # ArchSpec parser (~2,134 lines): text, vision, VLM, domain bridge
│   ├── families/                       # 12 native family plugins + traits.json + registry.ts (~1,725 lines total)
│   │   ├── classicAndParallel.ts
│   │   ├── deepseek.ts
│   │   ├── encoders.ts
│   │   ├── gemma.ts
│   │   ├── glmAndKimi.ts
│   │   ├── llama4AndMllama.ts
│   │   ├── mistralAndMixtral.ts
│   │   ├── olmoSmol.ts
│   │   ├── qwen.ts
│   │   ├── ssmAndHybrid.ts
│   │   ├── t5AndSeq2Seq.ts
│   │   └── visionVlm.ts
│   ├── domains/                        # 18-domain classifier + composable engine (~4,900 TS lines + 1 MB JSON)
│   │   ├── catalog.json                # Canonical 18 domain families metadata
│   │   ├── subfamilies/*.json          # 18 JSON files containing all 268 subfamily topologies
│   │   ├── classifier.ts               # Domain classification + SubfamilyEngineIR compiler
│   │   ├── componentLibrary.ts         # 26 component blueprints expanding into animated sub-steps
│   │   ├── composableRenderer.ts       # Composable 2D layout, flow timeline, and walkthrough builder
│   │   ├── subfamilyMetadata.ts
│   │   └── types.ts
│   ├── models/                         # Catalog & per-model layer
│   │   ├── families/*.json             # 18 eager JSON manifests indexing 460+ archKeys & 1,203 repos
│   │   ├── customizers/                # 7 legacy imperative TS arch customizer switches
│   │   ├── custom/<family>/*.ts        # 1,203 pluggable per-model blueprints via import.meta.glob
│   │   └── registry.ts
│   ├── traits/                         # Initial Layer-0 quantitative trait insights (builtins.ts, index.ts)
│   ├── ir/architectureIR.ts            # Unified tower IR for native LLMs/Encoders/VLMs
│   ├── render/                         # SVG primitives, Raschka design tokens, width metrics
│   ├── semantic/                       # Native 2D tree (3,416 lines), layout (2,476 lines), SVG renderer (1,018 lines), flowSimulation (2,517 lines)
│   ├── structural/                     # SafeTensors checkpoint hierarchy discovery & local file reader
│   └── inference/                      # TinyRecall educational demo weights
├── graph/
│   ├── discovery.ts                    # HF repo container/file discovery
│   ├── mapping.ts                      # SafeTensors tensor-to-module pattern mapper
│   ├── tensors.ts                      # Bounded HTTP Range SafeTensors header reader
│   ├── topology.ts                     # Builds ArchGraph nodes/edges
│   ├── layout.ts                       # ELK.js graph layout solver
│   ├── export.ts                       # graphToSvg standalone exporter
│   └── types.ts
└── visualization/
    ├── diagram/                        # DiagramView.tsx (2,553 lines), Scene3DCanvas.tsx, atlas/*, narration
    └── inference/                      # InferenceWalkthrough.tsx, TourStepVisual.tsx, ComponentStepVisuals.tsx
```

### Parity Backend (`backend/app/`)

```text
backend/app/
├── main.py                             # FastAPI parity HTTP server
├── engine/
│   ├── domains.py
│   ├── fetch.py
│   ├── gguf.py
│   ├── render/                         # SVG primitives, tokens, block metrics (Python parity)
│   └── spec.py
└── graph/
    ├── export.py
    ├── graph.py
    ├── mapping.ts -> mapping.py
    ├── tensors.py
    └── topology.py
```

---

## 2. Inventory of Current 18 Families, 268 Sub-Families, and Model Resolution

### Canonical 18 Domain Family IDs (`frontend/src/engine/domains/catalog.json`)

1. `text` — Text & Sequence Language Models
2. `vision` — Computer Vision & Image Generation
3. `video` — Video & Spatiotemporal Models
4. `audio` — Audio, Speech & Music
5. `multimodal` — Multimodal & Vision-Language Systems
6. `spatial_3d` — Spatial 3D, Geometry & Reconstruction
7. `time_series` — Time Series & Temporal Forecasting
8. `graph` — Graph & Geometric Relational Learning
9. `tabular` — Tabular & Structured Data
10. `recommendation` — Recommendation, Retrieval & Ranking
11. `science_physics` — Scientific ML & Physics Operators
12. `bio_omics` — Biology, Proteins, Genomics & Omics
13. `robotics_control` — Robotics, Control & Embodied Policies
14. `world_models` — World Models & Latent Environment Simulators
15. `geospatial` — Geospatial & Earth Observation
16. `medical` — Medical Imaging & Clinical Systems
17. `biosignal` — Physiological Biosignals (ECG / EEG / EMG)
18. `classical_ml` — Classical & Non-Neural Statistical ML *(optional non-neural tier)*

### Sub-Family & Model Resolution Flow Today

- **268 Sub-Families:** Stored in 18 JSON files under `frontend/src/engine/domains/subfamilies/*.json` (`252` declare composable `stages[]`; `18` toggle `usesNativeTransformerRenderer: true` and delegate to native `semantic/tree.ts` + `layout.ts`).
- **Resolution Pipeline (`shared/api/api.ts` -> `engine/spec.ts`):**
  1. `loadCustomModelBlueprint(modelId)` dynamically loads the matching `engine/models/custom/<family>/<org>--<repo>.ts` file via `import.meta.glob` if present.
  2. `resolveArchOrStructural(modelId)` checks local checkpoints, then fetches `config.json` from Hugging Face (throwing immediately on HTTP `401`/`403` for gated/private repos).
  3. On `UnsupportedConfigError` or missing `config.json` (`404`), it falls back to `model_index.json` (Diffusers), `modules.json` (Sentence-Transformers), `adapter_config.json` (PEFT), HF `/api/models/<repo>` metadata (`pipeline_tag`, `library_name`), and bounded HTTP `Range` SafeTensors header inspection (`fetchModelInventory`).
  4. `parseConfig()` runs `classifyDomainArchitecture()` (`classifier.ts`) + `resolveModularArchitecture()` (`models/registry.ts`). If matched to a composable subfamily (and not dual-encoder vision), it emits `SubfamilyEngineIR`; otherwise it runs `parseNativeSpec()` via the 12 native family plugins (`engine/families/*`) and finalizes with `applyCustomBlueprintToSpec()`.

---

## 3. Exact Data Shapes Consumed by Downstream Subsystems

### 3.1 Diagram Layout & Zero-Overlap Reflow Engine
- **Inputs:**
  - Native path: `SemanticNode` tree (`buildSemanticTree`) + `WorkspaceState` (`preset: 1 | 2 | 3`, `expandedIds`, `collapsedIds`, `selectedLayer`, `selectedVisionLayer`, `activeStage`, `selectedNodeId`, `focusedNodeId`).
  - Composable path: `SubfamilyEngineIR` + `SemanticNode` (`buildComposableSemanticTree`) -> `computeComposableDiagramLayout`.
- **Output (`DiagramLayout` in `frontend/src/engine/semantic/types.ts`):**
  - Canvas box: `{ width, height, viewBox, modality }`
  - Positioned nodes: `rootNodes: LayoutedNode[]` (`x, y, width, height, cx, topY, bottomY, leftX, rightX, isExpanded, children`) and `allNodes: Map<string, LayoutedNode>`
  - Orthogonal wiring: `residualRails`, `skipRails`, `spineEdges`, `internalEdges`, `residualAddNodes`, `externalIO`, `sidePills`
  - Progressive disclosure containers: `magnifiedInsets: MagnifiedInset[]`, `outerContainer`, `repeatedBlockContainer`, `visionOuterContainer`, `encoderOuterContainer`, `structuralContainers`
  - Margin annotations: `callouts: { x, y, lines: [string, string][][], targetX, targetY, align? }[]`

### 3.2 Preset 1 (Overview), Preset 2 (Module Detail), and Preset 3 (Deep Operations)
- Controlled by `DetailPreset = 1 | 2 | 3` in `WorkspaceState`:
  - **Preset 1 (Overview):** High-level flow stages with unfolded core block inner structure (`norm -> hero attn/conv -> (+) -> cross_attn -> ffn -> (+)`), collapsed sub-insets.
  - **Preset 2 (Module Detail):** Auto-expands up to 3 core stages into side `magnifiedInsets` (`q/k/v/o` or `gate/up/down` or top-3 `subModules`) and opens rich flow steps in 3D Atlas & Live Explanation.
  - **Preset 3 (Deep Operations):** Expands all expandable modules + up to 10 verified SafeTensors tensor leaf nodes inside insets and 3D Atlas blocks.

### 3.3 Focus Mode & Weight Inspector
- **Focus Mode (`WorkspaceState.focusedNodeId`):**
  - When non-null in `DiagramView.tsx`, triggers isolated subgraph rendering (`layout.ts` / `computeComposableFocusLayout`), auto-fits zoom via `fit()`, and swaps top breadcrumbs (`focusCrumbLayerLabel`).
- **Weight Inspector (right panel in `DiagramView.tsx`):**
  - Consumes `ArchSpec` (scalars: `hidden_size`, `num_layers`, `attention`, `moe`, `kv_cache_per_token_bytes`, `domainClassification`, `customArch`, `atomicTraits`) and `selectedNode: LayoutedNode` (`tensors: TensorRef[]`, `verified_params`, `param_source`, `formula`, `evidence`).

### 3.4 Four-Mode SVG/PNG Exporter
- Exposed in `DiagramView.tsx` (`handleExportWorkspace` & `handlePresetDownload`) and `shared/api/api.ts` (`generateDiagramSvg`):
  - **4 Preset Modes:** `'workspace'` (active current arrangement, including zoomed Focus Mode / custom expansions), `'preset1'` (Overview), `'preset2'` (Modules), and `'preset3'` (Deep) — each downloadable as vector **SVG** (`renderSemanticDiagram(..., { interactive: false })`) or 2x high-resolution **PNG** (`svgToPngBlob`).
  - Standalone graph export in `frontend/src/graph/export.ts` (`graphToSvg`) consumes `ArchGraph` + ELK `layoutGraph`.

### 3.5 Live Explanation System (`InferenceWalkthrough.tsx` + `Scene3DCanvas.tsx`)
Consumes **two parallel timeline models** compiled separately:
1. **`FlowStage` (`frontend/src/engine/semantic/flowSimulation.ts`) + `StageNarration` (`scene3dNarration.ts`):**
   - Controls 3D tensor highlight (`targetNodeIds`), attention mask heatmaps (`FlowAttentionMatrix`), MoE routing visuals (`FlowMoeRouting`), animated 3D particles (`AtlasLayout.flows`), and rich narration (`chapter, headline, body[], legend[], analogy`).
   - Composable models use `RichFlowStepMeta` attached inside `buildComposableFlowTimeline()`.
2. **`WalkthroughStep` (`frontend/src/engine/semantic/walkthroughSteps.ts`):**
   - Controls the 2D **Step cards** view in `InferenceWalkthrough.tsx` (`id, phase, title, nodeId, component, summary, formula, inputShape, outputShape, pills[], tensors[], flopsPerToken, kvCacheBytesPerToken, maskMode, previewMatrix`).

---

## 4. Concrete Duplicated Mechanisms & Structural Coupling Observed

| Duplicated / Coupled Area | Where It Currently Exists | Why It Breaks Modularity | Target Layer in Refactor |
| --- | --- | --- | --- |
| **Attention variants (`MHA`, `GQA`, `MQA`, `MLA`, `Sliding`, `DeltaNet`)** | Reimplemented independently across `semantic/tree.ts` (3,416 lines), `semantic/layout.ts` (2,476 lines), `semantic/flowSimulation.ts` (2,517 lines), `walkthroughSteps.ts` (677 lines), `scene3dNarration.ts`, and `domains/componentLibrary.ts` (1,640 lines) | Adding a new attention mechanism requires touching 5–6 large switch/branch chains | `Layer 0: AtomicTrait` (`attn.*`) emitting subgraph + metrics + beats |
| **FFN & MoE mechanisms (`SwiGLU`, `GeGLU`, `Classic MLP`, `Sparse MoE`, `Shared+Routed MoE`)** | Duplicated across `tree.ts`, `layout.ts`, `atlas/parts/mlp.ts`, `flowSimulation.ts`, `walkthroughSteps.ts`, `composableRenderer.ts` | Metric formulas and child nodes drift out of sync | `Layer 0: AtomicTrait` (`ffn.*`) |
| **Norm & Positional logic (`RMSNorm`, `LayerNorm`, `4-Norm Sandwich`, `QK-Norm`, `RoPE`, `3D RoPE`, `NoPE`)** | Spread across `families/traits.json`, `families/*.ts`, `tree.ts`, `layout.ts`, `atlas/parts/norm.ts` | Per-layer schedule checks duplicated per viewer mode | `Layer 0` (`norm.*`, `pos.*`) + `LayerBlockVariant` on `ModelGraphIR` |
| **Dual IR & Dual Timeline (`ArchitectureIR` + `SubfamilyEngineIR`, `FlowStage` + `WalkthroughStep`)** | Native path uses `ArchSpec -> tree.ts` while domain path uses `SubfamilyEngineIR -> composableRenderer.ts`; `FlowStage` and `WalkthroughStep` build overlapping narratives | Forces double implementation of explanations & SafeTensors matching | Single `ModelGraphIR` + `StoryboardIR` (`src/core/ir/`) |
| **Eager Catalog Loading (`models/registry.ts` + `domains/classifier.ts`)** | Static imports of all 18 `models/families/*.json` (172 KB) + all 18 `domains/subfamilies/*.json` (1.03 MB raw) + eager `customizers/` | Ships unused subfamily data in upfront JS chunks | Lazy O(1) index + dynamic `import()` per family/sub-family |
| **SafeTensors pattern matching across native vs composable** | `graph/mapping.ts` + `families/*` `tensorRules` vs `tensorPatterns` inside `subfamilies/*.json` | Same projection names (`q_proj`, `kv_a_proj_with_mqa`, `gate_up_proj`) defined twice | Centralized `safeTensorPatterns` per Layer 0 `AtomicTrait` |

---

## 5. Production Bundle Baseline (`npm --prefix frontend run build`)

Measured right after `vite build` (`1,366` transformed modules, `3.36s`):

| Chunk (`dist/assets/*.js`) | Minified Size | Gzip Size | Notes |
| --- | --- | --- | --- |
| `vendor-three-*.js` | `572.33 kB` | `143.84 kB` | Three.js WebGL2 vendor chunk |
| `index-*.js` | `496.54 kB` | `139.13 kB` | Main app + `spec.ts` + native `tree/layout/render` + eager `models/families/*.json` |
| `custom-models-vision-a-*.js` | `387.48 kB` | `41.69 kB` | Lazy split chunk for Vision custom models |
| `engine-domains-subfamilies-b-*.js` | `361.29 kB` | `99.71 kB` | Eager subfamily JSON chunk B (`s–z`) |
| `engine-domains-subfamilies-a-*.js` | `333.05 kB` | `97.85 kB` | Eager subfamily JSON chunk A (`a–r`) |
| `custom-models-vision-b-*.js` | `308.83 kB` | `34.47 kB` | Lazy split chunk for Vision custom models |
| `custom-models-text-a-*.js` | `300.56 kB` | `31.50 kB` | Lazy split chunk for Text custom models (`0–g`) |
| `custom-models-text-b-*.js` | `291.64 kB` | `29.92 kB` | Lazy split chunk for Text custom models (`h–p`) |
| `engine-domains-*.js` | `262.47 kB` | `76.26 kB` | `classifier.ts` + `componentLibrary.ts` + `composableRenderer.ts` |
| `custom-models-multimodal-b-*.js` | `233.63 kB` | `26.98 kB` | Lazy split chunk for Multimodal custom models |
| `custom-models-video-*.js` | `232.29 kB` | `17.85 kB` | Lazy split chunk for Video custom models |
| `custom-models-text-c-*.js` | `226.15 kB` | `23.60 kB` | Lazy split chunk for Text custom models (`q–z`) |
| `custom-models-audio-b-*.js` | `221.45 kB` | `23.15 kB` | Lazy split chunk for Audio custom models |
| `custom-models-audio-a-*.js` | `211.66 kB` | `22.77 kB` | Lazy split chunk for Audio custom models |
| `custom-models-core-*.js` | `161.50 kB` | `20.33 kB` | Dynamic import map across 1,203 custom files |
| `Scene3DCanvas-*.js` | `154.72 kB` | `53.07 kB` | Three.js React viewport & shaders |
| `custom-models-multimodal-a-*.js` | `146.81 kB` | `16.12 kB` | Lazy split chunk for Multimodal custom models |
| `vendor-react-*.js` | `141.80 kB` | `45.42 kB` | React runtime |
| Remaining domain & UI chunks (`11` chunks) | `3.40 – 120.43 kB` | `1.39 – 23.86 kB` | `InferenceWalkthrough`, `scene3dNarration`, remaining custom shards |

All chunks are currently under the CI `750 kB` ceiling (`pre_pr_check.sh`), with `index-*.js` (`496.54 kB`) and the two eager `engine-domains-subfamilies-*.js` chunks (`694.34 kB` combined) being the primary targets for lazy code-splitting in Phase 3.

---

## 6. Post-Phase-7 Modular Architecture Summary (Current State)

The refactor into the 4-Layer SafeTensors-First Modular Engine with sparse Layer-3 flagship overrides is complete:

- **Layer 0 (`frontend/src/traits/`):** **66 Atomic Traits** across `attention`, `ssm_hybrid`, `ffn`, `norm`, `position`, `heads`, `multimodal`, `vision_video`, `audio_signal`, `graph_spatial`, and `structured_science`. Every trait owns self-claiming SafeTensors regexes, quantitative dimension/insight extraction (`NaN`-free across keys-only and shaped modes), Presets `1/2/3`, importance weights (`1 | 2 | 3`), and contrastive `StoryboardIR` beat narrators.
- **Layer 1 (`frontend/src/families/`):** **18 Domain Family Blueprints** driving macro graph scaffolding and multi-component orchestration (`model_index.json` / `modules.json`).
- **Layer 2 (`frontend/src/subfamilies/`):** **268 declarative `SubFamilyRecipe` manifests** across 18 lazy-loaded domain directories + `86.00 kB` compiled matcher index (`subfamily-index-*.js`, `20.30 kB` gzip) generated by [scripts/build_subfamily_index.ts](../scripts/build_subfamily_index.ts). Any arbitrary Hugging Face checkpoint resolves live on Day-0 directly through these 268 sub-families (`curationLevel: "subfamily"`).
- **Layer 3 (`frontend/src/catalog/`):** **Sparse Flagship Overrides** only — pruned all 53 bulk metadata-stub pack files (`1,203` generated stubs / `40,065` lines) down to **9 hand-crafted flagship overrides (`18` repo mappings)** under [frontend/src/catalog/overrides/](../frontend/src/catalog/overrides) + compact `4.36 kB` (`1.60 kB` gzip) `catalog-index-*.js` generated by [scripts/build_catalog_index.ts](../scripts/build_catalog_index.ts) and lightweight [featured.ts](../frontend/src/catalog/featured.ts) landing quick-picks. Every override is enforced by the No-Empty-Stubs CI gate ([curated-overrides.test.ts](../frontend/src/core/__tests__/curated-overrides.test.ts)).
- **Unified IR & Dual-View Live Explanation (`frontend/src/core/explainer/`):** One compiled `StoryboardIR` drives both 2D `WalkthroughStep[]` cards and 3D `FlowStage[]` / `StageNarration[]` playback via [adapter.ts](../frontend/src/renderer/adapter.ts), with bounded `UnsupportedModelState` for out-of-catalog architectures.
- **Legacy Cleanup:** Deleted superseded `engine/domains/subfamilies/*.json` (`694 kB`), `engine/domains/classifier.ts`, `componentLibrary.ts`, `composableRenderer.ts`, `subfamilyMetadata.ts`, `engine/models/` (`families/*.json`, `custom/`, `customizers/`, `registry.ts`), `engine/traits/`, `catalog/packs/` (53 bulk pack files), `flowSimulation.ts`, `walkthroughSteps.ts`, `scene3dNarration.ts`, and obsolete internal tests.

### Bundle Metrics (Before -> Phase 7 Final)

| Metric | Phase 1 Baseline | Post-Phase-7 (`vite build`) |
| --- | --- | --- |
| Transformed modules | `1,366` modules | `186` modules |
| Eager domain/subfamily chunks | `694.34 kB` (`subfamilies-a/b`) + `262.47 kB` (`engine-domains`) | **Removed (`0 kB`)** -> replaced by `86.00 kB` `subfamily-index` (`20.30 kB` gzip) |
| Catalog / model lookup overhead | Eager `172 kB` JSONs + `2.2 MB` across `custom-models-*` (`84.98 kB` in Phase 6) | `4.36 kB` `catalog-index` (`1.60 kB` gzip) across `9` sparse flagship overrides |
| Core modular compiler + 66 traits + 18 families | N/A | `172.07 kB` `modular-core-engine` (`51.62 kB` gzip) |
| Main entry (`index-*.js`) | `496.54 kB` (`139.13 kB` gzip) | `473.19 kB` (`134.20 kB` gzip) |
| Largest chunk (`vendor-three`) | `572.33 kB` (`143.84 kB` gzip) | `572.33 kB` (`143.84 kB` gzip) |
| `dist/index.html` preloads + entry JS | `vendor-react`, `engine-domains`, `index` | `877.42 kB` (`253.14 kB` gzip) across `index`, `vendor-react`, `catalog-index`, `subfamily-index`, `modular-core-engine` |

