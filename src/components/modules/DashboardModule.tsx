import {
  ArrowRight,
  Atom,
  BookCheck,
  Dna,
  FlaskConical,
  Grid3X3,
  Hexagon,
  Layers,
  Sigma,
  TestTube2,
} from 'lucide-react';
import { REACTION_LIBRARY } from '../../chem/reactions';
import { validateReactionMechanism } from '../../chem/validator';
import { PERIODIC_ELEMENTS } from '../../data/periodicTable';
import { JEE_QUESTIONS } from '../../data/chemistryModules';

export type AlchemyModuleId =
  | 'dashboard'
  | 'mechanisms'
  | 'orbitals'
  | 'bonding'
  | 'periodic'
  | 'coordination'
  | 'practical'
  | 'biomolecules'
  | 'physical'
  | 'jee';

export function DashboardModule({ onNavigate }: { onNavigate: (m: AlchemyModuleId) => void }) {
  const verifiedRxns = REACTION_LIBRARY.filter(
    (r) => r.status !== 'Unsupported' && validateReactionMechanism(r).allPassed,
  ).length;
  const unsupportedRxns = REACTION_LIBRARY.filter((r) => r.status === 'Unsupported').length;

  return (
    <div className="a-scroll h-full overflow-y-auto p-4 sm:p-6 space-y-5">
      <div className="a-glass rounded-2xl p-6 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#39D6A0]/35 bg-[#39D6A0]/10 px-3 py-1 font-mono-sci text-[9.5px] tracking-[0.14em] text-[#39D6A0] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#39D6A0]" />
          JEE Main &amp; Advanced · Scientific Verification Engine Active
        </div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#E8F0EA] sm:text-3xl">
          PROJECT ALCHEMY — 3D Chemistry Intelligence Laboratory
        </h1>
        <p className="max-w-3xl text-xs leading-relaxed text-[#82988C]">
          Interactive 3D molecular mechanisms with curved electron-pushing arrows, exact one-electron
          hydrogenic atomic orbitals &amp; radial node roots, VSEPR &amp; MO bond order, a 118-element
          IUPAC periodic table, crystal-field coordination complexes, qualitative salt analysis,
          biomolecules, physical chemistry calculators, and a JEE Advanced question engine.
        </p>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <Metric label="Validated Mechanisms" value={`${verifiedRxns}`} sub={`${unsupportedRxns} flagged unsupported`} accent="#39D6A0" />
          <Metric label="Periodic Elements" value={`${PERIODIC_ELEMENTS.length}`} sub="Complete IUPAC table" accent="#E8F0EA" />
          <Metric label="Orbital Subshells" value="1s → 4f" sub="Exact hydrogenic ψ" accent="#39D6A0" />
          <Metric label="JEE Question Bank" value={`${JEE_QUESTIONS.length}`} sub="Multi-format validated" accent="#5eead4" />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { id: 'mechanisms' as AlchemyModuleId, icon: FlaskConical, title: 'Organic Mechanisms', desc: 'Step-by-step 3D SN2, E2, Addition, Carbonyl, Radical & Acyl mechanisms with atom/charge proofs.' },
          { id: 'orbitals' as AlchemyModuleId, icon: Atom, title: 'Atomic Structure & Nodes', desc: 'Real hydrogenic wavefunctions, |ψ|², phase lobes, radial/angular nodes & RDF curves.' },
          { id: 'bonding' as AlchemyModuleId, icon: Hexagon, title: 'Chemical Bonding 3D', desc: 'VSEPR 3D shapes, hybridization, dipole polarity & MO diatomic bond order.' },
          { id: 'periodic' as AlchemyModuleId, icon: Grid3X3, title: 'Periodic Table (118)', desc: 'Property heatmaps (EN, radius, IE₁), side-by-side comparison & JEE exceptions.' },
          { id: 'coordination' as AlchemyModuleId, icon: Layers, title: 'Coordination 3D Lab', desc: 'Octahedral/tetrahedral/square-planar crystal-field splitting, spin & μ = √n(n+2).' },
          { id: 'practical' as AlchemyModuleId, icon: TestTube2, title: 'Practical Salt Analysis', desc: 'Virtual cation/anion precipitation matrix & unknown ion deduction workflow.' },
          { id: 'biomolecules' as AlchemyModuleId, icon: Dna, title: 'Biomolecules 3D Studio', desc: 'Interactive 3D glycine zwitterion, planar peptide bond & α-D-glucose chair core.' },
          { id: 'physical' as AlchemyModuleId, icon: Sigma, title: 'Physical Chemistry', desc: 'Live ΔG, Arrhenius kinetics, Nernst equation & buffer pH calculators.' },
          { id: 'jee' as AlchemyModuleId, icon: BookCheck, title: 'JEE Advanced Engine', desc: 'Single/multiple-correct, numerical, assertion-reason & statement questions with traps.' },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="a-glass-card group flex items-start gap-3 rounded-2xl p-4 text-left transition hover:border-[#39D6A0]/55"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#19362b] bg-[#050B09] text-[#39D6A0]">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 font-display text-sm font-semibold text-[#E8F0EA]">
                  {card.title}
                  <ArrowRight className="h-3.5 w-3.5 text-[#82988C] transition group-hover:translate-x-0.5 group-hover:text-[#39D6A0]" />
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[#82988C]">{card.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#19362b] bg-[#091B15]/70 p-4 text-[11px] leading-relaxed text-[#82988C]">
        <strong className="text-[#E8F0EA]">Honest Scientific Scope:</strong> Three.js renders
        interactive geometries and educational reaction-coordinate interpolations — it does{' '}
        <em>not</em> perform ab-initio DFT/HF quantum chemistry. Hydrogenic wavefunctions are exact
        for one-electron systems (<span className="font-mono-sci text-[#E8F0EA]">H, He⁺, Li²⁺</span>) and serve as educational models for multi-electron
        atoms. Complex unsupported mechanisms are explicitly flagged{' '}
        <span className="font-mono-sci text-red-300">UNSUPPORTED</span> rather than invented.
      </div>
    </div>
  );
}

function Metric({ label, value, sub, accent }: { label: string; value: string; sub: string; accent: string }) {
  return (
    <div className="rounded-xl border border-[#19362b] bg-[#050B09]/90 p-3">
      <div className="font-mono-sci text-[8.5px] text-[#82988C] uppercase">{label}</div>
      <div className="mt-0.5 font-display text-xl font-bold" style={{ color: accent }}>{value}</div>
      <div className="text-[10px] text-[#82988C]">{sub}</div>
    </div>
  );
}
