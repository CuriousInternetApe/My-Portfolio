import { useState } from 'react';
import {
  ArrowRight,
  Box,
  Cpu,
  ExternalLink,
  Layers,
  MonitorSmartphone,
  Server,
} from 'lucide-react';
import {
  OMNISCOPE_ARCHITECTURE,
  PROJECTS,
  type ArchitectureNode,
  type DomainTrack,
} from '../data/portfolio';

const FILTER_OPTIONS: { id: DomainTrack; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'ai', label: 'Agentic AI & Tooling' },
  { id: 'qa', label: 'Quality Engineering' },
];

const ACCENT_MAP: Record<
  ArchitectureNode['accent'],
  { border: string; bg: string; text: string; pill: string }
> = {
  sky: {
    border: 'border-sky-400/50',
    bg: 'bg-sky-500/10',
    text: 'text-sky-300',
    pill: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  },
  emerald: {
    border: 'border-emerald-400/50',
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-300',
    pill: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  },
  amber: {
    border: 'border-amber-400/50',
    bg: 'bg-amber-500/10',
    text: 'text-amber-300',
    pill: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  },
  violet: {
    border: 'border-violet-400/50',
    bg: 'bg-violet-500/10',
    text: 'text-violet-300',
    pill: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  },
};

function CrateIcon({ id }: { id: string }) {
  if (id === 'host') return <Server className="h-4 w-4" />;
  if (id === 'core') return <Cpu className="h-4 w-4" />;
  return <MonitorSmartphone className="h-4 w-4" />;
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<DomainTrack>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('host');

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.track === filter);

  const selectedNode =
    OMNISCOPE_ARCHITECTURE.find((n) => n.id === selectedNodeId) ?? OMNISCOPE_ARCHITECTURE[0];
  const accent = ACCENT_MAP[selectedNode.accent];

  return (
    <section id="projects" className="border-b border-slate-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              // Selected Systems &amp; Case Studies
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Engineering Work
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Production banking test automation paired with systems-level AI agent sandboxing and
              local runtime optimization.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-lg border border-slate-800 bg-[#0d111a] p-1"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-sky-500/15 text-sky-300 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isPrimaryFeatured = project.id === 'omniscope-sandbox' && filter === 'all';
            return (
              <article
                key={project.id}
                className={`flex min-w-0 flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0d111a] p-6 transition hover:border-slate-700 sm:p-7 ${
                  isPrimaryFeatured || (filteredProjects.length === 1 && idx === 0)
                    ? 'lg:col-span-2'
                    : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-sky-400">{project.category}</span>
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                      {project.status}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                    <h3 className="text-2xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-sky-400/60 hover:text-sky-300"
                      >
                        <span>{project.repoLabel ?? 'GitHub'}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  {project.whyBuilt && (
                    <div className="mt-5 rounded-xl border border-amber-500/25 bg-gradient-to-br from-amber-500/[0.06] via-[#090b10] to-sky-500/[0.05] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                          // Why I Built This
                        </span>
                        <span className="font-mono text-[11px] text-slate-500">
                          Origin Story
                        </span>
                      </div>

                      <div className="mt-3 grid gap-4 md:grid-cols-2">
                        <div className="rounded-lg border border-slate-800/80 bg-[#090b10]/90 p-3.5">
                          <div className="font-mono text-[11px] uppercase tracking-wider text-rose-300">
                            The Frustration
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                            {project.whyBuilt.problem}
                          </p>
                        </div>

                        <div className="rounded-lg border border-slate-800/80 bg-[#090b10]/90 p-3.5">
                          <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                            What OmniScope Solves
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                            {project.whyBuilt.solution}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.whyBuilt.useCases.map((useCase) => (
                          <span
                            key={useCase}
                            className="rounded-md border border-slate-800 bg-[#0d111a] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            → {useCase}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Metrics */}
                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="min-w-0 rounded-lg border border-slate-800/90 bg-[#090b10] px-3 py-2.5"
                      >
                        <div className="font-display text-base font-bold text-white sm:text-lg">
                          {m.value}
                        </div>
                        <div className="font-mono text-[11px] text-slate-400">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {project.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Architecture Explorer for OmniScope-Sandbox */}
                  {project.hasArchitecturePreview && (
                    <div className="mt-7 rounded-xl border border-slate-800 bg-[#090b10] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                        <div className="flex items-center gap-2">
                          <Layers className="h-4 w-4 text-sky-400" />
                          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
                            Interactive 3-Crate Architecture Explorer
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-slate-500">
                          Click a workspace crate to inspect responsibilities
                        </span>
                      </div>

                      {/* Architecture Pipeline Nodes */}
                      <div className="mt-4 grid items-center gap-3 md:grid-cols-7">
                        <div className="rounded-lg border border-slate-800 bg-[#0e131e] p-3 text-center md:col-span-1">
                          <div className="font-mono text-[11px] text-slate-400">AI Agent</div>
                          <div className="mt-1 font-mono text-xs font-semibold text-white">
                            MCP Client
                          </div>
                        </div>

                        <div className="hidden items-center justify-center text-slate-600 md:flex">
                          <ArrowRight className="h-4 w-4" />
                        </div>

                        <div className="grid min-w-0 gap-3 sm:grid-cols-3 md:col-span-5">
                          {OMNISCOPE_ARCHITECTURE.map((node) => {
                            const isSelected = node.id === selectedNode.id;
                            const nodeAccent = ACCENT_MAP[node.accent];
                            return (
                              <button
                                key={node.id}
                                type="button"
                                onClick={() => setSelectedNodeId(node.id)}
                                className={`rounded-lg border p-3 text-left transition ${
                                  isSelected
                                    ? `${nodeAccent.border} ${nodeAccent.bg}`
                                    : 'border-slate-800 bg-[#0d111a] hover:border-slate-700'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span
                                    className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                                      isSelected ? nodeAccent.text : 'text-slate-200'
                                    }`}
                                  >
                                    <CrateIcon id={node.id} />
                                    {node.label}
                                  </span>
                                  <Box className="h-3.5 w-3.5 text-slate-500" />
                                </div>
                                <p className="mt-1.5 text-xs text-slate-400">{node.sublabel}</p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Selected Crate Inspector */}
                      <div className="mt-4 rounded-lg border border-slate-800/90 bg-[#0d111a] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className={`font-mono text-xs font-semibold ${accent.text}`}>
                              {selectedNode.label}
                            </span>
                            <span className="mx-2 text-slate-600">/</span>
                            <span className="text-xs font-medium text-slate-200">
                              {selectedNode.role}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedNode.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`rounded border px-2 py-0.5 font-mono text-[10px] ${accent.pill}`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300">
                          {selectedNode.details.map((detail) => (
                            <li key={detail} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Tech Stack Footer */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-[#090b10] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
