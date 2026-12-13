import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [roleContext, setRoleContext] = useState('SDET / Quality Engineering');
  const [messageBody, setMessageBody] = useState('');

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback: user can still click mailto/tel links directly
    }
  };

  const handleMailtoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${roleContext}${senderName ? ` — from ${senderName}` : ''}`,
    );
    const body = encodeURIComponent(
      messageBody.trim() ||
        `Hi Deepak,\n\nI came across your portfolio and would like to connect regarding a ${roleContext} opportunity.\n\nBest regards,\n${senderName || 'Recruiter / Hiring Manager'}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-[#0b0e16] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          // Let&apos;s Connect
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Recruiter &amp; Hiring Contact
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Available for SDET, Quality Engineering Automation, and Agentic AI / Tooling roles.
          Reach out directly or download the full PDF resume.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0d111a] p-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Direct Channels
              </h3>

              <div className="mt-5 space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#090b10] p-3.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                      <Mail className="h-3.5 w-3.5 text-sky-400" />
                      <span>Email</span>
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block truncate text-sm font-medium text-slate-200 hover:text-sky-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="shrink-0 rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-400 transition hover:border-slate-700 hover:text-white"
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#090b10] p-3.5">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                      <Phone className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Phone</span>
                    </div>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="mt-0.5 block text-sm font-medium text-slate-200 hover:text-emerald-300"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    className="shrink-0 rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-400 transition hover:border-slate-700 hover:text-white"
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="rounded-xl border border-slate-800 bg-[#090b10] p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-amber-400" />
                    <span>Location</span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-slate-200">{PROFILE.location}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
                >
                  <Linkedin className="h-4 w-4 text-sky-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>

              <a
                href={PROFILE.resumePath}
                download="Deepak_Chougale_Resume.pdf"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Static Mailto Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleMailtoSubmit}
              className="rounded-2xl border border-slate-800/90 bg-[#0d111a] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Send a Quick Note</h3>
                <span className="font-mono text-[11px] text-slate-500">
                  Opens your default mail client
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="recruiter-name"
                    className="block font-mono text-xs text-slate-400"
                  >
                    Your Name / Company
                  </label>
                  <input
                    id="recruiter-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Priya · Talent Acquisition"
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#090b10] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:border-sky-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="role-track"
                    className="block font-mono text-xs text-slate-400"
                  >
                    Target Role Track
                  </label>
                  <select
                    id="role-track"
                    value={roleContext}
                    onChange={(e) => setRoleContext(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#090b10] px-3.5 py-2.5 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
                  >
                    <option value="SDET / Quality Engineering">SDET / Quality Engineering</option>
                    <option value="Agentic AI / AI Tooling Engineer">
                      Agentic AI / AI Tooling Engineer
                    </option>
                    <option value="Hybrid QA & AI Automation">Hybrid QA &amp; AI Automation</option>
                    <option value="General Opportunity">General Opportunity</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="recruiter-message"
                  className="block font-mono text-xs text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="recruiter-message"
                  rows={5}
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  placeholder="Share role details, interview timelines, or questions about OmniScope-Sandbox or Accenture QA experience..."
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#090b10] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-slate-500">
                  Direct target: <span className="text-slate-300">{PROFILE.email}</span>
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-500/15 px-5 py-2.5 text-sm font-semibold text-sky-300 transition hover:bg-sky-500/25"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
