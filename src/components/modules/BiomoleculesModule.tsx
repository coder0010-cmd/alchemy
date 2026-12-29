import { useState } from 'react';
import { BIOMOLECULES } from '../../data/chemistryModules';
import { MoleculeViewer3D } from '../three/MoleculeViewer3D';

export function BiomoleculesModule() {
  const [selectedId, setSelectedId] = useState(BIOMOLECULES[0].id);
  const mol = BIOMOLECULES.find((b) => b.id === selectedId) ?? BIOMOLECULES[0];

  return (
    <div className="a-scroll h-full overflow-y-auto p-4 sm:p-6 space-y-5">
      <div>
        <div className="font-mono-sci text-[10px] tracking-[0.18em] text-[#39D6A0] uppercase">
          Biomolecules 3D Studio · Carbohydrates &amp; Amino Acids
        </div>
        <h2 className="mt-0.5 font-display text-xl font-semibold text-[#E8F0EA]">
          Biomolecular Structure Explorer
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {BIOMOLECULES.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setSelectedId(b.id)}
            className={`rounded-xl border px-3 py-1.5 text-xs transition ${
              b.id === mol.id
                ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]'
                : 'border-[#19362b] bg-[#050B09] text-[#82988C] hover:text-[#E8F0EA]'
            }`}
          >
            {b.name.split(' (')[0]}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="a-glass a-grid-bg h-[380px] overflow-hidden rounded-2xl lg:col-span-8 lg:h-[440px]">
          <MoleculeViewer3D atoms={mol.atoms} bonds={mol.bonds} showArrows={false} cameraPos={[1.2, 1.8, 5.5]} />
        </div>
        <div className="a-glass-card rounded-2xl p-5 space-y-3 lg:col-span-4">
          <div className="font-mono-sci text-[9.5px] text-[#39D6A0] uppercase">{mol.category}</div>
          <h3 className="font-display text-lg font-semibold text-[#E8F0EA]">{mol.name}</h3>
          <div className="rounded-lg bg-[#050B09] px-3 py-1.5 font-mono-sci text-xs text-[#39D6A0]">
            Formula: {mol.formula}
          </div>
          <p className="text-xs leading-relaxed text-[#82988C]">{mol.note}</p>
          <div className="rounded-xl border border-amber-400/25 bg-amber-500/8 p-3 text-[10.5px] text-amber-100/85">
            Simplified educational heavy-atom coordinates illustrating anomeric geometry, zwitterionic charge, and amide planarity (not a crystallographic PDB refinement).
          </div>
        </div>
      </div>
    </div>
  );
}
