import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-slate-500 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="font-semibold text-slate-300">{PROFILE.name}</span>
          <span className="text-slate-700">·</span>
          <span className="font-mono">{PROFILE.role}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#about" className="transition-colors hover:text-slate-200">
            About
          </a>
          <a href="#projects" className="transition-colors hover:text-slate-200">
            Projects
          </a>
          <a
            href="#experience"
            className="transition-colors hover:text-slate-200"
          >
            Experience
          </a>
          <a
            href="#certifications"
            className="transition-colors hover:text-slate-200"
          >
            Certifications
          </a>
          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvDownloadName}
            className="transition-colors hover:text-emerald-300"
          >
            CV (PDF)
          </a>
        </div>

        <p className="font-mono text-[11px] text-slate-500">
          © 2026 {PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
