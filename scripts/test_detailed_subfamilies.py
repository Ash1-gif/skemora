#!/usr/bin/env python3
"""Strict automated quality-gate test across all 268 subfamilies in docs/DETAILED_SUBFAMILY_CHECKLIST.md.

Verifies every target subfamily across BOTH:
1. Python backend domain classification (`backend/app/engine/domains.py` + `domain_signatures.json`)
2. Live TypeScript modular SafeTensors engine (`compileModelFromManifest` -> `compileStoryboard` ->
   `validateStoryboardIR` -> `adaptModelGraphIR` -> 2D SVG, walkthroughSteps, flowStages, stageNarrations).

Usage:
  python3 scripts/test_detailed_subfamilies.py            # Verify `[x]` checked subfamilies + 268 parity
  python3 scripts/test_detailed_subfamilies.py --all        # Run strict check across all 268 subfamilies
"""

from __future__ import annotations

import argparse
import json
import pathlib
import re
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "backend"))

from app.engine.domains import CATALOG, classify_domain_architecture  # noqa: E402


def load_checklist() -> tuple[list[str], list[str], int]:
    path = ROOT / "docs" / "DETAILED_SUBFAMILY_CHECKLIST.md"
    txt = path.read_text(encoding="utf-8")
    row_re = re.compile(r"^\|\s*`\[([ x])\]`\s*\|\s*`P\d`\s*\|\s*`([a-z0-9_]+\.[a-z0-9_]+)`\s*\|", re.MULTILINE)
    checked: list[str] = []
    pending: list[str] = []
    for st, sid in row_re.findall(txt):
        if st == "x":
            checked.append(sid)
        else:
            pending.append(sid)
    return checked, pending, len(checked) + len(pending)


def load_catalog() -> dict[str, dict]:
    return {entry["id"]: entry for entry in (CATALOG.get("subfamilies") or [])}


def synth_py_config(entry: dict) -> dict:
    cfg: dict = {"hidden_size": 768, "num_hidden_layers": 12, "num_attention_heads": 12}
    if entry.get("diffusersClasses"):
        cfg["_class_name"] = entry["diffusersClasses"][0]
    elif entry.get("modelTypes"):
        cfg["model_type"] = entry["modelTypes"][0]
    elif entry.get("architectures"):
        cfg["architectures"] = [entry["architectures"][0]]
        cfg["model_type"] = entry["id"].split(".")[1]
    else:
        cfg["model_type"] = entry["id"].split(".")[1]
    for k in entry.get("configKeys") or []:
        cfg[k] = ["sliding_attention", "full_attention"] if k == "layer_types" else 8
    return cfg


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify modular SafeTensors quality across subfamilies.")
    parser.add_argument("--all", action="store_true", help="Check all 268 subfamilies regardless of [x] status.")
    args = parser.parse_args()

    checked, pending, total_rows = load_checklist()
    catalog = load_catalog()
    if len(catalog) != 268 or total_rows != 268:
        print(f"FAIL: catalog={len(catalog)}, checklist_rows={total_rows} (expected 268)")
        return 1

    target_ids = sorted(catalog.keys()) if args.all else checked
    if not target_ids:
        print("OK: 0 subfamilies checked so far; catalog/checklist aligned (268 rows).")
        return 0

    # 1. Python classifier parity check
    py_failures: list[str] = []
    for sid in target_ids:
        entry = catalog.get(sid)
        if not entry:
            py_failures.append(f"{sid}: missing from domain_signatures catalog")
            continue
        cfg = synth_py_config(entry)
        py_cls, _, _ = classify_domain_architecture(raw_cfg=cfg, model_id=f"test/{sid}")
        if py_cls.subfamilyId != sid:
            py_failures.append(f"{sid}: Python classified as {py_cls.subfamilyId}")

    if py_failures:
        print("PYTHON CLASSIFICATION FAILURES:")
        for msg in py_failures:
            print(" ", msg)
        return 1

    # 2. Live TypeScript Modular SafeTensors Engine verification via esbuild + node
    domain_dirs = sorted(
        p.name for p in (ROOT / "frontend" / "src" / "subfamilies").iterdir() if p.is_dir()
    )
    imports = "\n".join(
        f"import * as mod_{d} from '{(ROOT / 'frontend/src/subfamilies' / d / 'recipes').as_posix()}'"
        for d in domain_dirs
    )
    spreads = "\n".join(
        f"  ...((Object.values(mod_{d}).find(Array.isArray) || []) as any[]),"
        for d in domain_dirs
    )

    ts_driver = f"""
import fs from 'node:fs'
import {{ validateModelGraphIR, validateStoryboardIR }} from '{(ROOT / "frontend/src/core/ir").as_posix()}'
import {{ compileModelFromManifest }} from '{(ROOT / "frontend/src/core/compiler").as_posix()}'
import {{ parseTensorTopology }} from '{(ROOT / "frontend/src/core/safetensors").as_posix()}'
import {{ getFamilyBlueprint }} from '{(ROOT / "frontend/src/families").as_posix()}'
import {{ adaptModelGraphIR }} from '{(ROOT / "frontend/src/renderer").as_posix()}'
import {{ synthesizeManifestForRecipe }} from '{(ROOT / "frontend/src/core/__tests__/manifestSynth").as_posix()}'
{imports}

const ALL_RECIPES = [
{spreads}
]
const BY_ID = new Map(ALL_RECIPES.map(r => [r.id, r]))
const targetIds: string[] = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
const errors: string[] = []
let passed = 0

if (BY_ID.size !== 268) {{
  errors.push(`Recipe count mismatch: got ${{BY_ID.size}}, expected 268`)
}}

for (const id of targetIds) {{
  const recipe = BY_ID.get(id)
  if (!recipe) {{
    errors.push(`${{id}}: missing from src/subfamilies/*/recipes.ts`)
    continue
  }}
  const family = getFamilyBlueprint(recipe.familyId)
  if (!family) {{
    errors.push(`${{id}}: missing family blueprint ${{recipe.familyId}}`)
    continue
  }}
  let subOk = true
  for (const shaped of [false, true]) {{
    const mode = shaped ? 'shaped' : 'keys-only'
    try {{
      const manifest = synthesizeManifestForRecipe(recipe, {{ shaped }})
      const topology = parseTensorTopology(manifest, recipe.tensorMatch.layerPrefixPatterns ?? [])
      const {{ graph, storyboard }} = compileModelFromManifest({{
        modelId: manifest.modelId ?? recipe.id,
        displayName: recipe.displayName,
        manifest,
        topology,
        family,
        subFamily: recipe,
      }})
      const validNodeIds = new Set(graph.nodes.map(n => n.id))
      const validEdgeIds = new Set(graph.edges.map(e => e.id))
      const gCheck = validateModelGraphIR(graph)
      if (!gCheck.ok) {{
        errors.push(`${{id}} (${{mode}}): invalid ModelGraphIR: ${{gCheck.errors.slice(0, 2).join('; ')}}`)
        subOk = false
        continue
      }}
      const sCheck = validateStoryboardIR(storyboard, validNodeIds, validEdgeIds, {{ minBeats: 5 }})
      if (!sCheck.ok) {{
        errors.push(`${{id}} (${{mode}}): invalid StoryboardIR: ${{sCheck.errors.slice(0, 2).join('; ')}}`)
        subOk = false
        continue
      }}
      if (shaped) {{
        const adapted = adaptModelGraphIR({{ graph, storyboard, manifest, topology }})
        const svg = adapted.renderSvg({{ preset: 3 }})
        if (!svg.includes('<svg')) {{
          errors.push(`${{id}}: invalid 2D SVG output`)
          subOk = false
        }}
        if (adapted.flowStages.length < 5 || adapted.walkthroughSteps.length < 5 || adapted.stageNarrations.length < 5) {{
          errors.push(`${{id}}: sparse adapted outputs (flow=${{adapted.flowStages.length}}, walk=${{adapted.walkthroughSteps.length}}, narr=${{adapted.stageNarrations.length}})`)
          subOk = false
        }}
      }}
    }} catch (e: any) {{
      errors.push(`${{id}} (${{mode}}): exception ${{e?.message ?? e}}`)
      subOk = false
    }}
  }}
  if (subOk) passed++
}}

console.log(`VERIFIED SUBFAMILIES: passed=${{passed}}/${{targetIds.length}}, failures=${{errors.length}}`)
if (errors.length > 0) {{
  for (const err of errors.slice(0, 40)) console.log('  -', err)
  process.exit(1)
}}
"""

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = pathlib.Path(tmp)
        payload_path = tmp_dir / "targets.json"
        ts_path = tmp_dir / "verify.ts"
        mjs_path = tmp_dir / "verify.mjs"
        payload_path.write_text(json.dumps(target_ids), encoding="utf-8")
        ts_path.write_text(ts_driver, encoding="utf-8")
        esbuild = ROOT / "frontend" / "node_modules" / ".bin" / "esbuild"
        bundle_res = subprocess.run(
            [str(esbuild), str(ts_path), "--bundle", "--platform=node", "--format=esm", f"--outfile={mjs_path}"],
            cwd=str(ROOT / "frontend"),
            capture_output=True,
            text=True,
        )
        if bundle_res.returncode != 0:
            print(bundle_res.stdout)
            print(bundle_res.stderr)
            return bundle_res.returncode

        node_res = subprocess.run(["node", str(mjs_path), str(payload_path)], capture_output=True, text=True)
        print(node_res.stdout.strip())
        if node_res.stderr.strip():
            print(node_res.stderr.strip())
        if node_res.returncode != 0:
            return node_res.returncode

    print(f"CHECKLIST PROGRESS: checked={len(checked)}/{total_rows}, pending={len(pending)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
