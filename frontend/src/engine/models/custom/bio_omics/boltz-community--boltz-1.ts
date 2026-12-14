import { defineCustomModel } from '../defineCustomModel'

export default defineCustomModel({
  "repoId": "boltz-community/boltz-1",
  "archKey": "boltz_community_boltz_1_arch",
  "family": "bio_omics",
  "subfamilyId": "bio_omics.protein_structure_prediction",
  "priority": "P5",
  "displayName": "Boltz-1",
  "paperOrFamily": "boltz-community - Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1)",
  "summary": "Boltz-1 (boltz-community/boltz-1) implements Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) via Pairformer & SE All-Atom Protein (4 architectural stages, multi-stage latent tensor pipeline; verified HF checkpoint).",
  "mechanisms": [
    "Pairformer & SE All-Atom Protein backbone (protein_structure_prediction)",
    "4 architectural stages with multi-stage latent tensor pipeline",
    "Subfamily family grammar: Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1)"
  ],
  "traits": [
    "norm.rmsnorm"
  ],
  "diagram2d": {
    "inputLabel": "Amino-acid, nucleotide, molecular graph, or gene counts",
    "outputLabel": "Per-residue embeddings, 3D structures, or molecule designs",
    "leftCallouts": [
      {
        "title": "Pipeline Class",
        "detail": "Pairformer & SE All-Atom Protein"
      }
    ],
    "rightCallouts": [
      {
        "title": "Pairformer & SE All-Atom",
        "detail": "Pairformer & SE All-Atom"
      }
    ]
  },
  "atlas3d": {
    "focusLabel": "Boltz-1 Tensor Flow",
    "layoutStyle": "vertical_spine",
    "stages": [
      {
        "stageId": "fold_in",
        "archetype": "pairformer"
      },
      {
        "stageId": "fold_pair",
        "archetype": "fno_spectral"
      },
      {
        "stageId": "fold_ipa",
        "archetype": "pairformer"
      },
      {
        "stageId": "fold_head",
        "archetype": "vision_vit"
      }
    ]
  },
  "liveExplanation": {
    "tourTitle": "Boltz-1 Live Walkthrough",
    "focusSummary": "Traces Boltz-1 across Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1) (4 architectural stages, multi-stage latent tensor pipeline).",
    "stageNarrations": {
      "fold_in": {
        "headline": "Boltz-1: Single Sequence / MSA Representation + Pairwise Residue Matrix Init",
        "summary": "Constructs 1D sequence representations AND the 2D N x N pairwise distance-orientation grid z_{ij} encoding residue pairs. Configured on Boltz-1 (multi-stage latent tensor pipeline).",
        "formula": "s_i, z_{ij} = Emb(seq) + RelPos(i - j) [+ TemplateTorsion]",
        "intuition": "Transforms activations along SINGLE + PAIR INIT inside Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1)."
      },
      "fold_pair": {
        "headline": "Boltz-1: Pairformer / Evoformer Triangle Multiplicative Update & Triangle Attention",
        "summary": "Enforces 3D Euclidean triangle inequality consistency across residue triples (i, j, k) via O(L^3) triangular multiplicative updates and attention. Configured on Boltz-1 (multi-stage latent tensor pipeline).",
        "formula": "z_{ij} += OutgoingTriangle(z_{ik}, z_{jk}) + TriAttnStartingNode(z_{ij}) + SingleUpdate(s)",
        "intuition": "Transforms activations along PAIRFORMER TRIANGLE inside Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1)."
      },
      "fold_ipa": {
        "headline": "Boltz-1: SE(3) Invariant Point Attention (IPA) or All-Atom Diffusion Frame Module",
        "summary": "Refines rigid peptide backbone frames (N-CA-C) and all heavy side-chain/ligand coordinates strictly equivariant to global 3D rotations & translations. Configured on Boltz-1 (multi-stage latent tensor pipeline).",
        "formula": "Frame_i = (R_i, t_i) updated via IPA(s_i, z_{ij}, Frame_i) [or DiffusionAtomDiT]",
        "intuition": "Transforms activations along IPA / ATOM DIFFUSION inside Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1)."
      },
      "fold_head": {
        "headline": "Boltz-1: All-Atom 3D Coordinates, pLDDT Local Confidence & PAE Matrix Head",
        "summary": "Outputs atomic 3D PDB/mmCIF protein-complex coordinates paired with per-residue pLDDT accuracy and pairwise aligned error (PAE). Configured on Boltz-1 (multi-stage latent tensor pipeline).",
        "formula": "XYZ_atoms, pLDDT_i, PAE_{ij} = StructureConfidenceHeads(s_i, z_{ij}, XYZ)",
        "intuition": "Transforms activations along 3D ATOM + PLDDT inside Pairformer & SE(3) All-Atom Protein Folding (AlphaFold2/3 / ESMFold2 / Boltz-1)."
      }
    }
  }
})
