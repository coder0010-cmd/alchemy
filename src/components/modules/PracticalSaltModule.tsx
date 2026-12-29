import { CheckCircle2, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { SALT_TESTS } from '../../data/chemistryModules';

export function PracticalSaltModule() {
  const [filter, setFilter] = useState<'All' | 'Anion' | 'Cation'>('All');
  const [unknownIdx, setUnknownIdx] = useState(4); // Fe3+
  const [guess, setGuess] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const unknown = SALT_TESTS[unknownIdx];
  const visibleTests = SALT_TESTS.filter((t) => filter === 'All' || t.type === filter);

  const newUnknown = () => {
    setUnknownIdx((i) => (i + 3) % SALT_TESTS.length);
    setGuess(null);
    setRevealed(false);
  };

  return (
    <div className="a-scroll h-full overflow-y-auto p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono-sci text-[10px] tracking-[0.18em] text-[#39D6A0] uppercase">
            Practical Chemistry · Virtual Qualitative Salt Analysis
          </div>
          <h2 className="mt-0.5 font-display text-xl font-semibold text-[#E8F0EA]">
            Evidence-Based Ion Identification Lab
          </h2>
        </div>

        <button
          type="button"
          onClick={newUnknown}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#39D6A0] px-3.5 py-2 text-xs font-semibold text-[#050B09]"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          New Unknown Sample
        </button>
      </div>

      {/* Unknown Sample Deduction Workbench */}
      <div className="a-glass rounded-2xl p-5 space-y-3">
        <div className="font-mono-sci text-[9.5px] text-amber-300 uppercase">
          Unknown Sample Investigation (Educational Simulation)
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span
            className="h-7 w-7 rounded-full border border-[#E8F0EA]/30"
            style={{ backgroundColor: unknown.precipitateHex }}
            title="Simulated precipitate color"
          />
          <div>
            <div className="text-[#E8F0EA]">
              <strong>Reagent Applied:</strong> {unknown.reagent} ({unknown.group})
            </div>
            <div className="text-[#82988C]">
              <strong>Observation:</strong> {unknown.observation}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {SALT_TESTS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => { setGuess(t.ion); setRevealed(true); }}
              className={`rounded-lg border px-3 py-1.5 font-mono-sci text-xs transition ${
                guess === t.ion
                  ? t.ion === unknown.ion
                    ? 'border-[#39D6A0] bg-[#39D6A0]/20 text-[#39D6A0]'
                    : 'border-red-400 bg-red-500/15 text-red-200'
                  : 'border-[#19362b] bg-[#050B09] text-[#E8F0EA] hover:border-[#39D6A0]'
              }`}
            >
              {t.ion}
            </button>
          ))}
        </div>
        {revealed && (
          <div className="flex items-start gap-2 rounded-xl border border-[#19362b] bg-[#050B09]/90 p-3 text-xs">
            <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${guess === unknown.ion ? 'text-[#39D6A0]' : 'text-amber-300'}`} />
            <div>
              <strong className={guess === unknown.ion ? 'text-[#39D6A0]' : 'text-amber-200'}>
                {guess === unknown.ion ? 'Correct identification!' : `Incorrect — sample was ${unknown.ion}.`}
              </strong>
              <div className="mt-1 font-mono-sci text-[10.5px] text-[#82988C]">{unknown.equation}</div>
            </div>
          </div>
        )}
      </div>

      {/* Reference Matrix */}
      <div className="flex gap-1.5">
        {(['All', 'Anion', 'Cation'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-lg border px-3 py-1 font-mono-sci text-[10px] ${
              filter === f ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]' : 'border-[#19362b] text-[#82988C]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {visibleTests.map((t) => (
          <div key={t.id} className="a-glass-card rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded-full border border-white/20" style={{ backgroundColor: t.precipitateHex }} />
                <span className="font-display text-base font-bold text-[#E8F0EA]">{t.ion}</span>
              </div>
              <span className="font-mono-sci text-[9.5px] text-[#39D6A0]">{t.type} · {t.group}</span>
            </div>
            <div className="text-xs text-[#E8F0EA]">{t.reagent}</div>
            <div className="text-[11px] text-[#82988C]">{t.observation}</div>
            <div className="rounded-lg bg-[#050B09] px-2.5 py-1.5 font-mono-sci text-[10px] text-[#39D6A0]">
              {t.equation}
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-amber-400/25 bg-amber-500/8 px-3.5 py-2.5 text-[10.5px] text-amber-100/85">
        Educational virtual simulation only — not a procedural guide for performing hazardous wet-lab experiments with concentrated acids or H₂S gas.
      </div>
    </div>
  );
}
