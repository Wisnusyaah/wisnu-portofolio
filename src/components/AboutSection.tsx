import { Globe, GraduationCap, MapPin, Shield } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial header & metadata */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-[0.2em] text-emerald-400 uppercase">
              01 / Profile
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              About Me
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Bridging offensive security testing with disciplined engineering
              and structured risk reporting.
            </p>

            <dl className="mt-8 space-y-3.5 rounded-2xl border border-white/[0.08] bg-[#0c1016] p-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <dt className="font-mono text-[11px] text-slate-500 uppercase">
                    Location
                  </dt>
                  <dd className="mt-0.5 text-slate-200">{PROFILE.location}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t border-white/[0.06] pt-3.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <dt className="font-mono text-[11px] text-slate-500 uppercase">
                    Degree
                  </dt>
                  <dd className="mt-0.5 text-slate-200">
                    B.Sc. Informatics · Telkom University
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t border-white/[0.06] pt-3.5">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <dt className="font-mono text-[11px] text-slate-500 uppercase">
                    Primary Focus
                  </dt>
                  <dd className="mt-0.5 text-slate-200">
                    Pentesting · AppSec · SIEM/EDR
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t border-white/[0.06] pt-3.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <dt className="font-mono text-[11px] text-slate-500 uppercase">
                    Languages
                  </dt>
                  <dd className="mt-0.5 text-slate-200">{PROFILE.languages}</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right narrative & focus pillars */}
          <div className="lg:col-span-8">
            <div className="space-y-5 text-[15px] leading-8 text-slate-300 sm:text-base">
              {PROFILE.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {PROFILE.focusPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#0c1016] p-5 transition-colors hover:border-emerald-400/25"
                >
                  <h3 className="text-sm font-semibold text-slate-100">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-xs leading-6 text-slate-400">
                    {pillar.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3.5">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-emerald-300/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
