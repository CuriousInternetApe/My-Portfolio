import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#07090d] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
        <p className="font-mono">
          © {new Date().getFullYear()} {PROFILE.name} · Built with React, Vite &amp; Tailwind CSS
        </p>
        <div className="flex items-center gap-5 font-mono">
          <a href="#top" className="transition hover:text-slate-300">
            Back to top
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-slate-300"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-slate-300"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
