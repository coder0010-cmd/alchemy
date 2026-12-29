import type {
  AtomNode,
  BondEdge,
  ElementSymbol,
  ReactionMechanism,
  ReactionValidationReport,
  ValidationCheck,
} from './types.ts';

/** Standard neutral valence capacities for quick educational valence sanity checks */
export const MAX_VALENCE: Record<ElementSymbol, number> = {
  H: 1,
  C: 4,
  N: 4,
  O: 3,
  F: 1,
  Cl: 1,
  Br: 1,
  I: 1,
  S: 6,
  P: 5,
  B: 4,
  Na: 1,
  K: 1,
  Mg: 2,
  Ca: 2,
  Fe: 6,
  Co: 6,
  Ni: 6,
  Cu: 6,
  Zn: 4,
  Pt: 4,
  Cr: 6,
  Ag: 2,
  Ti: 6,
};

export function countElements(atoms: AtomNode[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const a of atoms) {
    counts[a.element] = (counts[a.element] ?? 0) + 1;
  }
  return counts;
}

export function formatMolecularFormula(counts: Record<string, number>): string {
  const keys = Object.keys(counts);
  const ordered: string[] = [];
  if (counts['C']) ordered.push('C');
  if (counts['H']) ordered.push('H');
  for (const k of keys.sort()) {
    if (k !== 'C' && k !== 'H') ordered.push(k);
  }
  return ordered.map((el) => `${el}${counts[el] > 1 ? counts[el] : ''}`).join('');
}

export function validateStepConnectivity(atoms: AtomNode[], bonds: BondEdge[]): ValidationCheck {
  const idSet = new Set(atoms.map((a) => a.id));
  const broken = bonds.filter((b) => !idSet.has(b.from) || !idSet.has(b.to));
  return {
    name: 'Bond Connectivity',
    passed: broken.length === 0,
    detail:
      broken.length === 0
        ? `All ${bonds.length} bonds reference valid atoms.`
        : `${broken.length} dangling bond(s) found.`,
  };
}

export function validateValenceBounds(atoms: AtomNode[], bonds: BondEdge[]): ValidationCheck {
  const orderSum: Record<string, number> = {};
  for (const b of bonds) {
    if (b.state === 'breaking' || b.state === 'forming') continue;
    orderSum[b.from] = (orderSum[b.from] ?? 0) + b.order;
    orderSum[b.to] = (orderSum[b.to] ?? 0) + b.order;
  }
  const issues: string[] = [];
  for (const a of atoms) {
    const sum = orderSum[a.id] ?? 0;
    const cap = MAX_VALENCE[a.element] ?? 6;
    if (sum > cap + 0.01) {
      issues.push(`${a.id} (${a.element}) has bond order ${sum} > ${cap}`);
    }
  }
  return {
    name: 'Valence Sanity (non-TS bonds)',
    passed: issues.length === 0,
    detail: issues.length === 0 ? 'All resting-state atoms satisfy valence bounds.' : issues.join('; '),
  };
}

/** Validates atom conservation, formal charge conservation, formula, connectivity, & valence */
export function validateReactionMechanism(rxn: ReactionMechanism): ReactionValidationReport {
  if (rxn.status === 'Unsupported' || rxn.steps.length === 0) {
    return {
      reactionId: rxn.id,
      status: 'Unsupported',
      reactantFormula: 'N/A',
      productFormula: 'N/A',
      reactantCharge: 0,
      productCharge: 0,
      checks: [
        {
          name: 'Support Status',
          passed: false,
          detail: rxn.unsupportedReason ?? 'Mechanism explicitly marked unsupported.',
        },
      ],
      allPassed: false,
    };
  }

  const first = rxn.steps[0];
  const last = rxn.steps[rxn.steps.length - 1];
  const rCounts = countElements(first.atoms);
  const pCounts = countElements(last.atoms);
  const rFormula = formatMolecularFormula(rCounts);
  const pFormula = formatMolecularFormula(pCounts);

  const atomBalanced = rFormula === pFormula;
  const chargeSumFirst = first.atoms.reduce((s, a) => s + (a.formalCharge ?? 0), 0);
  const chargeSumLast = last.atoms.reduce((s, a) => s + (a.formalCharge ?? 0), 0);
  const chargeBalanced =
    chargeSumFirst === chargeSumLast &&
    chargeSumFirst === first.speciesCharge &&
    chargeSumLast === last.speciesCharge;

  const connChecks = rxn.steps.map((st) => validateStepConnectivity(st.atoms, st.bonds));
  const allConnOk = connChecks.every((c) => c.passed);

  const valFirst = validateValenceBounds(first.atoms, first.bonds);
  const valLast = validateValenceBounds(last.atoms, last.bonds);

  // Check every intermediate step also conserves atoms & total charge
  const allStepsBalanced = rxn.steps.every(
    (st) =>
      formatMolecularFormula(countElements(st.atoms)) === rFormula &&
      st.atoms.reduce((s, a) => s + (a.formalCharge ?? 0), 0) === chargeSumFirst,
  );

  const checks: ValidationCheck[] = [
    {
      name: 'Atom Conservation',
      passed: atomBalanced && allStepsBalanced,
      detail: atomBalanced && allStepsBalanced
        ? `Conserved across all ${rxn.steps.length} steps (${rFormula}).`
        : `Mismatch: Reactants=${rFormula}, Products=${pFormula}.`,
    },
    {
      name: 'Charge Conservation',
      passed: chargeBalanced,
      detail: chargeBalanced
        ? `Net charge conserved (${chargeSumFirst >= 0 ? '+' : ''}${chargeSumFirst}).`
        : `Mismatch: Reactants=${chargeSumFirst}, Products=${chargeSumLast}.`,
    },
    {
      name: 'Bond Connectivity (All Steps)',
      passed: allConnOk,
      detail: allConnOk ? 'Every bond endpoint resolves cleanly.' : 'One or more invalid bonds detected.',
    },
    {
      name: 'Reactant Valence Check',
      passed: valFirst.passed,
      detail: valFirst.detail,
    },
    {
      name: 'Product Valence Check',
      passed: valLast.passed,
      detail: valLast.detail,
    },
    {
      name: 'Electron-Flow Curved Arrows',
      passed: rxn.steps.some((st) => st.arrows.length > 0),
      detail: `${rxn.steps.reduce((s, st) => s + st.arrows.length, 0)} arrow(s) defined across reaction coordinate.`,
    },
  ];

  return {
    reactionId: rxn.id,
    status: rxn.status,
    reactantFormula: rFormula,
    productFormula: pFormula,
    reactantCharge: chargeSumFirst,
    productCharge: chargeSumLast,
    checks,
    allPassed: checks.every((c) => c.passed),
  };
}
