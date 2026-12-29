import { useMemo, useState } from 'react';
import type { AtomNode, BondEdge } from '../../chem/types';
import { COORDINATION_COMPLEXES } from '../../data/chemistryModules';
import { MoleculeViewer3D } from '../three/MoleculeViewer3D';

export function CoordinationLabModule() {
  const [selectedId, setSelectedId] = useState(COORDINATION_COMPLEXES[0].id);
  const comp = COORDINATION_COMPLEXES.find((c) => c.id === selectedId) ?? COORDINATION_COMPLEXES[0];

  const { atoms, bonds } = useMemo(() => {
    const coords: Array<[number, number, number]> =
      comp.geometry === 'Octahedral'
        ? [[1.6, 0, 0], [-1.6, 0, 0], [0, 1.6, 0], [0, -1.6, 0], [0, 0, 1.6], [0, 0, -1.6]]
        : comp.geometry === 'Square Planar'
          ? [[1.6, 0, 0], [-1.6, 0, 0], [0, 0, 1.6], [0, 0, -1.6]]
          : [[1.0, 1.0, 1.0], [-1.0, -1.0, 1.0], [-1.0, 1.0, -1.0], [1.0, -1.0, -1.0]];

    const a: AtomNode[] = [
      { id: 'M', element: comp.metal, position: [0, 0, 0], label: `${comp.metal} (d${comp.dCount})` },
      ...coords.map((pos, i) => ({
        id: `L${i}`,
        element: comp.ligand,
        position: pos,
        label: `L${i + 1}`,
      })),
    ];
    const b: BondEdge[] = coords.map((_, i) => ({
      id: `cb${i}`,
      from: 'M',
      to: `L${i}`,
      order: 1,
    }));
    return { atoms: a, bonds: b };
  }, [comp]);

  const mu = Math.sqrt(comp.unpaired * (comp.unpaired + 2));

  return (
    <div className="a-scroll h-full overflow-y-auto p-4 sm:p-6 space-y-5">
      <div>
        <div className="font-mono-sci text-[10px] tracking-[0.18em] text-[#39D6A0] uppercase">
          Coordination Chemistry · Crystal Field Theory &amp; Magnetism
        </div>
        <h2 className="mt-0.5 font-display text-xl font-semibold text-[#E8F0EA]">
          Coordination Compound 3D Lab
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {COORDINATION_COMPLEXES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedId(c.id)}
            className={`rounded-xl border px-3 py-1.5 font-mono-sci text-xs transition ${
              c.id === comp.id
                ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]'
                : 'border-[#19362b] bg-[#050B09] text-[#82988C] hover:text-[#E8F0EA]'
            }`}
          >
            {c.formula}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="a-glass a-grid-bg h-[360px] overflow-hidden rounded-2xl lg:col-span-7 lg:h-[420px]">
          <MoleculeViewer3D atoms={atoms} bonds={bonds} showArrows={false} cameraPos={[2.4, 2.0, 5.2]} />
        </div>
        <div className="a-glass-card rounded-2xl p-4 space-y-3 lg:col-span-5">
          <div className="font-mono-sci text-[9.5px] text-[#39D6A0] uppercase">
            {comp.geometry} · {comp.spin}
          </div>
          <div className="font-display text-xl font-bold text-[#E8F0EA]">{comp.formula}</div>
          <div className="grid grid-cols-2 gap-2 font-mono-sci text-xs">
            <Box k="d-Electrons" v={`d${comp.dCount}`} />
            <Box k="Unpaired (n)" v={`${comp.unpaired}`} hi />
            <Box k="μ_spin-only" v={`${mu.toFixed(2)} BM`} hi />
            <Box k="Magnetism" v={comp.unpaired > 0 ? 'Paramagnetic' : 'Diamagnetic'} />
          </div>

          <div className="rounded-xl border border-[#19362b] bg-[#050B09]/90 p-3.5 space-y-2 text-xs">
            <div className="font-mono-sci text-[9.5px] text-[#39D6A0] uppercase">
              Crystal Field Splitting (Δ₀) Filling
            </div>
            <div className="flex justify-between font-mono-sci">
              <span className="text-[#82988C]">Higher Energy (e_g / t₂)</span>
              <span className="text-[#E8F0EA]">{comp.eg} e⁻</span>
            </div>
            <div className="flex justify-between font-mono-sci">
              <span className="text-[#82988C]">Lower Energy (t₂g / e)</span>
              <span className="text-[#39D6A0]">{comp.t2g} e⁻</span>
            </div>
            <p className="pt-1 text-[11px] text-[#82988C]">
              Color hint: <strong className="text-[#E8F0EA]">{comp.colorHint}</strong>
            </p>
            <p className="text-[11px] text-[#82988C]">
              Isomerism: <strong className="text-[#E8F0EA]">{comp.isomerism}</strong>
            </p>
          </div>
          <div className="text-[10.5px] text-[#82988C]">
            Spectrochemical series excerpt: <span className="font-mono-sci text-[#E8F0EA]">I⁻ &lt; Br⁻ &lt; Cl⁻ &lt; F⁻ &lt; H₂O &lt; NH₃ &lt; en &lt; CN⁻ &lt; CO</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Box({ k, v, hi }: { k: string; v: string; hi?: boolean }) {
  return (
    <div className="rounded-lg border border-[#19362b] bg-[#050B09] p-2.5">
      <div className="text-[9px] text-[#82988C]">{k}</div>
      <div className={`font-semibold ${hi ? 'text-[#39D6A0]' : 'text-[#E8F0EA]'}`}>{v}</div>
    </div>
  );
}
