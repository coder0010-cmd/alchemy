import { useState } from 'react';

export function PhysicalChemModule() {
  // Thermodynamics: ΔG = ΔH - TΔS
  const [dH, setDH] = useState(-92.4); // kJ/mol (Haber process)
  const [dS, setDS] = useState(-198.8); // J/(mol·K)
  const [tempK, setTempK] = useState(298);
  const dG = dH - (tempK * dS) / 1000;

  // Arrhenius: k = A * exp(-Ea / RT)
  const [eaKj, setEaKj] = useState(50);
  const [arrT, setArrT] = useState(300);
  const R = 8.314;
  const kRatio = Math.exp((-eaKj * 1000) / (R * arrT)) / Math.exp((-eaKj * 1000) / (R * 300));

  // Nernst Equation (298 K): E = E0 - (0.0591 / n) * log10(Q)
  const [e0, setE0] = useState(1.1); // Daniell cell
  const [nE, setNE] = useState(2);
  const [logQ, setLogQ] = useState(0);
  const eCell = e0 - (0.0591 / nE) * logQ;

  // Buffer: pH = pKa + log10([A-]/[HA])
  const [pKa, setPKa] = useState(4.76); // acetic acid
  const [saltRatio, setSaltRatio] = useState(1.0);
  const pH = pKa + Math.log10(Math.max(0.01, saltRatio));

  return (
    <div className="a-scroll h-full overflow-y-auto p-4 sm:p-6 space-y-5">
      <div>
        <div className="font-mono-sci text-[10px] tracking-[0.18em] text-[#39D6A0] uppercase">
          Physical Chemistry · Exact Analytical Models
        </div>
        <h2 className="mt-0.5 font-display text-xl font-semibold text-[#E8F0EA]">
          Thermodynamics, Kinetics, Electrochemistry &amp; Equilibrium
        </h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Gibbs Free Energy */}
        <div className="a-glass-card rounded-2xl p-5 space-y-3">
          <div className="font-mono-sci text-[9.5px] text-[#39D6A0] uppercase">
            Thermodynamics · ΔG = ΔH − TΔS
          </div>
          <div className="text-2xl font-display font-bold text-[#E8F0EA]">
            ΔG = <span className={dG < 0 ? 'text-[#39D6A0]' : 'text-amber-300'}>{dG.toFixed(2)} kJ/mol</span>
          </div>
          <div className="font-mono-sci text-[10px] text-[#82988C]">
            {dG < 0 ? 'Spontaneous (ΔG < 0)' : dG === 0 ? 'At Equilibrium (ΔG = 0)' : 'Non-spontaneous (ΔG > 0)'}
          </div>
          <Slider label="ΔH (kJ/mol)" min={-200} max={200} step={1} value={dH} onChange={setDH} />
          <Slider label="ΔS (J/mol·K)" min={-300} max={300} step={1} value={dS} onChange={setDS} />
          <Slider label="Temperature T (K)" min={100} max={1200} step={5} value={tempK} onChange={setTempK} />
        </div>

        {/* Arrhenius Kinetics */}
        <div className="a-glass-card rounded-2xl p-5 space-y-3">
          <div className="font-mono-sci text-[9.5px] text-[#39D6A0] uppercase">
            Chemical Kinetics · Arrhenius k(T) / k(300 K)
          </div>
          <div className="text-2xl font-display font-bold text-[#39D6A0]">
            {kRatio >= 1000 || kRatio < 0.01 ? kRatio.toExponential(2) : kRatio.toFixed(2)}× rate
          </div>
          <div className="font-mono-sci text-[10px] text-[#82988C]">
            k = A · exp(−Eₐ / RT), R = 8.314 J·mol⁻¹·K⁻¹
          </div>
          <Slider label="Activation Energy Eₐ (kJ/mol)" min={10} max={120} step={2} value={eaKj} onChange={setEaKj} />
          <Slider label="Temperature T (K)" min={250} max={600} step={5} value={arrT} onChange={setArrT} />
        </div>

        {/* Nernst Electrochemistry */}
        <div className="a-glass-card rounded-2xl p-5 space-y-3">
          <div className="font-mono-sci text-[9.5px] text-[#39D6A0] uppercase">
            Electrochemistry · Nernst Equation (298 K)
          </div>
          <div className="text-2xl font-display font-bold text-[#E8F0EA]">
            E_cell = <span className={eCell > 0 ? 'text-[#39D6A0]' : 'text-red-300'}>{eCell.toFixed(3)} V</span>
          </div>
          <div className="font-mono-sci text-[10px] text-[#82988C]">
            E = E° − (0.0591 / n) · log₁₀(Q)
          </div>
          <Slider label="E° (V)" min={-1.5} max={2.5} step={0.05} value={e0} onChange={setE0} />
          <Slider label="Electrons transferred (n)" min={1} max={6} step={1} value={nE} onChange={setNE} />
          <Slider label="log₁₀(Q)" min={-6} max={6} step={0.2} value={logQ} onChange={setLogQ} />
        </div>

        {/* Ionic Equilibrium Buffer */}
        <div className="a-glass-card rounded-2xl p-5 space-y-3">
          <div className="font-mono-sci text-[9.5px] text-[#39D6A0] uppercase">
            Ionic Equilibrium · Henderson–Hasselbalch Buffer
          </div>
          <div className="text-2xl font-display font-bold text-[#39D6A0]">
            pH = {pH.toFixed(2)}
          </div>
          <div className="font-mono-sci text-[10px] text-[#82988C]">
            pH = pKₐ + log₁₀([A⁻] / [HA])
          </div>
          <Slider label="pKₐ" min={1} max={12} step={0.05} value={pKa} onChange={setPKa} />
          <Slider label="[Salt] / [Acid] ratio" min={0.1} max={10} step={0.1} value={saltRatio} onChange={setSaltRatio} />
        </div>
      </div>
    </div>
  );
}

function Slider({
  label,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block space-y-1">
      <div className="flex justify-between font-mono-sci text-[10px]">
        <span className="text-[#82988C]">{label}</span>
        <span className="text-[#E8F0EA]">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="a-range w-full"
      />
    </label>
  );
}
