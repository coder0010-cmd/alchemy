import type { AtomNode, BondEdge } from '../chem/types';

export interface VseprGeometry {
  id: string;
  stericNumber: number;
  lonePairs: number;
  electronGeometry: string;
  molecularShape: string;
  hybridization: string;
  bondAngle: string;
  example: string;
  polar: string;
  atoms: AtomNode[];
  bonds: BondEdge[];
}

export const VSEPR_GEOMETRIES: VseprGeometry[] = [
  {
    id: 'linear',
    stericNumber: 2,
    lonePairs: 0,
    electronGeometry: 'Linear',
    molecularShape: 'Linear',
    hybridization: 'sp',
    bondAngle: '180°',
    example: 'BeCl₂ / CO₂',
    polar: 'Non-polar (symmetric)',
    atoms: [
      { id: 'c', element: 'C', position: [0, 0, 0] },
      { id: 'a1', element: 'O', position: [-1.2, 0, 0] },
      { id: 'a2', element: 'O', position: [1.2, 0, 0] },
    ],
    bonds: [
      { id: 'b1', from: 'c', to: 'a1', order: 2 },
      { id: 'b2', from: 'c', to: 'a2', order: 2 },
    ],
  },
  {
    id: 'trigonal-planar',
    stericNumber: 3,
    lonePairs: 0,
    electronGeometry: 'Trigonal Planar',
    molecularShape: 'Trigonal Planar',
    hybridization: 'sp²',
    bondAngle: '120°',
    example: 'BF₃',
    polar: 'Non-polar (symmetric)',
    atoms: [
      { id: 'c', element: 'B', position: [0, 0, 0] },
      { id: 'f1', element: 'F', position: [0, 1.3, 0] },
      { id: 'f2', element: 'F', position: [1.12, -0.65, 0] },
      { id: 'f3', element: 'F', position: [-1.12, -0.65, 0] },
    ],
    bonds: [
      { id: 'b1', from: 'c', to: 'f1', order: 1 },
      { id: 'b2', from: 'c', to: 'f2', order: 1 },
      { id: 'b3', from: 'c', to: 'f3', order: 1 },
    ],
  },
  {
    id: 'tetrahedral',
    stericNumber: 4,
    lonePairs: 0,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Tetrahedral',
    hybridization: 'sp³',
    bondAngle: '109.5°',
    example: 'CH₄',
    polar: 'Non-polar (symmetric)',
    atoms: [
      { id: 'c', element: 'C', position: [0, 0, 0] },
      { id: 'h1', element: 'H', position: [0.75, 0.75, 0.75] },
      { id: 'h2', element: 'H', position: [-0.75, -0.75, 0.75] },
      { id: 'h3', element: 'H', position: [-0.75, 0.75, -0.75] },
      { id: 'h4', element: 'H', position: [0.75, -0.75, -0.75] },
    ],
    bonds: [
      { id: 'b1', from: 'c', to: 'h1', order: 1 },
      { id: 'b2', from: 'c', to: 'h2', order: 1 },
      { id: 'b3', from: 'c', to: 'h3', order: 1 },
      { id: 'b4', from: 'c', to: 'h4', order: 1 },
    ],
  },
  {
    id: 'trigonal-pyramidal',
    stericNumber: 4,
    lonePairs: 1,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Trigonal Pyramidal',
    hybridization: 'sp³',
    bondAngle: '107° (compressed by LP–BP)',
    example: 'NH₃',
    polar: 'Polar (μ ≈ 1.47 D)',
    atoms: [
      { id: 'n', element: 'N', position: [0, 0.25, 0], lonePairs: 1 },
      { id: 'h1', element: 'H', position: [1.0, -0.35, 0] },
      { id: 'h2', element: 'H', position: [-0.5, -0.35, 0.87] },
      { id: 'h3', element: 'H', position: [-0.5, -0.35, -0.87] },
    ],
    bonds: [
      { id: 'b1', from: 'n', to: 'h1', order: 1 },
      { id: 'b2', from: 'n', to: 'h2', order: 1 },
      { id: 'b3', from: 'n', to: 'h3', order: 1 },
    ],
  },
  {
    id: 'bent-h2o',
    stericNumber: 4,
    lonePairs: 2,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Bent (V-Shaped)',
    hybridization: 'sp³',
    bondAngle: '104.5° (LP–LP > LP–BP > BP–BP)',
    example: 'H₂O',
    polar: 'Polar (μ ≈ 1.85 D)',
    atoms: [
      { id: 'o', element: 'O', position: [0, 0.25, 0], lonePairs: 2 },
      { id: 'h1', element: 'H', position: [0.85, -0.42, 0] },
      { id: 'h2', element: 'H', position: [-0.85, -0.42, 0] },
    ],
    bonds: [
      { id: 'b1', from: 'o', to: 'h1', order: 1 },
      { id: 'b2', from: 'o', to: 'h2', order: 1 },
    ],
  },
  {
    id: 'tbp',
    stericNumber: 5,
    lonePairs: 0,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularShape: 'Trigonal Bipyramidal',
    hybridization: 'sp³d',
    bondAngle: '90° (axial) & 120° (eq)',
    example: 'PCl₅',
    polar: 'Non-polar (symmetric)',
    atoms: [
      { id: 'p', element: 'P', position: [0, 0, 0] },
      { id: 'c1', element: 'Cl', position: [0, 1.55, 0] },
      { id: 'c2', element: 'Cl', position: [0, -1.55, 0] },
      { id: 'c3', element: 'Cl', position: [1.35, 0, 0] },
      { id: 'c4', element: 'Cl', position: [-0.68, 0, 1.18] },
      { id: 'c5', element: 'Cl', position: [-0.68, 0, -1.18] },
    ],
    bonds: [
      { id: 'b1', from: 'p', to: 'c1', order: 1 },
      { id: 'b2', from: 'p', to: 'c2', order: 1 },
      { id: 'b3', from: 'p', to: 'c3', order: 1 },
      { id: 'b4', from: 'p', to: 'c4', order: 1 },
      { id: 'b5', from: 'p', to: 'c5', order: 1 },
    ],
  },
  {
    id: 'octahedral',
    stericNumber: 6,
    lonePairs: 0,
    electronGeometry: 'Octahedral',
    molecularShape: 'Octahedral',
    hybridization: 'sp³d²',
    bondAngle: '90° (all adjacent)',
    example: 'SF₆',
    polar: 'Non-polar (symmetric)',
    atoms: [
      { id: 's', element: 'S', position: [0, 0, 0] },
      { id: 'f1', element: 'F', position: [1.35, 0, 0] },
      { id: 'f2', element: 'F', position: [-1.35, 0, 0] },
      { id: 'f3', element: 'F', position: [0, 1.35, 0] },
      { id: 'f4', element: 'F', position: [0, -1.35, 0] },
      { id: 'f5', element: 'F', position: [0, 0, 1.35] },
      { id: 'f6', element: 'F', position: [0, 0, -1.35] },
    ],
    bonds: [
      { id: 'b1', from: 's', to: 'f1', order: 1 },
      { id: 'b2', from: 's', to: 'f2', order: 1 },
      { id: 'b3', from: 's', to: 'f3', order: 1 },
      { id: 'b4', from: 's', to: 'f4', order: 1 },
      { id: 'b5', from: 's', to: 'f5', order: 1 },
      { id: 'b6', from: 's', to: 'f6', order: 1 },
    ],
  },
  {
    id: 'square-planar',
    stericNumber: 6,
    lonePairs: 2,
    electronGeometry: 'Octahedral',
    molecularShape: 'Square Planar',
    hybridization: 'sp³d²',
    bondAngle: '90° (trans lone pairs at 180°)',
    example: 'XeF₄',
    polar: 'Non-polar (symmetric)',
    atoms: [
      { id: 'x', element: 'Pt', position: [0, 0, 0], label: 'Xe/Pt' },
      { id: 'f1', element: 'F', position: [1.35, 0, 0] },
      { id: 'f2', element: 'F', position: [-1.35, 0, 0] },
      { id: 'f3', element: 'F', position: [0, 0, 1.35] },
      { id: 'f4', element: 'F', position: [0, 0, -1.35] },
    ],
    bonds: [
      { id: 'b1', from: 'x', to: 'f1', order: 1 },
      { id: 'b2', from: 'x', to: 'f2', order: 1 },
      { id: 'b3', from: 'x', to: 'f3', order: 1 },
      { id: 'b4', from: 'x', to: 'f4', order: 1 },
    ],
  },
];

export interface MoDiatomicEntry {
  species: string;
  electrons: number;
  bondingE: number;
  antibondingE: number;
  bondOrder: number;
  unpaired: number;
  magnetic: 'Paramagnetic' | 'Diamagnetic';
  note: string;
}

export const MO_DIATOMICS: MoDiatomicEntry[] = [
  { species: 'B₂', electrons: 10, bondingE: 6, antibondingE: 4, bondOrder: 1, unpaired: 2, magnetic: 'Paramagnetic', note: 'π2p lies below σ2p (s–p mixing); 2 unpaired in π2p.' },
  { species: 'C₂', electrons: 12, bondingE: 8, antibondingE: 4, bondOrder: 2, unpaired: 0, magnetic: 'Diamagnetic', note: 'Both bonds in C₂ are π bonds (classic JEE trap!).' },
  { species: 'N₂', electrons: 14, bondingE: 10, antibondingE: 4, bondOrder: 3, unpaired: 0, magnetic: 'Diamagnetic', note: 'Triple bond (1σ + 2π); very high bond enthalpy (945 kJ/mol).' },
  { species: 'O₂', electrons: 16, bondingE: 10, antibondingE: 6, bondOrder: 2, unpaired: 2, magnetic: 'Paramagnetic', note: 'Two unpaired electrons in degenerate π*2p orbitals.' },
  { species: 'O₂⁻', electrons: 17, bondingE: 10, antibondingE: 7, bondOrder: 1.5, unpaired: 1, magnetic: 'Paramagnetic', note: 'Superoxide ion; longer bond than O₂.' },
  { species: 'F₂', electrons: 18, bondingE: 10, antibondingE: 8, bondOrder: 1, unpaired: 0, magnetic: 'Diamagnetic', note: 'Single σ bond; low bond enthalpy due to lone-pair repulsion.' },
  { species: 'CO', electrons: 14, bondingE: 10, antibondingE: 4, bondOrder: 3, unpaired: 0, magnetic: 'Diamagnetic', note: 'Isoelectronic with N₂ (BO = 3).' },
  { species: 'NO⁺', electrons: 14, bondingE: 10, antibondingE: 4, bondOrder: 3, unpaired: 0, magnetic: 'Diamagnetic', note: 'Isoelectronic with N₂ / CO.' },
];

export interface CoordinationComplex {
  id: string;
  formula: string;
  geometry: 'Octahedral' | 'Tetrahedral' | 'Square Planar';
  metal: AtomNode['element'];
  ligand: AtomNode['element'];
  dCount: number;
  spin: 'Low-Spin (Strong Field)' | 'High-Spin (Weak Field)';
  t2g: number;
  eg: number;
  unpaired: number;
  colorHint: string;
  isomerism: string;
}

export const COORDINATION_COMPLEXES: CoordinationComplex[] = [
  { id: 'fecn6', formula: '[Fe(CN)₆]⁴⁻', geometry: 'Octahedral', metal: 'Fe', ligand: 'C', dCount: 6, spin: 'Low-Spin (Strong Field)', t2g: 6, eg: 0, unpaired: 0, colorHint: 'Pale yellow (d–d high Δ₀)', isomerism: 'No geometrical/optical isomers (MA₆)' },
  { id: 'feh2o6', formula: '[Fe(H₂O)₆]²⁺', geometry: 'Octahedral', metal: 'Fe', ligand: 'O', dCount: 6, spin: 'High-Spin (Weak Field)', t2g: 4, eg: 2, unpaired: 4, colorHint: 'Pale green (weak field Δ₀ < P)', isomerism: 'No geometrical isomers (MA₆)' },
  { id: 'conh3', formula: '[Co(NH₃)₆]³⁺', geometry: 'Octahedral', metal: 'Co', ligand: 'N', dCount: 6, spin: 'Low-Spin (Strong Field)', t2g: 6, eg: 0, unpaired: 0, colorHint: 'Yellow-orange', isomerism: 'No geometrical isomers' },
  { id: 'nicn4', formula: '[Ni(CN)₄]²⁻', geometry: 'Square Planar', metal: 'Ni', ligand: 'C', dCount: 8, spin: 'Low-Spin (Strong Field)', t2g: 8, eg: 0, unpaired: 0, colorHint: 'Yellow (dsp²)', isomerism: 'Square planar diamagnetic' },
  { id: 'nicl4', formula: '[NiCl₄]²⁻', geometry: 'Tetrahedral', metal: 'Ni', ligand: 'Cl', dCount: 8, spin: 'High-Spin (Weak Field)', t2g: 4, eg: 4, unpaired: 2, colorHint: 'Blue-green (sp³)', isomerism: 'Tetrahedral paramagnetic' },
  { id: 'cisplatin', formula: 'cis-[Pt(NH₃)₂Cl₂]', geometry: 'Square Planar', metal: 'Pt', ligand: 'Cl', dCount: 8, spin: 'Low-Spin (Strong Field)', t2g: 8, eg: 0, unpaired: 0, colorHint: 'Pale yellow', isomerism: 'Exhibits cis / trans geometrical isomerism (MA₂B₂)' },
];

export interface SaltTest {
  id: string;
  ion: string;
  type: 'Cation' | 'Anion';
  group: string;
  reagent: string;
  observation: string;
  precipitateHex: string;
  equation: string;
  exception?: string;
}

export const SALT_TESTS: SaltTest[] = [
  { id: 'co3', ion: 'CO₃²⁻', type: 'Anion', group: 'Dilute H₂SO₄', reagent: 'Dil. H₂SO₄ → Lime water', observation: 'Colourless brisk effervescence turning lime water milky', precipitateHex: '#e2e8f0', equation: 'CO₃²⁻ + 2H⁺ → CO₂↑ + H₂O;  Ca(OH)₂ + CO₂ → CaCO₃↓' },
  { id: 'cl', ion: 'Cl⁻', type: 'Anion', group: 'Conc. H₂SO₄', reagent: 'AgNO₃(aq) + NH₄OH', observation: 'Curdy white precipitate soluble in excess NH₄OH', precipitateHex: '#f1f5f9', equation: 'Cl⁻ + Ag⁺ → AgCl↓ (white);  AgCl + 2NH₃ → [Ag(NH₃)₂]⁺' },
  { id: 'br', ion: 'Br⁻', type: 'Anion', group: 'Conc. H₂SO₄', reagent: 'AgNO₃(aq) + NH₄OH', observation: 'Pale yellow precipitate sparingly soluble in NH₄OH', precipitateHex: '#fef08a', equation: 'Br⁻ + Ag⁺ → AgBr↓ (pale yellow)' },
  { id: 'so4', ion: 'SO₄²⁻', type: 'Anion', group: 'Special Test', reagent: 'BaCl₂(aq) in dil. HCl', observation: 'White precipitate insoluble in concentrated mineral acids', precipitateHex: '#e2e8f0', equation: 'SO₄²⁻ + Ba²⁺ → BaSO₄↓ (white)' },
  { id: 'fe3', ion: 'Fe³⁺', type: 'Cation', group: 'Group III', reagent: 'NH₄OH / K₄[Fe(CN)₆]', observation: 'Reddish-brown ppt with NH₄OH; Prussian blue with ferrocyanide', precipitateHex: '#92400e', equation: 'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓;  4Fe³⁺ + 3[Fe(CN)₆]⁴⁻ → Fe₄[Fe(CN)₆]₃↓' },
  { id: 'cu2', ion: 'Cu²⁺', type: 'Cation', group: 'Group II', reagent: 'H₂S (acidic) → Excess NH₄OH', observation: 'Black CuS ppt; deep royal blue [Cu(NH₃)₄]²⁺ in excess NH₃', precipitateHex: '#1d4ed8', equation: 'Cu²⁺ + H₂S → CuS↓ (black);  Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺' },
  { id: 'pb2', ion: 'Pb²⁺', type: 'Cation', group: 'Group I', reagent: 'Dil. HCl → KI(aq)', observation: 'White PbCl₂ ppt (soluble in hot water); golden yellow PbI₂', precipitateHex: '#eab308', equation: 'Pb²⁺ + 2Cl⁻ → PbCl₂↓;  Pb²⁺ + 2I⁻ → PbI₂↓ (yellow)' },
  { id: 'zn2', ion: 'Zn²⁺', type: 'Cation', group: 'Group IV', reagent: 'H₂S (alkaline NH₄OH)', observation: 'Dirty white ZnS precipitate soluble in dil. HCl', precipitateHex: '#cbd5e1', equation: 'Zn²⁺ + S²⁻ → ZnS↓ (dirty white)' },
];

export interface JeeQuestion {
  id: string;
  format: 'Single Correct' | 'Multiple Correct' | 'Numerical' | 'Assertion-Reason' | 'Statement';
  difficulty: 'JEE Main' | 'JEE Advanced';
  topic: string;
  question: string;
  options?: string[];
  answer: string;
  trap: string;
  solution: string;
}

export const JEE_QUESTIONS: JeeQuestion[] = [
  {
    id: 'q1',
    format: 'Single Correct',
    difficulty: 'JEE Main',
    topic: 'Atomic Structure',
    question: 'The number of radial nodes and angular nodes in a 4d orbital are respectively:',
    options: ['1 and 2', '2 and 1', '2 and 2', '1 and 3'],
    answer: '1 and 2',
    trap: 'Students swap angular (l) and radial (n−l−1) formulas or confuse total nodes (n−1 = 3).',
    solution: 'For 4d: n = 4, l = 2. Angular nodes = l = 2; Radial nodes = n − l − 1 = 4 − 2 − 1 = 1.',
  },
  {
    id: 'q2',
    format: 'Multiple Correct',
    difficulty: 'JEE Advanced',
    topic: 'Chemical Bonding (MOT)',
    question: 'Select ALL species that are diamagnetic with a bond order of 3:',
    options: ['N₂', 'CO', 'NO⁺', 'O₂'],
    answer: 'N₂, CO, NO⁺',
    trap: 'Forgetting s–p mixing in 14-electron isoelectronic species or miscounting NO⁺ electrons (7+8−1=14).',
    solution: 'N₂, CO, and NO⁺ are all 14-electron isoelectronic species with configuration ending (π2p)⁴(σ2p)², giving BO = (10−4)/2 = 3 and 0 unpaired electrons.',
  },
  {
    id: 'q3',
    format: 'Numerical',
    difficulty: 'JEE Advanced',
    topic: 'Coordination Compounds',
    question: 'What is the number of unpaired electrons in [Fe(H₂O)₆]²⁺ (weak-field octahedral, Z_Fe = 26)?',
    answer: '4',
    trap: 'Mistaking H₂O for a strong-field ligand like CN⁻ (which gives 0 unpaired in [Fe(CN)₆]⁴⁻).',
    solution: 'Fe²⁺ is 3d⁶. H₂O is weak field (Δ₀ < P), so high-spin configuration is t₂g⁴ e_g² → 4 unpaired electrons.',
  },
  {
    id: 'q4',
    format: 'Assertion-Reason',
    difficulty: 'JEE Main',
    topic: 'Organic Mechanisms',
    question: 'Assertion (A): SN2 reaction of an optically active alkyl halide gives inverted product.  Reason (R): SN2 proceeds via a planar carbocation intermediate.',
    options: ['Both A and R true, R explains A', 'Both A and R true, R does not explain A', 'A is true, R is false', 'A is false, R is true'],
    answer: 'A is true, R is false',
    trap: 'Confusing SN2 pentacoordinate transition state with SN1 planar carbocation intermediate.',
    solution: 'Assertion is correct (Walden inversion via backside attack). Reason is false: SN2 is concerted through a trigonal bipyramidal transition state, NOT a carbocation intermediate.',
  },
  {
    id: 'q5',
    format: 'Statement',
    difficulty: 'JEE Advanced',
    topic: 'Periodic Trends',
    question: 'Statement I: First ionization energy of Nitrogen is greater than Oxygen.  Statement II: Electron affinity magnitude of Fluorine is greater than Chlorine.',
    options: ['Both true', 'Statement I true, II false', 'Statement I false, II true', 'Both false'],
    answer: 'Statement I true, II false',
    trap: 'Assuming electronegativity order (F > Cl) equals electron affinity order (Cl > F).',
    solution: 'Statement I is TRUE (half-filled 2p³ stability of N). Statement II is FALSE: compact 2p subshell repulsion makes |EA(Cl)| (−349 kJ/mol) > |EA(F)| (−328 kJ/mol).',
  },
];

export interface BiomoleculeModel {
  id: string;
  name: string;
  category: string;
  formula: string;
  note: string;
  atoms: AtomNode[];
  bonds: BondEdge[];
}

export const BIOMOLECULES: BiomoleculeModel[] = [
  {
    id: 'glycine',
    name: 'Glycine (Zwitterion — Simplified 3D)',
    category: 'Amino Acid',
    formula: 'C₂H₅NO₂',
    note: 'Only achiral standard proteinogenic amino acid (R = H). Shown conceptually in neutral-pH backbone geometry.',
    atoms: [
      { id: 'N', element: 'N', position: [-1.45, 0.2, 0], formalCharge: 1, label: 'NH₃⁺' },
      { id: 'Ca', element: 'C', position: [-0.2, -0.25, 0], label: 'Cα' },
      { id: 'C', element: 'C', position: [1.05, 0.35, 0], label: 'COO⁻' },
      { id: 'O1', element: 'O', position: [1.2, 1.55, 0] },
      { id: 'O2', element: 'O', position: [2.02, -0.45, 0], formalCharge: -1 },
      { id: 'Ha', element: 'H', position: [-0.15, -0.95, 0.8] },
      { id: 'Hb', element: 'H', position: [-0.15, -0.95, -0.8] },
    ],
    bonds: [
      { id: 'b1', from: 'N', to: 'Ca', order: 1 },
      { id: 'b2', from: 'Ca', to: 'C', order: 1 },
      { id: 'b3', from: 'C', to: 'O1', order: 1.5 },
      { id: 'b4', from: 'C', to: 'O2', order: 1.5 },
      { id: 'b5', from: 'Ca', to: 'Ha', order: 1 },
      { id: 'b6', from: 'Ca', to: 'Hb', order: 1 },
    ],
  },
  {
    id: 'peptide',
    name: 'Peptide Bond (Resonance-Planar Amide)',
    category: 'Protein Linkage',
    formula: 'R–CONH–R′ (Schematic)',
    note: 'Partial double-bond character of C–N (due to lone-pair delocalization into C=O) restricts rotation, keeping the 6 peptide-unit atoms coplanar.',
    atoms: [
      { id: 'Ca1', element: 'C', position: [-2.1, -0.5, 0], label: 'Cα₁' },
      { id: 'C1', element: 'C', position: [-0.7, 0.0, 0] },
      { id: 'O1', element: 'O', position: [-0.55, 1.24, 0] },
      { id: 'N1', element: 'N', position: [0.42, -0.75, 0], label: 'N (planar)' },
      { id: 'H1', element: 'H', position: [0.3, -1.72, 0] },
      { id: 'Ca2', element: 'C', position: [1.78, -0.25, 0], label: 'Cα₂' },
    ],
    bonds: [
      { id: 'p1', from: 'Ca1', to: 'C1', order: 1 },
      { id: 'p2', from: 'C1', to: 'O1', order: 2 },
      { id: 'p3', from: 'C1', to: 'N1', order: 1.5, state: 'new' },
      { id: 'p4', from: 'N1', to: 'H1', order: 1 },
      { id: 'p5', from: 'N1', to: 'Ca2', order: 1 },
    ],
  },
  {
    id: 'glucose-alpha',
    name: 'α-D-Glucopyranose Ring Core (Chair Schematic)',
    category: 'Monosaccharide (Anomer)',
    formula: 'C₆H₁₂O₆ (ring O + C1–C6)',
    note: 'At anomeric C1, the –OH group is axial (trans to –CH₂OH at C5) in the α-anomer; equatorial (cis) in β-D-glucopyranose.',
    atoms: [
      { id: 'O5', element: 'O', position: [0.9, 0.35, -0.65], label: 'O(ring)' },
      { id: 'C1', element: 'C', position: [1.25, -0.25, 0.55], label: 'C1 (α)' },
      { id: 'C2', element: 'C', position: [0.05, 0.3, 1.25] },
      { id: 'C3', element: 'C', position: [-1.15, -0.25, 0.55] },
      { id: 'C4', element: 'C', position: [-1.15, 0.3, -0.8] },
      { id: 'C5', element: 'C', position: [0.05, -0.25, -1.45] },
      { id: 'OH1', element: 'O', position: [1.45, -1.62, 0.55], label: '–OH (axial α)' },
      { id: 'C6', element: 'C', position: [-0.05, 0.45, -2.75], label: 'C6' },
    ],
    bonds: [
      { id: 'g1', from: 'O5', to: 'C1', order: 1 },
      { id: 'g2', from: 'C1', to: 'C2', order: 1 },
      { id: 'g3', from: 'C2', to: 'C3', order: 1 },
      { id: 'g4', from: 'C3', to: 'C4', order: 1 },
      { id: 'g5', from: 'C4', to: 'C5', order: 1 },
      { id: 'g6', from: 'C5', to: 'O5', order: 1 },
      { id: 'g7', from: 'C1', to: 'OH1', order: 1, state: 'new' },
      { id: 'g8', from: 'C5', to: 'C6', order: 1 },
    ],
  },
];
