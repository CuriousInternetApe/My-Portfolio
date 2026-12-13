import { useState } from 'react';
import { Award, ChevronDown, ChevronUp, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, EARLY_PROGRAMS } from '../data/portfolio';

const LEVEL_STYLES = {
  Expert: 'border-amber-400/35 bg-amber-500/10 text-amber-300',
  Associate: 'border-sky-400/35 bg-sky-500/10 text-sky-300',
  Specialty: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300',
};

export function CertificationsSection() {
  const [showPrograms, setShowPrograms] = useState(false);

  return (
    <section id="certifications" className="border-b border-slate-800/80 bg-[#0b0e16] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              // Verified Microsoft &amp; Industry Credentials
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Certifications Vault
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Official Microsoft AI &amp; GitHub Copilot credentials with direct online
              verification IDs and active validity windows.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            <span>4 Active Microsoft Credentials</span>
          </div>
        </div>

        {/* Primary Microsoft Certifications */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0d111a] p-6 transition hover:border-slate-700"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Award className="h-3.5 w-3.5 text-sky-400" />
                    <span>{cert.issuer}</span>
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      LEVEL_STYLES[cert.level]
                    }`}
                  >
                    {cert.level}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold leading-snug text-white sm:text-xl">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm text-slate-400">{cert.focusArea}</p>
              </div>

              <div className="mt-5 space-y-3 border-t border-slate-800/80 pt-4">
                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div>
                    <span className="block text-[10px] uppercase text-slate-500">Earned</span>
                    <span className="text-slate-200">{cert.earned}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-slate-500">
                      {cert.expires ? 'Expires' : 'Certificate #'}
                    </span>
                    <span className="text-slate-200">
                      {cert.expires ?? cert.certificationNumber}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#090b10] px-3 py-2 font-mono text-[11px] text-slate-400">
                  <span className="break-all">
                    {cert.credentialId
                      ? `ID: ${cert.credentialId} · #${cert.certificationNumber}`
                      : `Cert #: ${cert.certificationNumber}`}
                  </span>
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-sky-400 transition hover:text-sky-300"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="text-[10px] text-slate-500">
                      Internal Accenture Percipio Credential
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Toggleable Virtual Internships & Early Programs */}
        <div className="mt-8 rounded-2xl border border-slate-800/80 bg-[#0b0f18]">
          <button
            type="button"
            onClick={() => setShowPrograms((prev) => !prev)}
            aria-expanded={showPrograms}
            className="flex w-full items-center justify-between px-6 py-4 text-left transition hover:bg-slate-900/40"
          >
            <div>
              <span className="font-mono text-xs text-sky-400">
                Foundational Virtual Internships &amp; Programs (2022)
              </span>
              <p className="mt-0.5 text-sm text-slate-300">
                Salesforce Developer Virtual Internship (SmartInternz/AICTE) &amp; Accenture Forage
                Programs
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300">
              <span>{showPrograms ? 'Hide' : 'Inspect (3)'}</span>
              {showPrograms ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </span>
          </button>

          {showPrograms && (
            <div className="grid gap-4 border-t border-slate-800/80 p-6 md:grid-cols-3">
              {EARLY_PROGRAMS.map((prog) => (
                <div
                  key={prog.title}
                  className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#090b10] p-4"
                >
                  <div>
                    <div className="font-mono text-[11px] text-slate-500">{prog.period}</div>
                    <h4 className="mt-1 text-sm font-bold text-white">{prog.title}</h4>
                    <p className="mt-0.5 text-xs text-sky-300">{prog.issuer}</p>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-400">
                      {prog.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-400">
                    <span>{prog.verification}</span>
                    {prog.verifyUrl && (
                      <a
                        href={prog.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
