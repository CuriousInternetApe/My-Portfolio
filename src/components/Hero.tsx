import { useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { KEY_METRICS, PROFILE, TERMINAL_SNIPPETS } from '../data/portfolio';

type SnippetKey = keyof typeof TERMINAL_SNIPPETS;

export function Hero() {
  const [activeTab, setActiveTab] = useState<SnippetKey>('profile.json');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API fallback not needed if blocked; mailto still works
    }
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-800/80">
      <div className="bg-radial-glow pointer-events-none absolute inset-0" />
      <div className="bg-terminal-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Pitch */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="font-mono tracking-wide uppercase">
                {PROFILE.availability}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Quality Engineering meets{' '}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                Agentic AI Systems
              </span>
              .
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              I&apos;m <strong className="font-semibold text-white">{PROFILE.name}</strong> — a{' '}
              <span className="text-sky-300">Quality Engineering Analyst at Accenture</span> with
              2.5+ years automating core banking UI &amp; API validation, and a{' '}
              <span className="text-emerald-300">
                Microsoft-certified Agentic AI Architect &amp; Developer
              </span>{' '}
              building MCP sandboxes and local AI tooling.
            </p>

            <p className="mt-3 max-w-2xl font-mono text-xs leading-relaxed text-slate-400">
              Off the clock: indie game enjoyer (Hollow Knight, Hades, Dave the Diver, Stardew
              Valley), loud cricket watcher, One Piece &amp; Hunter x Hunter fan, and local LLM
              tinkerer.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                4x Microsoft AI &amp; Copilot Certified
              </span>
            </div>

            {/* Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
              >
                <span>Inspect Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Deepak_Chougale_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-sm font-medium text-slate-100 transition hover:border-sky-400/50 hover:bg-slate-800"
              >
                <Download className="h-4 w-4 text-sky-400" />
                <span>Resume PDF</span>
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-sm font-medium text-amber-200 transition hover:border-amber-400/50 hover:bg-amber-500/15"
              >
                <span>🎮 Off-the-Clock</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-transparent px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-400" />
                <span>Contact</span>
              </a>
            </div>

            {/* Quick Profiles Row */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-800/90 bg-slate-900/60 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-slate-400" />
                <span>github.com/{PROFILE.githubHandle}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-800/90 bg-slate-900/60 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-slate-800/90 bg-slate-900/60 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Interactive Engineering Terminal */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {/* Compact Operator Identity Card */}
            <div className="flex items-center gap-4 rounded-xl border border-slate-800/90 bg-[#0d111a]/95 p-3.5 shadow-lg shadow-black/40">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-sky-400/35 bg-slate-900">
                <img
                  src={PROFILE.portraitPath}
                  alt="Deepak Chougale"
                  className="h-full w-full object-cover object-[50%_24%]"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-display text-base font-bold text-white">
                    {PROFILE.name}
                  </span>
                  <span className="shrink-0 rounded border border-amber-400/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                    LVL 2.5+ QA
                  </span>
                </div>
                <p className="truncate font-mono text-xs text-sky-300">
                  Quality Engineering &amp; Agentic AI
                </p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-slate-400">
                  Accenture · Belgaum, India
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0d111a] shadow-2xl shadow-black/60">
              {/* Window Title Bar */}
              <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#111622] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  telemetry://deepak-chougale
                </span>
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  READY
                </span>
              </div>

              {/* File Tabs */}
              <div className="flex flex-wrap gap-1 border-b border-slate-800/80 bg-[#0a0d14] px-2 pt-2">
                {(Object.keys(TERMINAL_SNIPPETS) as SnippetKey[]).map((key) => {
                  const isActive = activeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveTab(key)}
                      className={`rounded-t-md px-2.5 py-1.5 font-mono text-[11px] transition ${
                        isActive
                          ? 'border-x border-t border-slate-800 bg-[#0d111a] text-sky-300'
                          : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {key}
                    </button>
                  );
                })}
              </div>

              {/* Code Viewport */}
              <div className="p-4 sm:p-5">
                <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-6 text-slate-300">
                  <code>{TERMINAL_SNIPPETS[activeTab]}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Strip */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-800/90 bg-[#0d111a]/90 p-5 transition hover:border-slate-700"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl font-bold tracking-tight text-white">
                  {metric.value}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
                    metric.track === 'ai'
                      ? 'bg-emerald-500/10 text-emerald-300'
                      : 'bg-sky-500/10 text-sky-300'
                  }`}
                >
                  {metric.track === 'ai' ? 'AI / Certs' : 'QA / SDET'}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-200">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
