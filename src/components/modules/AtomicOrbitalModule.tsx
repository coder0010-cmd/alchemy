import { useMemo, useState } from 'react';
import {
  computeNodeCounts,
  findRadialNodeRadii,
  getOrbitalName,
  sampleRdfCurve,
  validateQuantumNumbers,
} from '../../chem/hydrogenic';
import { OrbitalViewer3D, type OrbitalVisMode } from '../three/OrbitalViewer3D';

export function AtomicOrbitalModule() {
  const [n, setN] = useState(3);
  const [l, setL] = useState(1);
  const [ml, setMl] = useState(0);
  const [mode, setMode] = useState<OrbitalVisMode>('phase');
  const [showNodeSurfaces, setShowNodeSurfaces] = useState(true);
  const [sectionCut, setSectionCut] = useState(true);
  const [pointOpacity, setPointOpacity] = useState(0.85);

  const safeL = Math.min(l, n - 1);
  const safeMl = Math.max(-safeL, Math.min(safeL, ml));
  const check = validateQuantumNumbers(n, safeL, safeMl);
  const nodes = computeNodeCounts(n, safeL);
  const name = getOrbitalName(n, safeL, safeMl);
  const radialRoots = useMemo(() => findRadialNodeRadii(n, safeL, 1), [n, safeL]);
  const rdfCurve = useMemo(() => sampleRdfCurve(n, safeL, 1, 100), [n, safeL]);

  const maxRdf = Math.max(...rdfCurve.map((p) => p.rdf), 1e-6);
  const maxR = rdfCurve[rdfCurve.length - 1]?.r ?? 1;

  return (
    <div className="flex h-full flex-col overflow-hidden lg:flex-row">
      {/* Center 3D Real Hydrogenic Orbital Viewport */}
      <div className="a-grid-bg relative min-h-[290px] flex-1 overflow-hidden">
        <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap gap-2">
          <span className="rounded-full border border-[#39D6A0]/45 bg-[#050B09]/88 px-3 py-1 font-mono-sci text-[10px] font-semibold text-[#39D6A0] backdrop-blur-md">
            {name} · (n={n}, l={safeL}, mₗ={safeMl})
          </span>
          <span className="rounded-full border border-[#19362b] bg-[#050B09]/85 px-3 py-1 font-mono-sci text-[9.5px] text-[#E8F0EA] backdrop-blur-md">
            Exact 1-Electron Hydrogenic ψ
          </span>
        </div>

        <OrbitalViewer3D
          n={n}
          l={safeL}
          ml={safeMl}
          mode={mode}
          showNodeSurfaces={showNodeSurfaces}
          sectionCut={sectionCut}
          pointOpacity={pointOpacity}
        />

        <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap gap-3 rounded-lg bg-[#050B09]/80 px-3 py-1.5 font-mono-sci text-[9px] text-[#82988C] backdrop-blur-md">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#39D6A0]" /> +ψ Phase
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#479ef5]" /> −ψ Phase
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" /> Nodal Surface (ψ = 0)
          </span>
        </div>
      </div>

      {/* Right Quantum Controls, Node Math, & RDF Plot */}
      <aside className="a-glass a-scroll w-full shrink-0 overflow-y-auto border-t border-[#19362b] p-4 space-y-4 lg:w-84 lg:border-t-0 lg:border-l">
        <div>
          <div className="font-mono-sci text-[9.5px] tracking-[0.16em] text-[#39D6A0] uppercase">
            Atomic Structure · Orbital &amp; Node Lab
          </div>
          <h2 className="mt-0.5 font-display text-lg font-semibold text-[#E8F0EA]">
            Hydrogenic Wavefunction Visualizer
          </h2>
        </div>

        {/* Quantum Number Controls */}
        <div className="rounded-xl border border-[#19362b] bg-[#050B09]/85 p-3.5 space-y-3">
          <div>
            <div className="mb-1 flex justify-between font-mono-sci text-[10px]">
              <span className="text-[#82988C]">Principal (n)</span>
              <span className="text-[#39D6A0]">{n}</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 2, 3, 4].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setN(val);
                    if (l >= val) setL(val - 1);
                  }}
                  className={`rounded-lg border py-1 font-mono-sci text-xs ${
                    n === val ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]' : 'border-[#19362b] text-[#82988C]'
                  }`}
                >
                  n={val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between font-mono-sci text-[10px]">
              <span className="text-[#82988C]">Azimuthal (l)</span>
              <span className="text-[#39D6A0]">{safeL} ({['s', 'p', 'd', 'f'][safeL]})</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {Array.from({ length: n }, (_, val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setL(val);
                    setMl(0);
                  }}
                  className={`rounded-lg border py-1 font-mono-sci text-xs ${
                    safeL === val ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]' : 'border-[#19362b] text-[#82988C]'
                  }`}
                >
                  {['s', 'p', 'd', 'f'][val]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between font-mono-sci text-[10px]">
              <span className="text-[#82988C]">Magnetic (mₗ)</span>
              <span className="text-[#39D6A0]">{safeMl}</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: 2 * safeL + 1 }, (_, i) => i - safeL).map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setMl(val)}
                  className={`rounded-lg border px-2 py-1 font-mono-sci text-[10.5px] ${
                    safeMl === val ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]' : 'border-[#19362b] text-[#82988C]'
                  }`}
                >
                  {val > 0 ? `+${val}` : val}
                </button>
              ))}
            </div>
          </div>
          {!check.valid && <div className="text-[11px] text-red-300">{check.error}</div>}
        </div>

        {/* Visualization Mode */}
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              { id: 'wavefunction', label: 'Wavefunction' },
              { id: 'probability', label: 'Probability |ψ|²' },
              { id: 'phase', label: 'Orbital Phase' },
              { id: 'nodes', label: 'Nodal Surfaces' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-xl border px-2 py-1.5 font-mono-sci text-[10px] transition ${
                mode === m.id
                  ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]'
                  : 'border-[#19362b] bg-[#050B09] text-[#82988C]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowNodeSurfaces((v) => !v)}
            className={`flex-1 rounded-lg border px-2.5 py-1.5 font-mono-sci text-[9.5px] ${
              showNodeSurfaces ? 'border-amber-400/50 bg-amber-500/12 text-amber-200' : 'border-[#19362b] text-[#82988C]'
            }`}
          >
            {showNodeSurfaces ? 'Nodes ON' : 'Nodes OFF'}
          </button>
          <button
            type="button"
            onClick={() => setSectionCut((v) => !v)}
            className={`flex-1 rounded-lg border px-2.5 py-1.5 font-mono-sci text-[9.5px] ${
              sectionCut ? 'border-[#39D6A0]/60 bg-[#39D6A0]/12 text-[#39D6A0]' : 'border-[#19362b] text-[#82988C]'
            }`}
          >
            {sectionCut ? 'Section Cut ON' : 'Section Cut OFF'}
          </button>
        </div>

        <label className="block space-y-1">
          <div className="flex justify-between font-mono-sci text-[9.5px] text-[#82988C]">
            <span>Cloud Opacity</span>
            <span className="text-[#39D6A0]">{Math.round(pointOpacity * 100)}%</span>
          </div>
          <input
            type="range"
            min={0.25}
            max={1}
            step={0.05}
            value={pointOpacity}
            onChange={(e) => setPointOpacity(Number(e.target.value))}
            className="a-range w-full"
          />
        </label>

        {/* Exact Node Formulas */}
        <div className="grid grid-cols-3 gap-1.5 text-center font-mono-sci">
          <div className="rounded-xl border border-[#19362b] bg-[#050B09] p-2">
            <div className="text-[8.5px] text-[#82988C]">Total (n−1)</div>
            <div className="text-lg font-bold text-[#E8F0EA]">{nodes.totalNodes}</div>
          </div>
          <div className="rounded-xl border border-[#19362b] bg-[#050B09] p-2">
            <div className="text-[8.5px] text-[#82988C]">Angular (l)</div>
            <div className="text-lg font-bold text-[#39D6A0]">{nodes.angularNodes}</div>
          </div>
          <div className="rounded-xl border border-[#19362b] bg-[#050B09] p-2">
            <div className="text-[8.5px] text-[#82988C]">Radial (n−l−1)</div>
            <div className="text-lg font-bold text-amber-300">{nodes.radialNodes}</div>
          </div>
        </div>

        {radialRoots.length > 0 && (
          <div className="rounded-lg border border-amber-400/25 bg-amber-500/8 px-3 py-2 font-mono-sci text-[10px] text-amber-100">
            Radial node radii (R=0):{' '}
            <strong>{radialRoots.map((r) => `${r.toFixed(2)} a₀`).join(', ')}</strong>
          </div>
        )}

        {/* Radial Distribution Function SVG */}
        <div className="rounded-xl border border-[#19362b] bg-[#050B09]/90 p-3 space-y-1.5">
          <div className="font-mono-sci text-[9px] text-[#39D6A0] uppercase">
            Radial Distribution 4π r² [R_{n},{safeL}(r)]²
          </div>
          <svg width="100%" height="96" viewBox="0 0 260 96">
            <line x1="10" y1="86" x2="255" y2="86" stroke="#19362b" strokeWidth="1" />
            <path
              d={rdfCurve
                .map((pt, i) => {
                  const x = 10 + (pt.r / maxR) * 245;
                  const y = 84 - (pt.rdf / maxRdf) * 72;
                  return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                })
                .join(' ')}
              fill="none"
              stroke="#39D6A0"
              strokeWidth="2"
            />
            {radialRoots.map((root, i) => {
              const x = 10 + (root / maxR) * 245;
              return (
                <circle key={i} cx={x} cy={84} r="3.5" fill="#f59e0b" />
              );
            })}
          </svg>
          <p className="text-[10px] leading-snug text-[#82988C]">
            <strong className="text-[#E8F0EA]">Node ≠ Lobe:</strong> A node is where ψ = 0 (amber
            spheres/markers). Lobes are high-magnitude antinode regions.
          </p>
        </div>
      </aside>
    </div>
  );
}
