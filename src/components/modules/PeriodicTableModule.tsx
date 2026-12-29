import { useMemo, useState } from 'react';
import { PERIODIC_ELEMENTS, type ElementCategory, type PeriodicElement } from '../../data/periodicTable';

type HeatmapMode = 'category' | 'en' | 'radius' | 'ie1';

const CAT_COLORS: Record<ElementCategory, string> = {
  alkali: '#ef4444',
  alkaline: '#f97316',
  transition: '#eab308',
  'post-transition': '#34d399',
  metalloid: '#2dd4bf',
  nonmetal: '#39D6A0',
  halogen: '#38bdf8',
  noble: '#818cf8',
  lanthanide: '#c084fc',
  actinide: '#f472b6',
};

function heatColor(el: PeriodicElement, mode: HeatmapMode): string {
  if (mode === 'category') return `${CAT_COLORS[el.category]}28`;
  const val = mode === 'en' ? el.en : mode === 'radius' ? el.radiusPm : el.ie1Kj;
  if (val === null) return 'rgba(25,54,43,0.22)';
  const [min, max] =
    mode === 'en' ? [0.7, 4.0] : mode === 'radius' ? [28, 260] : [375, 2400];
  const t = Math.max(0, Math.min(1, (val - min) / (max - min)));
  return `rgba(57, 214, 160, ${(0.08 + t * 0.62).toFixed(2)})`;
}

export function PeriodicTableModule() {
  const [mode, setMode] = useState<HeatmapMode>('category');
  const [selected, setSelected] = useState<PeriodicElement>(
    PERIODIC_ELEMENTS.find((e) => e.z === 24) ?? PERIODIC_ELEMENTS[0],
  );
  const [compare, setCompare] = useState<PeriodicElement>(
    PERIODIC_ELEMENTS.find((e) => e.z === 29) ?? PERIODIC_ELEMENTS[1],
  );

  const exceptions = useMemo(() => PERIODIC_ELEMENTS.filter((e) => e.exception), []);

  return (
    <div className="a-scroll h-full overflow-y-auto p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono-sci text-[10px] tracking-[0.18em] text-[#39D6A0] uppercase">
            Periodic Table Intelligence · 118 IUPAC Elements
          </div>
          <h2 className="mt-0.5 font-display text-xl font-semibold text-[#E8F0EA]">
            Interactive Periodic Table &amp; Heatmaps
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'category', label: 'Block / Family' },
              { id: 'en', label: 'Electronegativity' },
              { id: 'radius', label: 'Atomic Radius' },
              { id: 'ie1', label: 'Ionisation Energy (IE₁)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`rounded-xl border px-3 py-1.5 font-mono-sci text-[10px] transition ${
                mode === item.id
                  ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]'
                  : 'border-[#19362b] bg-[#050B09] text-[#82988C] hover:text-[#E8F0EA]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 18-Column CSS Grid Periodic Table */}
      <div className="a-glass-card a-scroll overflow-x-auto rounded-2xl p-3">
        <div
          className="grid gap-1"
          style={{
            gridTemplateColumns: 'repeat(18, minmax(44px, 1fr))',
            gridTemplateRows: 'repeat(9, 48px)',
            minWidth: '860px',
          }}
        >
          {PERIODIC_ELEMENTS.map((el) => {
            const isSel = selected.z === el.z;
            const isCmp = compare.z === el.z;
            return (
              <button
                key={el.z}
                type="button"
                onClick={(e) => (e.shiftKey ? setCompare(el) : setSelected(el))}
                style={{
                  gridColumn: el.group,
                  gridRow: el.period,
                  backgroundColor: heatColor(el, mode),
                  borderColor: isSel ? '#39D6A0' : isCmp ? '#5eead4' : el.exception ? 'rgba(245,158,11,0.55)' : '#19362b',
                }}
                title={`${el.name} (Z=${el.z}) — Shift+click to compare`}
                className="flex flex-col items-center justify-center rounded-md border p-0.5 transition hover:scale-105 hover:border-[#39D6A0]"
              >
                <span className="font-mono-sci text-[7.5px] text-[#82988C] leading-none">{el.z}</span>
                <span className="font-display text-xs font-bold text-[#E8F0EA] leading-tight">{el.symbol}</span>
                <span className="font-mono-sci text-[7px] text-[#39D6A0] leading-none">
                  {mode === 'en' ? el.en ?? '—' : mode === 'radius' ? el.radiusPm ?? '—' : mode === 'ie1' ? el.ie1Kj ?? '—' : ''}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-2 font-mono-sci text-[9px] text-[#82988C]">
          Amber border = classic JEE exception. Click to inspect; Shift+Click to set comparison element.
        </div>
      </div>

      {/* Selected vs Comparison Inspector */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ElementCard el={selected} label="Primary Selected Element" />
        <ElementCard el={compare} label="Comparison Element (Shift+Click)" />
      </div>

      {/* High-Yield JEE Exceptions Strip */}
      <div className="a-glass-card rounded-2xl p-4 space-y-2.5">
        <div className="font-mono-sci text-[9.5px] text-amber-300 uppercase">
          Verified High-Yield JEE Periodic Exceptions ({exceptions.length})
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {exceptions.map((el) => (
            <button
              key={el.z}
              type="button"
              onClick={() => setSelected(el)}
              className="rounded-xl border border-[#19362b] bg-[#050B09]/85 p-2.5 text-left transition hover:border-amber-400/50"
            >
              <div className="font-mono-sci text-[10px] text-amber-300">
                {el.z} · {el.symbol} ({el.name})
              </div>
              <div className="mt-0.5 text-[11px] text-[#82988C]">{el.exception}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ElementCard({ el, label }: { el: PeriodicElement; label: string }) {
  return (
    <div className="a-glass-card rounded-2xl p-4 space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono-sci text-[9px] text-[#39D6A0] uppercase">{label}</div>
          <div className="font-display text-lg font-bold text-[#E8F0EA]">
            {el.z} · {el.name} ({el.symbol})
          </div>
        </div>
        <span className="rounded-lg border border-[#19362b] bg-[#050B09] px-2.5 py-1 font-mono-sci text-[10px] capitalize text-[#82988C]">
          {el.category}
        </span>
      </div>
      <div className="rounded-lg bg-[#050B09] px-3 py-1.5 font-mono-sci text-[11px] text-[#39D6A0]">
        {el.config}
      </div>
      <div className="grid grid-cols-2 gap-2 font-mono-sci text-[10.5px] sm:grid-cols-4">
        <Mini label="Mass" value={`${el.mass} u`} />
        <Mini label="Pauling EN" value={el.en !== null ? `${el.en}` : '—'} />
        <Mini label="Radius" value={el.radiusPm !== null ? `${el.radiusPm} pm` : '—'} />
        <Mini label="IE₁" value={el.ie1Kj !== null ? `${el.ie1Kj} kJ` : '—'} />
      </div>
      {el.exception && (
        <div className="rounded-lg border border-amber-400/30 bg-amber-500/8 px-3 py-1.5 text-[11px] text-amber-200">
          JEE Note: {el.exception}
        </div>
      )}
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#19362b] bg-[#050B09] px-2 py-1.5">
      <div className="text-[8px] text-[#82988C] uppercase">{label}</div>
      <div className="font-semibold text-[#E8F0EA]">{value}</div>
    </div>
  );
}
