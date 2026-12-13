import { useState } from 'react';
import { Dices, Flame, Gamepad2, Sparkles } from 'lucide-react';
import { ABOUT_ME, PROFILE, type InterestCard } from '../data/portfolio';

const CARD_STYLES: Record<
  InterestCard['accent'],
  { border: string; badge: string; dot: string }
> = {
  sky: {
    border: 'hover:border-sky-500/40',
    badge: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
    dot: 'bg-sky-400',
  },
  amber: {
    border: 'hover:border-amber-500/40',
    badge: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
    dot: 'bg-amber-400',
  },
  emerald: {
    border: 'hover:border-emerald-500/40',
    badge: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
  },
  violet: {
    border: 'hover:border-violet-500/40',
    badge: 'border-violet-500/25 bg-violet-500/10 text-violet-300',
    dot: 'bg-violet-400',
  },
};

export function AboutSection() {
  const [quipIndex, setQuipIndex] = useState(0);
  const [bioMode, setBioMode] = useState<'actual' | 'corporate'>('actual');
  const [duckClicks, setDuckClicks] = useState(0);
  const [bountyFrame, setBountyFrame] = useState(false);

  const currentQuip = ABOUT_ME.goofyQuips[quipIndex];

  const handleNextQuip = () => {
    setQuipIndex((prev) => (prev + 1) % ABOUT_ME.goofyQuips.length);
  };

  const duckReaction =
    duckClicks === 0
      ? 'Click the debug duck if a test ever flaked on you'
      : duckClicks < 3
        ? `Quack (${duckClicks}x). The bug is probably a missing await or stale selector.`
        : duckClicks < 6
          ? `Quack (${duckClicks}x)! Okay, time to spin up OmniScope-Sandbox and let the AI look at it.`
          : `🦆 Achievement Unlocked: Duck Whisperer (${duckClicks} clicks). Take a Stardew Valley break!`;

  return (
    <section id="about" className="border-b border-slate-800/80 bg-[#0b0e16] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Personal Narrative + Serious/Actual Toggle */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>// Human Behind the Terminal</span>
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {ABOUT_ME.headline}
            </h2>

            {/* Fun Bio Tone Switcher */}
            <div className="mt-5 inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#090b10] p-1">
              <button
                type="button"
                onClick={() => setBioMode('actual')}
                className={`rounded-md px-3 py-1.5 font-mono text-xs transition ${
                  bioMode === 'actual'
                    ? 'bg-amber-500/15 text-amber-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Actual Me (Lore)
              </button>
              <button
                type="button"
                onClick={() => setBioMode('corporate')}
                className={`rounded-md px-3 py-1.5 font-mono text-xs transition ${
                  bioMode === 'corporate'
                    ? 'bg-sky-500/15 text-sky-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Recruiter TL;DR
              </button>
            </div>

            {bioMode === 'actual' ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                <p>{ABOUT_ME.intro}</p>
                <p className="text-slate-400">{ABOUT_ME.subIntro}</p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                <p>
                  I bring genuine curiosity to software quality and AI tooling: I enjoy building
                  practical developer utilities that eliminate guesswork, thrive in collaborative
                  Agile sprints, and unwind with strategy-heavy indie games, cricket, and shonen
                  storytelling.
                </p>
                <p className="font-mono text-xs text-slate-500">
                  (Translation: still a huge anime &amp; indie game nerd, just dressed in business
                  casual.)
                </p>
              </div>
            )}

            {/* Goofy Lore Dispenser + Debug Duck tucked cleanly under intro */}
            <div className="mt-6 space-y-3.5">
              <div className="rounded-2xl border border-amber-500/25 bg-[#0d111a] p-5 shadow-lg shadow-black/30">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-300">
                    <Flame className="h-3.5 w-3.5" />
                    {currentQuip.badge}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextQuip}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-amber-400/50 hover:text-amber-300 active:scale-95"
                  >
                    <Dices className="h-3.5 w-3.5 text-amber-400" />
                    <span>Roll Lore</span>
                  </button>
                </div>

                <p className="mt-3.5 min-h-[3rem] text-sm leading-relaxed text-slate-200">
                  &ldquo;{currentQuip.text}&rdquo;
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-2.5 font-mono text-[11px] text-slate-500">
                  <span>
                    Side-Quest Log #{quipIndex + 1} / {ABOUT_ME.goofyQuips.length}
                  </span>
                  <span>100% Unfiltered</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDuckClicks((c) => c + 1)}
                className="flex w-full items-center gap-3.5 rounded-xl border border-slate-800 bg-[#0d111a] p-3.5 text-left transition hover:border-sky-500/40 active:scale-[0.99]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-400/30 bg-amber-400/10 text-xl">
                  🦆
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-200">
                    <span>Emotional Support Debug Duck</span>
                    <Sparkles className="h-3 w-3 text-amber-400" />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{duckReaction}</p>
                </div>
              </button>
            </div>
          </div>

          {/* Right: Portrait Showcase Card with Optional One Piece Bounty Frame */}
          <div className="min-w-0 lg:col-span-5">
            <div
              className={`overflow-hidden rounded-2xl border transition ${
                bountyFrame
                  ? 'border-amber-400/50 bg-[#18140d] shadow-2xl shadow-amber-950/30'
                  : 'border-slate-800/90 bg-[#0d111a] shadow-2xl shadow-black/40'
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
                <span className="font-mono text-xs text-slate-300">
                  {bountyFrame ? '☠️ WANTED // BUG HUNTER' : 'portrait://deepak-chougale'}
                </span>
                <button
                  type="button"
                  onClick={() => setBountyFrame((prev) => !prev)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                    bountyFrame
                      ? 'border-amber-400/50 bg-amber-500/15 text-amber-300'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-amber-400/40 hover:text-amber-300'
                  }`}
                >
                  {bountyFrame ? 'Clean Frame' : 'Straw Hat Mode'}
                </button>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-950">
                <img
                  src={PROFILE.portraitPath}
                  alt="Deepak Chougale wearing a straw hat and sunglasses by the coast"
                  className={`h-full w-full object-cover object-[50%_20%] transition duration-300 ${
                    bountyFrame ? 'sepia-[.28] contrast-105' : ''
                  }`}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090b10] via-[#090b10]/65 to-transparent p-4 pt-14">
                  {bountyFrame ? (
                    <div className="text-center font-mono">
                      <div className="text-[11px] tracking-[0.25em] text-amber-300 uppercase">
                        Dead or Alive · QA Division
                      </div>
                      <div className="mt-0.5 font-display text-xl font-bold tracking-wide text-white">
                        DEEPAK D. CHOUGALE
                      </div>
                      <div className="mt-1 text-xs text-amber-200">
                        BOUNTY: 300+ BUGS &amp; 100+ SUITES
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-slate-200">
                        Straw hat energy · Off-duty coastal mode
                      </span>
                      <span className="rounded bg-sky-500/20 px-2 py-0.5 text-[10px] text-sky-300">
                        @CuriousInternetApe
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Interest Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {ABOUT_ME.interests.map((card) => {
            const style = CARD_STYLES[card.accent];
            return (
              <article
                key={card.id}
                className={`rounded-2xl border border-slate-800/90 bg-[#0d111a] p-6 transition ${style.border}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${style.badge}`}
                  >
                    <span>{card.emoji}</span>
                    <span>{card.category}</span>
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-white">{card.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{card.tagline}</p>

                <ul className="mt-4 space-y-2.5 border-t border-slate-800/80 pt-4">
                  {card.items.map((item) => (
                    <li key={item.name} className="flex items-start gap-2.5 text-sm">
                      <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} />
                      <div>
                        <span className="font-semibold text-slate-100">{item.name}</span>
                        <span className="text-slate-400"> — {item.note}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
