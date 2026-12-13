import { useState } from 'react';
import { Code2, Cpu, Shield, Wrench } from 'lucide-react';
import { SKILL_GROUPS, type DomainTrack } from '../data/portfolio';

const TRACK_FILTERS: { id: DomainTrack; label: string }[] = [
  { id: 'all', label: 'Full Matrix' },
  { id: 'qa', label: 'QA / SDET Focus' },
  { id: 'ai', label: 'Agentic AI Focus' },
];

function GroupIcon({ id }: { id: string }) {
  if (id === 'qa-automation') return <Shield className="h-4 w-4 text-sky-400" />;
  if (id === 'agentic-ai') return <Cpu className="h-4 w-4 text-emerald-400" />;
  if (id === 'languages') return <Code2 className="h-4 w-4 text-amber-400" />;
  return <Wrench className="h-4 w-4 text-cyan-400" />;
}

export function SkillsSection() {
  const [activeTrack, setActiveTrack] = useState<DomainTrack>('all');

  return (
    <section id="skills" className="border-b border-slate-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              // Technical Matrix
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Skills &amp; Tooling
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Filter by role focus to highlight the QA automation stack or Agentic AI systems
              capabilities.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-lg border border-slate-800 bg-[#0d111a] p-1"
            role="tablist"
            aria-label="Highlight skills by role focus"
          >
            {TRACK_FILTERS.map((opt) => {
              const active = activeTrack === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTrack(opt.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-sky-500/15 text-sky-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const isHighlighted =
              activeTrack === 'all' || group.track === activeTrack || group.track === 'core';

            return (
              <div
                key={group.id}
                className={`min-w-0 rounded-2xl border p-6 transition ${
                  isHighlighted
                    ? 'border-slate-700/90 bg-[#0d111a] opacity-100'
                    : 'border-slate-800/60 bg-[#0a0d14] opacity-45'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-[#090b10]">
                      <GroupIcon id={group.id} />
                    </span>
                    <h3 className="text-lg font-bold text-white">{group.title}</h3>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500">
                    {group.items.length} skills
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                        isHighlighted
                          ? 'border-slate-700/80 bg-[#090b10] text-slate-200 hover:border-sky-400/40'
                          : 'border-slate-800/80 bg-[#090b10] text-slate-500'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
