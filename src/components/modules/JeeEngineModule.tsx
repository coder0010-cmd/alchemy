import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { JEE_QUESTIONS } from '../../data/chemistryModules';

export function JeeEngineModule() {
  const [diff, setDiff] = useState<'All' | 'JEE Main' | 'JEE Advanced'>('All');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const items = JEE_QUESTIONS.filter((q) => diff === 'All' || q.difficulty === diff);

  return (
    <div className="a-scroll h-full overflow-y-auto p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono-sci text-[10px] tracking-[0.18em] text-[#39D6A0] uppercase">
            JEE Advanced Question Engine · Validated Multi-Format Bank
          </div>
          <h2 className="mt-0.5 font-display text-xl font-semibold text-[#E8F0EA]">
            Concept Tests, Traps &amp; Solutions
          </h2>
        </div>
        <div className="flex gap-1.5">
          {(['All', 'JEE Main', 'JEE Advanced'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDiff(d)}
              className={`rounded-lg border px-3 py-1.5 font-mono-sci text-[10px] ${
                diff === d ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#39D6A0]' : 'border-[#19362b] text-[#82988C]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {items.map((q) => {
          const isShown = revealed[q.id];
          const picked = answers[q.id] ?? '';
          return (
            <div key={q.id} className="a-glass-card rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2 font-mono-sci text-[9.5px]">
                <span className="rounded border border-[#39D6A0]/40 bg-[#39D6A0]/10 px-2 py-0.5 text-[#39D6A0]">
                  {q.format}
                </span>
                <span className="rounded border border-[#19362b] bg-[#050B09] px-2 py-0.5 text-[#E8F0EA]">
                  {q.difficulty}
                </span>
                <span className="text-[#82988C]">{q.topic}</span>
              </div>

              <p className="text-sm font-medium leading-relaxed text-[#E8F0EA]">{q.question}</p>

              {q.options ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt }))}
                      className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                        picked === opt
                          ? 'border-[#39D6A0] bg-[#39D6A0]/15 text-[#E8F0EA]'
                          : 'border-[#19362b] bg-[#050B09] text-[#82988C] hover:text-[#E8F0EA]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  value={picked}
                  onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                  placeholder="Enter numerical answer…"
                  className="w-48 rounded-xl border border-[#19362b] bg-[#050B09] px-3 py-2 font-mono-sci text-xs text-[#E8F0EA] outline-none focus:border-[#39D6A0]"
                />
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRevealed((r) => ({ ...r, [q.id]: !r[q.id] }))}
                  className="rounded-xl bg-[#39D6A0] px-3.5 py-1.5 text-xs font-semibold text-[#050B09]"
                >
                  {isShown ? 'Hide Solution' : 'Reveal Answer & Solution'}
                </button>
              </div>

              {isShown && (
                <div className="space-y-2 rounded-xl border border-[#19362b] bg-[#050B09]/90 p-3.5 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[#39D6A0]">
                    <CheckCircle2 className="h-4 w-4" />
                    Answer: {q.answer}
                  </div>
                  <p className="text-[#E8F0EA]/90">{q.solution}</p>
                  <div className="flex items-start gap-1.5 text-[11px] text-amber-200/90">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span><strong>Common Trap:</strong> {q.trap}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
