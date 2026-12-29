import { useState } from 'react';
import { MO_DIATOMICS, VSEPR_GEOMETRIES } from '../../data/chemistryModules';
import { MoleculeViewer3D } from '../three/MoleculeViewer3D';

export function ChemicalBondingModule() {
  const [geomId, setGeomId] = useState(VSEPR_GEOMETRIES[2].id);
  const geom = VSEPR_GEOMETRIES.find((g) => g.id === geomId) ?? VSEPR_GEOMETRIES[2];

  return (
    <div className="a-scroll h-full overflow-y-auto p-4 sm:p-6 space-y-5">
      <div>
        <div className="font-mono-sci text-[10px] tracking-[0.18em] text-[#39D6A0] uppercase">
          Chemical Bonding · VSEPR &amp; Molecular Orbital Theory
        </div>
        <h2 className="mt-0.5 font-display text-xl font-semibold text-[#E8F0EA]">
          Chemical Bonding 3D Lab
        </h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="a-glass a-grid-bg h-[360px] overflow-hidden rounded-2xl lg:col-span-7 lg:h-[400px]">
          <MoleculeViewer3D atoms={geom.atoms} bonds={geom.bonds} showArrows={false} cameraPos={[0.8, 1.4, 4.8]} />
        </div>
        <div className="a-glass-card rounded-2xl p-4 space-y-3 lg:col-span-5">
          <div className="font-mono-sci text-[9.5px] text-[#39D6A0] uppercase">Select VSEPR Geometry</div>
          <div className="flex flex-wrap gap-1.5">
            {VSEPR_GEOMETRIES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGeomId(g.id)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] transition ${
                  g.id === geom.id
                    ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]'
                    : 'border-[#19362b] bg-[#050B09] text-[#82988C] hover:text-[#E8F0EA]'
                }`}
              >
                {g.example}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-[#19362b] bg-[#050B09]/90 p-3.5 space-y-1.5 text-xs">
            <Row k="Molecular Shape" v={geom.molecularShape} hi />
            <Row k="Electron Geometry" v={geom.electronGeometry} />
            <Row k="Steric No. / LP" v={`${geom.stericNumber} / ${geom.lonePairs} lone pair(s)`} />
            <Row k="Hybridization" v={geom.hybridization} hi />
            <Row k="Bond Angle" v={geom.bondAngle} />
            <Row k="Dipole Polarity" v={geom.polar} />
          </div>
          <p className="text-[11px] text-[#82988C]">
            Repulsion hierarchy: <strong className="text-[#E8F0EA]">LP–LP &gt; LP–BP &gt; BP–BP</strong> compresses ideal bond angles (e.g. CH₄ 109.5° → NH₃ 107° → H₂O 104.5°).
          </p>
        </div>
      </div>

      {/* MO Bond Order Table */}
      <div className="a-glass-card rounded-2xl p-4 space-y-3">
        <div className="font-mono-sci text-[9.5px] tracking-[0.14em] text-[#39D6A0] uppercase">
          Molecular Orbital Theory — Second-Period Diatomic Bond Order &amp; Magnetism
        </div>
        <div className="a-scroll overflow-x-auto">
          <table className="w-full text-left font-mono-sci text-[11px]">
            <thead className="border-b border-[#19362b] text-[9.5px] text-[#82988C] uppercase">
              <tr>
                <th className="px-3 py-2">Species</th>
                <th className="px-3 py-2">Total e⁻</th>
                <th className="px-3 py-2">N_b / N_a</th>
                <th className="px-3 py-2">Bond Order</th>
                <th className="px-3 py-2">Magnetism</th>
                <th className="px-3 py-2">Key JEE Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#19362b]/50">
              {MO_DIATOMICS.map((row) => (
                <tr key={row.species} className="hover:bg-[#091B15]/80">
                  <td className="px-3 py-2 font-semibold text-[#E8F0EA]">{row.species}</td>
                  <td className="px-3 py-2 text-[#82988C]">{row.electrons}</td>
                  <td className="px-3 py-2 text-[#82988C]">{row.bondingE} / {row.antibondingE}</td>
                  <td className="px-3 py-2 font-bold text-[#39D6A0]">{row.bondOrder}</td>
                  <td className="px-3 py-2">
                    <span className={`rounded px-2 py-0.5 text-[9.5px] ${row.magnetic === 'Paramagnetic' ? 'bg-amber-500/15 text-amber-300' : 'bg-[#39D6A0]/15 text-[#39D6A0]'}`}>
                      {row.magnetic} ({row.unpaired}e⁻)
                    </span>
                  </td>
                  <td className="px-3 py-2 font-sans text-[11px] text-[#82988C]">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Row({ k, v, hi }: { k: string; v: string; hi?: boolean }) {
  return (
    <div className="flex justify-between gap-2">
      <span className="text-[#82988C]">{k}</span>
      <span className={hi ? 'font-mono-sci font-semibold text-[#39D6A0]' : 'text-[#E8F0EA]'}>{v}</span>
    </div>
  );
}
