import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  Tag,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { REACTION_LIBRARY } from '../../chem/reactions';
import type { AtomNode } from '../../chem/types';
import { validateReactionMechanism } from '../../chem/validator';
import { MoleculeViewer3D } from '../three/MoleculeViewer3D';

export function OrganicMechanismsModule() {
  const [selectedId, setSelectedId] = useState(REACTION_LIBRARY[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [speedMs, setSpeedMs] = useState(1400);
  const [showArrows, setShowArrows] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [selectedAtom, setSelectedAtom] = useState<AtomNode | null>(null);

  const rxn = REACTION_LIBRARY.find((r) => r.id === selectedId) ?? REACTION_LIBRARY[0];
  const validation = useMemo(() => validateReactionMechanism(rxn), [rxn]);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
    setSelectedAtom(null);
  }, [selectedId]);

  useEffect(() => {
    if (!playing || rxn.steps.length <= 1) return;
    const id = window.setTimeout(() => {
      setStepIdx((prev) => {
        const next = reverse ? prev - 1 : prev + 1;
        if (next < 0 || next >= rxn.steps.length) {
          setPlaying(false);
          return Math.max(0, Math.min(rxn.steps.length - 1, prev));
        }
        return next;
      });
    }, speedMs);
    return () => window.clearTimeout(id);
  }, [playing, reverse, stepIdx, rxn.steps.length, speedMs]);

  const step = rxn.steps[Math.min(stepIdx, Math.max(0, rxn.steps.length - 1))];

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
        {/* Left Reaction Inventory */}
        <aside className="a-glass a-scroll flex w-full shrink-0 flex-col border-b border-[#19362b] lg:w-64 lg:border-r lg:border-b-0">
          <div className="border-b border-[#19362b] px-4 py-3">
            <div className="font-mono-sci text-[9.5px] font-semibold tracking-[0.16em] text-[#39D6A0] uppercase">
              Reaction Inventory
            </div>
            <div className="text-[10px] text-[#82988C]">
              {REACTION_LIBRARY.filter((r) => r.status !== 'Unsupported').length} Validated ·{' '}
              {REACTION_LIBRARY.filter((r) => r.status === 'Unsupported').length} Unsupported
            </div>
          </div>
          <div className="a-scroll flex gap-1.5 overflow-x-auto p-2.5 lg:flex-1 lg:flex-col lg:overflow-y-auto">
            {REACTION_LIBRARY.map((item) => {
              const active = item.id === rxn.id;
              const unsupported = item.status === 'Unsupported';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`shrink-0 rounded-xl border p-2.5 text-left transition lg:w-full ${
                    active
                      ? 'border-[#39D6A0]/60 bg-[#091B15] text-[#E8F0EA]'
                      : 'border-[#19362b]/70 bg-[#050B09]/70 text-[#82988C] hover:border-[#39D6A0]/35 hover:text-[#E8F0EA]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 font-mono-sci text-[8.5px]">
                    <span className="text-[#39D6A0]">{item.code}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 uppercase ${
                        unsupported
                          ? 'bg-red-500/15 text-red-300'
                          : 'bg-[#39D6A0]/15 text-[#39D6A0]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-1 truncate text-[11.5px] font-medium text-[#E8F0EA]">
                    {item.name}
                  </div>
                  <div className="truncate font-mono-sci text-[9px] text-[#82988C]">
                    {item.category}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center 3D Molecular Mechanism Viewport */}
        <section className="a-grid-bg relative flex min-h-[260px] flex-1 flex-col overflow-hidden">
          {rxn.status === 'Unsupported' || !step ? (
            <div className="flex h-full items-center justify-center p-6 text-center">
              <div className="a-glass max-w-md rounded-2xl border-red-400/35 p-6 space-y-3">
                <AlertTriangle className="mx-auto h-7 w-7 text-amber-300" />
                <div className="font-mono-sci text-[10px] tracking-[0.16em] text-red-300 uppercase">
                  Explicitly Marked UNSUPPORTED
                </div>
                <h3 className="font-display text-lg font-semibold text-[#E8F0EA]">{rxn.name}</h3>
                <p className="text-xs leading-relaxed text-[#82988C]">{rxn.unsupportedReason}</p>
                <div className="font-mono-sci text-[9.5px] text-[#39D6A0]">
                  Ref: {rxn.reference}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#39D6A0]/45 bg-[#050B09]/88 px-3 py-1 font-mono-sci text-[9.5px] text-[#39D6A0] uppercase backdrop-blur-md">
                  Step {step.index + 1}/{rxn.steps.length} · {step.stage}
                </span>
                <span className="rounded-full border border-[#19362b] bg-[#050B09]/85 px-3 py-1 font-mono-sci text-[9.5px] text-[#E8F0EA] backdrop-blur-md">
                  {rxn.equation}
                </span>
              </div>

              <div className="absolute top-3 right-3 z-10 flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowArrows((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1 font-mono-sci text-[9.5px] backdrop-blur-md transition ${
                    showArrows ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]' : 'border-[#19362b] bg-[#050B09]/80 text-[#82988C]'
                  }`}
                >
                  e⁻ Arrows
                </button>
                <button
                  type="button"
                  onClick={() => setShowLabels((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono-sci text-[9.5px] backdrop-blur-md transition ${
                    showLabels ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]' : 'border-[#19362b] bg-[#050B09]/80 text-[#82988C]'
                  }`}
                >
                  <Tag className="h-3 w-3" />
                  Labels
                </button>
              </div>

              <div className="flex-1">
                <MoleculeViewer3D
                  atoms={step.atoms}
                  bonds={step.bonds}
                  arrows={step.arrows}
                  showArrows={showArrows}
                  showLabels={showLabels}
                  selectedAtomId={selectedAtom?.id ?? null}
                  onSelectAtom={setSelectedAtom}
                  cameraPos={[0.3, 2.0, 8.8]}
                />
              </div>

              {/* Electron legend */}
              <div className="pointer-events-none absolute bottom-2 left-3 flex flex-wrap gap-3 rounded-lg bg-[#050B09]/75 px-2.5 py-1 font-mono-sci text-[8.5px] text-[#82988C]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#39D6A0]" /> Forming / 2e⁻ Full Arrow
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-amber-400" /> Breaking / 1e⁻ Fishhook
                </span>
              </div>
            </>
          )}
        </section>

        {/* Right Scientific Inspector & Validation Panel */}
        <aside className="a-glass a-scroll w-full shrink-0 overflow-y-auto border-t border-[#19362b] p-4 space-y-3.5 lg:w-80 lg:border-t-0 lg:border-l">
          <div>
            <div className="font-mono-sci text-[9px] tracking-[0.14em] text-[#39D6A0] uppercase">
              {rxn.code} · {rxn.status}
            </div>
            <h2 className="mt-0.5 font-display text-base font-semibold text-[#E8F0EA]">
              {step ? step.title : rxn.name}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#82988C]">
              {step ? step.explanation : rxn.unsupportedReason}
            </p>
          </div>

          {step && (
            <div className="rounded-xl border border-[#19362b] bg-[#050B09]/85 p-3 space-y-1.5 text-[11px]">
              <div><strong className="text-[#E8F0EA]">Geometry:</strong> <span className="text-[#82988C]">{step.geometryNote}</span></div>
              <div><strong className="text-[#E8F0EA]">Stereochemistry:</strong> <span className="text-[#82988C]">{rxn.stereochemistry}</span></div>
              <div><strong className="text-[#E8F0EA]">Conditions:</strong> <span className="text-[#82988C]">{rxn.conditions}</span></div>
            </div>
          )}

          {selectedAtom && (
            <div className="rounded-xl border border-[#39D6A0]/45 bg-[#091B15] p-3 font-mono-sci text-[10px] space-y-1">
              <div className="text-[#39D6A0] uppercase">Selected Atom Inspector</div>
              <div className="text-[#E8F0EA]">{selectedAtom.id} ({selectedAtom.element})</div>
              <div className="text-[#82988C]">
                Charge: {selectedAtom.formalCharge ?? 0} · Lone pairs: {selectedAtom.lonePairs ?? 0}
                {selectedAtom.role ? ` · Role: ${selectedAtom.role}` : ''}
              </div>
              <div className="text-[#82988C]">
                Coords: [{selectedAtom.position.map((v) => v.toFixed(2)).join(', ')}] Å
              </div>
            </div>
          )}

          {/* Automated Conservation Validation Report */}
          {rxn.status !== 'Unsupported' && (
            <div className="rounded-xl border border-[#19362b] bg-[#050B09]/90 p-3 space-y-2">
              <div className="flex items-center justify-between font-mono-sci text-[9px] uppercase">
                <span className="text-[#39D6A0]">Automated Validation Report</span>
                <span className={validation.allPassed ? 'text-[#39D6A0]' : 'text-red-300'}>
                  {validation.reactantFormula} → {validation.productFormula}
                </span>
              </div>
              <ul className="space-y-1">
                {validation.checks.map((c) => (
                  <li key={c.name} className="flex items-start gap-1.5 text-[10.5px]">
                    <CheckCircle2 className={`mt-0.5 h-3 w-3 shrink-0 ${c.passed ? 'text-[#39D6A0]' : 'text-red-400'}`} />
                    <div>
                      <span className="font-medium text-[#E8F0EA]">{c.name}:</span>{' '}
                      <span className="text-[#82988C]">{c.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="font-mono-sci text-[9px] leading-relaxed text-[#82988C]">
            <div>{rxn.energyNote}</div>
            <div className="mt-1 text-[#39D6A0]/80">Ref: {rxn.reference}</div>
          </div>
        </aside>
      </div>

      {/* Bottom Molecular Time Machine & Energy Coordinate */}
      {rxn.steps.length > 0 && (
        <div className="a-glass flex shrink-0 flex-col gap-3 border-t border-[#19362b] px-4 py-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => { setPlaying(false); setStepIdx(0); }}
              title="Reset Timeline"
              className="rounded-lg border border-[#19362b] bg-[#050B09] p-2 text-[#82988C] hover:text-[#E8F0EA]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => { setPlaying(false); setStepIdx((s) => Math.max(0, s - 1)); }}
              disabled={stepIdx === 0}
              aria-label="Previous step"
              className="rounded-lg border border-[#19362b] bg-[#050B09] p-2 text-[#E8F0EA] disabled:opacity-35"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setReverse(false);
                if (stepIdx >= rxn.steps.length - 1) setStepIdx(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#39D6A0] px-3 py-1.5 text-xs font-semibold text-[#050B09]"
            >
              {playing && !reverse ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing && !reverse ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => {
                setReverse(true);
                if (stepIdx <= 0) setStepIdx(rxn.steps.length - 1);
                setPlaying(true);
              }}
              title="Reverse playback"
              className="inline-flex items-center gap-1 rounded-lg border border-[#19362b] bg-[#050B09] px-2.5 py-1.5 text-[11px] text-[#E8F0EA] hover:border-[#39D6A0]"
            >
              <SkipBack className="h-3.5 w-3.5" />
              Rev
            </button>
            <button
              type="button"
              onClick={() => { setPlaying(false); setStepIdx((s) => Math.min(rxn.steps.length - 1, s + 1)); }}
              disabled={stepIdx >= rxn.steps.length - 1}
              aria-label="Next step"
              className="rounded-lg border border-[#19362b] bg-[#050B09] p-2 text-[#E8F0EA] disabled:opacity-35"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <select
              aria-label="Animation speed"
              value={speedMs}
              onChange={(e) => setSpeedMs(Number(e.target.value))}
              className="ml-1 rounded-lg border border-[#19362b] bg-[#050B09] px-2 py-1.5 font-mono-sci text-[10px] text-[#82988C]"
            >
              <option value={2000}>0.5× Speed</option>
              <option value={1400}>1× Speed</option>
              <option value={750}>2× Speed</option>
            </select>
          </div>

          {/* Interactive SVG Qualitative Energy Profile */}
          <div className="flex items-center gap-3">
            <span className="hidden font-mono-sci text-[9px] text-[#82988C] uppercase sm:inline">
              Reaction Coordinate (Qualitative)
            </span>
            <svg width="260" height="54" viewBox="0 0 260 54" className="overflow-visible rounded-lg border border-[#19362b] bg-[#050B09]/90 px-2">
              {(() => {
                const pts = rxn.steps.map((st, idx) => ({
                  x: 20 + (rxn.steps.length === 1 ? 110 : (idx / (rxn.steps.length - 1)) * 220),
                  y: 46 - (st.relativeEnergy / 100) * 36,
                  idx,
                  stage: st.stage,
                }));
                const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                return (
                  <>
                    <path d={d} fill="none" stroke="#39D6A0" strokeWidth="1.8" opacity="0.7" />
                    {pts.map((p) => (
                      <circle
                        key={p.idx}
                        cx={p.x}
                        cy={p.y}
                        r={p.idx === stepIdx ? 5.5 : 3.5}
                        fill={p.idx === stepIdx ? '#39D6A0' : '#091B15'}
                        stroke="#39D6A0"
                        strokeWidth={1.6}
                        className="cursor-pointer"
                        onClick={() => { setPlaying(false); setStepIdx(p.idx); }}
                      />
                    ))}
                  </>
                );
              })()}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
