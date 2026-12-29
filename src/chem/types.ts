export type VerificationStatus = 'Verified' | 'Approximation' | 'Under review' | 'Unsupported';

export type ElementSymbol =
  | 'H' | 'C' | 'N' | 'O' | 'F' | 'Cl' | 'Br' | 'I' | 'S' | 'P' | 'B'
  | 'Na' | 'K' | 'Mg' | 'Ca' | 'Fe' | 'Co' | 'Ni' | 'Cu' | 'Zn' | 'Pt' | 'Cr' | 'Ag' | 'Ti';

export interface AtomNode {
  id: string;
  element: ElementSymbol;
  position: [number, number, number]; // Angstroms (conceptual/validated educational geometry)
  formalCharge?: number;
  lonePairs?: number;
  label?: string;
  role?: 'nucleophile' | 'electrophile' | 'leaving-group' | 'catalyst' | 'substrate' | 'radical';
}

export interface BondEdge {
  id: string;
  from: string; // AtomNode.id
  to: string; // AtomNode.id
  order: 0.5 | 1 | 1.5 | 2 | 3; // 0.5 = partial/forming/breaking dashed TS bond
  state?: 'normal' | 'forming' | 'breaking' | 'new';
}

export interface CurvedArrow {
  id: string;
  kind: 'full' | 'fishhook'; // full = 2e- pair, fishhook = 1e- radical
  fromPos: [number, number, number];
  toPos: [number, number, number];
  controlPos: [number, number, number];
  description: string;
}

export interface ReactionStep {
  index: number;
  stage:
    | 'Initial Reactants'
    | 'Molecular Approach'
    | 'Electron Movement'
    | 'Transition State'
    | 'Intermediate'
    | 'Final Products';
  title: string;
  explanation: string;
  atoms: AtomNode[];
  bonds: BondEdge[];
  arrows: CurvedArrow[];
  relativeEnergy: number; // Relative educational energy coordinate (kJ/mol qualitative scale unless noted)
  geometryNote: string;
  speciesCharge: number; // Total net charge of species in this step
}

export interface ReactionMechanism {
  id: string;
  code: string;
  name: string;
  category:
    | 'Substitution'
    | 'Elimination'
    | 'Addition'
    | 'Aromatic'
    | 'Carbonyl'
    | 'Radical'
    | 'Acyl'
    | 'Pericyclic / Advanced';
  equation: string;
  conditions: string;
  stereochemistry: string;
  status: VerificationStatus;
  energyNote: string;
  reference: string;
  unsupportedReason?: string;
  steps: ReactionStep[];
}

export interface ValidationCheck {
  name: string;
  passed: boolean;
  detail: string;
}

export interface ReactionValidationReport {
  reactionId: string;
  status: VerificationStatus;
  reactantFormula: string;
  productFormula: string;
  reactantCharge: number;
  productCharge: number;
  checks: ValidationCheck[];
  allPassed: boolean;
}
