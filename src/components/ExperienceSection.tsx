import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Experience Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-emerald-400 uppercase">
              03 / Background
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Experience &amp; Education
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-400">
            Enterprise AI engineering delivery, organizational leadership across
            5 flagship programs, and specialized cybersecurity training.
          </p>
        </div>

        {/* Work & Leadership Timeline */}
        <div className="mt-12 space-y-5">
          {EXPERIENCES.map((exp) => {
            const isIntern = exp.type === "Internship";
            return (
              <article
                key={exp.id}
                className="group relative rounded-2xl border border-white/[0.08] bg-[#0c1016] p-6 transition-colors hover:border-white/[0.16] sm:p-7"
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Left metadata rail */}
                  <div className="lg:col-span-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase ${
                          isIntern
                            ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                            : "border-cyan-400/25 bg-cyan-500/10 text-cyan-300"
                        }`}
                      >
                        <Briefcase className="h-3 w-3" />
                        {exp.type}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-lg font-semibold text-slate-100">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-emerald-300/90">
                      {exp.organization}
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                      <span>{exp.location}</span>
                    </p>
                  </div>

                  {/* Right highlights */}
                  <div className="lg:col-span-8 lg:border-l lg:border-white/[0.07] lg:pl-8">
                    <ul className="space-y-3">
                      {exp.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Education subsection */}
        <div id="education" className="scroll-mt-24 mt-14">
          <div className="mb-6 flex items-center gap-3">
            <GraduationCap className="h-4 w-4 text-emerald-400" />
            <h3 className="font-mono text-xs tracking-[0.18em] text-slate-300 uppercase">
              Education &amp; Intensive Training
            </h3>
            <div className="h-px flex-1 bg-white/[0.07]" />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <article
                key={edu.id}
                className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#0c1016] p-6 transition-colors hover:border-emerald-400/25"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    {edu.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {edu.period}
                  </span>
                </div>

                <h4 className="mt-4 text-lg font-semibold text-slate-100">
                  {edu.institution}
                </h4>
                <p className="mt-1 text-sm font-medium text-slate-300">
                  {edu.degree}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-400">
                  <span>{edu.location}</span>
                  <span className="text-emerald-300">{edu.metric}</span>
                </div>

                <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm leading-6 text-slate-400">
                  {edu.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
