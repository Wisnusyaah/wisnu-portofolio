import Image from "next/image";
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06]"
    >
      {/* Atmospheric editorial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-emerald-500/[0.08] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-[300px] w-[380px] rounded-full bg-cyan-500/[0.05] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <p className="mt-7 font-mono text-xs tracking-[0.2em] text-slate-400 uppercase">
              {PROFILE.role} · Indonesia
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {PROFILE.name}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-[15px]">
              Informatics graduate from Telkom University and former BPJS
              Kesehatan AI Engineer Intern. Experienced in manual web
              application penetration testing, CVSS v3.1 reporting, and Wazuh
              EDR detection engineering.
            </p>

            {/* Specialties */}
            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE.specialties.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvDownloadName}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400 hover:shadow-emerald-400/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <Download className="h-4 w-4" />
                <span>Download CV (PDF)</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4 text-emerald-400" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-2.5 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:text-slate-100"
              >
                <span>View Case Studies</span>
              </a>
            </div>

            {/* Social quick bar */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/[0.07] pt-6 text-xs text-slate-400">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-emerald-300"
              >
                <Mail className="h-3.5 w-3.5 text-slate-500" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-300"
              >
                <Linkedin className="h-3.5 w-3.5 text-slate-500" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-300"
              >
                <Github className="h-3.5 w-3.5 text-slate-500" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right editorial portrait dossier card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-px rounded-2xl bg-gradient-to-b from-emerald-400/25 via-white/10 to-transparent opacity-70"
              />
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] p-2.5 shadow-2xl shadow-black/60">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#11161f]">
                  <Image
                    src={PROFILE.portraitPath}
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-[center_18%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#07090c] via-[#07090c]/20 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-[#090c11]/85 p-3.5 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-100">
                          {PROFILE.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                          <MapPin className="h-3 w-3 text-emerald-400" />
                          <span>{PROFILE.location}</span>
                        </p>
                      </div>
                      <span className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-1 font-mono text-[10px] font-medium tracking-wider text-emerald-300 uppercase">
                        Verified
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key telemetry metrics bar */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-4">
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.08] bg-[#0c1016]/90 p-5 transition-colors hover:border-white/[0.15]"
            >
              <div className="font-mono text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-slate-200">
                {stat.label}
              </div>
              <div className="mt-0.5 text-xs text-slate-400">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
