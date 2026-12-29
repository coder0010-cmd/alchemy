import {
  Atom,
  BookCheck,
  Dna,
  FlaskConical,
  Grid3X3,
  Hexagon,
  Layers,
  LayoutGrid,
  Menu,
  Sigma,
  TestTube2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { AxiomCompanion } from './components/AxiomCompanion';
import { AtomicOrbitalModule } from './components/modules/AtomicOrbitalModule';
import { BiomoleculesModule } from './components/modules/BiomoleculesModule';
import { ChemicalBondingModule } from './components/modules/ChemicalBondingModule';
import { CoordinationLabModule } from './components/modules/CoordinationLabModule';
import { DashboardModule, type AlchemyModuleId } from './components/modules/DashboardModule';
import { JeeEngineModule } from './components/modules/JeeEngineModule';
import { OrganicMechanismsModule } from './components/modules/OrganicMechanismsModule';
import { PeriodicTableModule } from './components/modules/PeriodicTableModule';
import { PhysicalChemModule } from './components/modules/PhysicalChemModule';
import { PracticalSaltModule } from './components/modules/PracticalSaltModule';

const NAV_ITEMS: Array<{ id: AlchemyModuleId; num: string; label: string; icon: typeof LayoutGrid }> = [
  { id: 'dashboard', num: '01', label: 'Dashboard', icon: LayoutGrid },
  { id: 'mechanisms', num: '02', label: 'Organic Mechanisms', icon: FlaskConical },
  { id: 'orbitals', num: '03', label: 'Atomic Structure', icon: Atom },
  { id: 'bonding', num: '04', label: 'Chemical Bonding', icon: Hexagon },
  { id: 'periodic', num: '05', label: 'Periodic Table', icon: Grid3X3 },
  { id: 'coordination', num: '06', label: 'Coordination Lab', icon: Layers },
  { id: 'practical', num: '07', label: 'Practical Chemistry', icon: TestTube2 },
  { id: 'biomolecules', num: '08', label: 'Biomolecules', icon: Dna },
  { id: 'physical', num: '09', label: 'Physical Chemistry', icon: Sigma },
  { id: 'jee', num: '10', label: 'JEE Advanced', icon: BookCheck },
];

export function App() {
  const [active, setActive] = useState<AlchemyModuleId>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navigate = (m: AlchemyModuleId) => {
    setActive(m);
    setMobileNavOpen(false);
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[#19362b] px-4 py-3.5">
        <div>
          <div className="font-mono-sci text-[9px] tracking-[0.2em] text-[#39D6A0] uppercase">
            Laboratory Modules
          </div>
          <div className="mt-0.5 font-mono-sci text-[9px] text-[#82988C]">
            JEE MAIN &amp; ADVANCED
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close navigation"
          className="rounded-lg border border-[#19362b] p-1 text-[#82988C] lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <nav className="a-scroll flex-1 space-y-1 overflow-y-auto p-2.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isAct = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition ${
                isAct
                  ? 'border-[#39D6A0]/55 bg-[#091B15] text-[#E8F0EA]'
                  : 'border-transparent text-[#82988C] hover:border-[#19362b] hover:bg-[#091B15]/55 hover:text-[#E8F0EA]'
              }`}
            >
              <Icon className={`h-3.5 w-3.5 shrink-0 ${isAct ? 'text-[#39D6A0]' : ''}`} />
              <span className="flex-1 truncate text-xs font-medium">{item.label}</span>
              <span className="font-mono-sci text-[9px] text-[#4c6b5c]">{item.num}</span>
            </button>
          );
        })}
      </nav>
      <div className="border-t border-[#19362b] p-3 font-mono-sci text-[8.5px] leading-relaxed text-[#82988C]">
        Atom &amp; charge conservation verified locally. Not a DFT quantum-chemistry solver.
      </div>
    </div>
  );

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#050B09] text-[#E8F0EA]">
      <header className="a-glass z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-[#19362b] px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            aria-label="Open modules navigation"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#19362b] bg-[#091B15] text-[#39D6A0] lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="flex min-w-0 items-center gap-2.5 text-left"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#39D6A0]/45 bg-[#091B15]">
              <FlaskConical className="h-4 w-4 text-[#39D6A0]" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-bold tracking-[0.2em] text-[#E8F0EA]">
                PROJECT ALCHEMY
              </div>
              <div className="hidden truncate font-mono-sci text-[8.5px] tracking-[0.14em] text-[#82988C] uppercase sm:block">
                Advanced 3D Chemistry Intelligence Laboratory
              </div>
            </div>
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate('mechanisms')}
          className="inline-flex h-8 items-center gap-1.5 rounded-xl bg-[#39D6A0] px-3 text-[11px] font-semibold text-[#050B09] hover:bg-[#5eead4]"
        >
          <FlaskConical className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Mechanism Lab</span>
        </button>
      </header>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <aside className="a-glass hidden h-full w-60 shrink-0 border-r border-[#19362b] lg:block xl:w-64">
          {sidebar}
        </aside>

        {mobileNavOpen && (
          <div
            className="fixed inset-0 z-40 bg-[#050B09]/80 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileNavOpen(false)}
          >
            <aside
              className="a-glass h-full w-72 max-w-[82vw] border-r border-[#19362b]"
              onClick={(e) => e.stopPropagation()}
            >
              {sidebar}
            </aside>
          </div>
        )}

        <main className="a-grid-bg relative min-w-0 flex-1 overflow-hidden">
          {active === 'dashboard' && <DashboardModule onNavigate={navigate} />}
          {active === 'mechanisms' && <OrganicMechanismsModule />}
          {active === 'orbitals' && <AtomicOrbitalModule />}
          {active === 'bonding' && <ChemicalBondingModule />}
          {active === 'periodic' && <PeriodicTableModule />}
          {active === 'coordination' && <CoordinationLabModule />}
          {active === 'practical' && <PracticalSaltModule />}
          {active === 'biomolecules' && <BiomoleculesModule />}
          {active === 'physical' && <PhysicalChemModule />}
          {active === 'jee' && <JeeEngineModule />}
        </main>
      </div>
      <AxiomCompanion
        projectName="PROJECT ALCHEMY"
        accentHex="#39d6a0"
        positionClass="bottom-5 right-5"
        quickPrompts={['Where am I?', 'SN2 vs SN1', 'Radial nodes formula']}
        getLiveContext={() => `Module=${active} (JEE Main & Advanced Chemistry Intelligence Lab)`}
        localAnswer={(q, ctx) => {
          const l = q.toLowerCase();
          if (l.includes('node')) {
            return `For hydrogenic orbitals (**n, l, mₗ**):\n• **Total nodes** = n − 1\n• **Angular nodes** = l\n• **Radial nodes** = n − l − 1\nA node is where **ψ = 0** (never confuse orbital lobes with nodes).`;
          }
          if (l.includes('sn2') || l.includes('sn1')) {
            return `**SN2**: Concerted backside attack, 2nd-order kinetics (rate = k[RX][Nu⁻]), Walden inversion, favors 1°/methyl substrates & polar aprotic solvents.\n**SN1**: Two-step via planar carbocation, 1st-order kinetics, racemization, favors 3°/allylic/benzylic & polar protic solvents.`;
          }
          return `Synced to **PROJECT ALCHEMY** (${ctx}). Supported reactions pass atom & charge conservation proofs; unsupported mechanisms are transparently flagged UNSUPPORTED.`;
        }}
      />
    </div>
  );
}

export default App;
