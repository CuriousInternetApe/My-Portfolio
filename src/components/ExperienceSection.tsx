import { Briefcase, Calendar, GraduationCap, Layers } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-slate-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          // Career &amp; Academic Foundation
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Experience &amp; Education
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Professional Experience */}
          <div className="min-w-0 lg:col-span-8">
            {EXPERIENCE.map((job) => (
              <div
                key={`${job.company}-${job.role}`}
                className="relative rounded-2xl border border-slate-800/90 bg-[#0d111a] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-md border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 font-mono text-xs text-sky-300">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{job.company}</span>
                    </div>
                    <h3 className="mt-3 text-2xl font-bold text-white">{job.role}</h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                      <Layers className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{job.platformContext}</span>
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#090b10] px-3 py-1.5 font-mono text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-sky-400" />
                    <span>{job.period}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-slate-300">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Core Delivery Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-[#090b10] px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education Card */}
          <div className="min-w-0 lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0d111a] p-6 sm:p-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Education</span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-white">{EDUCATION.degree}</h3>
                <p className="mt-1 text-sm font-medium text-sky-300">{EDUCATION.field}</p>
                <p className="mt-2 text-sm text-slate-300">{EDUCATION.institution}</p>
                <p className="mt-1 font-mono text-xs text-slate-500">{EDUCATION.period}</p>

                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Core Coursework
                  </div>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {EDUCATION.coursework.map((course) => (
                      <li key={course} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-slate-800 bg-[#090b10] p-4">
                <p className="font-mono text-xs text-slate-400">
                  Combined enterprise SDLC rigor at Accenture with self-directed systems &amp; AI
                  engineering in Rust and Python.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
