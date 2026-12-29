# PROJECT ALCHEMY

**Advanced 3D Chemistry Intelligence Laboratory** covering the JEE Main & JEE Advanced Chemistry syllabus with strict scientific validation.

> **Honest Scope Notice:** Three.js renders interactive 3D geometries and educational reaction-coordinate interpolations — it does not run DFT/HF quantum chemistry. Hydrogenic wavefunctions are exact for one-electron systems (`H, He⁺, Li²⁺`). Complex reactions not yet validated with full stereochemical/electronic modeling are explicitly labeled **`UNSUPPORTED`**.

## Validated Scientific Core (`src/chem/`)
- **`types.ts`** — Strict molecular, bond, curved-arrow, reaction-step, and validation schemas.
- **`validator.ts`** — Live automated verification: atom conservation across all steps, formal charge conservation, molecular formula derivation, bond connectivity, resting-state valence bounds, and electron-flow arrow presence.
- **`hydrogenic.ts`** — Exact real hydrogen-like atomic orbitals `1s → 4f` using generalized Laguerre and associated Legendre polynomials, radial node bisection (`2s = 2.00 a₀`, `3s = 1.90, 7.10 a₀`, `3p = 6.00 a₀`, `4d = 12.00 a₀`), exact node formulas (`n−1`, `l`, `n−l−1`), and RDF `4πr²R²(r)`.
- **`reactions.ts`** — 6 conservation-validated 3D organic mechanisms (`SN2`, `E2`, `Electrophilic Addition`, `Nucleophilic Addition`, `Free-Radical Substitution w/ fishhook arrows`, `Nucleophilic Acyl Substitution`) + 3 explicitly flagged **`UNSUPPORTED`** entries.

## Modules
1. Dashboard
2. Organic Mechanisms + Molecular Time Machine (Play/Pause/Reverse/Step/Speed/Energy Profile)
3. Atomic Structure — 3D Orbital & Node Lab
4. Chemical Bonding 3D Lab (VSEPR & MOT Bond Order)
5. Periodic Table Intelligence (118 IUPAC elements, heatmaps, exceptions)
6. Coordination Compound 3D Lab (CFT splitting, spin-only μ)
7. Practical Chemistry & Virtual Salt Analysis (Unknown sample deduction)
8. Biomolecules 3D Studio
9. Physical Chemistry Calculators (Gibbs ΔG, Arrhenius, Nernst, Buffer pH)
10. JEE Advanced Question Engine
