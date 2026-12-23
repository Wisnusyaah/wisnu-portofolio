import { EDUCATION, EXPERIENCES } from "@/data/portfolio";

export function ChronologySection() {
  return (
    <section
      id="background"
      className="scroll-mt-14 border-b border-hairline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Experience Header */}
        <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
              ( Experience &amp; Education )
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
              Background{" "}
              <span className="font-serif italic font-normal text-muted">
                &amp; Track Record
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Enterprise AI engineering at BPJS Kesehatan, technical leadership at
            Telkom University, and intensive offensive security training.
          </p>
        </div>

        {/* Experience Chronology */}
        <div className="divide-y divide-hairline border-y border-hairline">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="grid gap-6 py-8 sm:py-10 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tracking-[0.06em] text-ink">
                  {exp.period}
                </p>
                <p className="mt-1.5 font-mono text-[11px] tracking-[0.1em] text-subtle uppercase">
                  {exp.type} · {exp.location}
                </p>
              </div>

              <div className="lg:col-span-8">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                  {exp.role}
                </h3>
                <p className="mt-1 font-serif italic text-xl text-muted">
                  {exp.organization}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm leading-7 text-muted">
                  {exp.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-px w-3 shrink-0 bg-hairline-strong"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Education Grid */}
        <div id="education" className="scroll-mt-14 mt-16">
          <p className="mb-6 font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
            Academic &amp; Specialized Training
          </p>

          <div className="grid border-y border-hairline md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <article
                key={edu.id}
                className={`flex flex-col py-8 ${
                  idx === 1
                    ? "border-t border-hairline md:border-t-0 md:border-l md:pl-10"
                    : "md:pr-10"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.08em] uppercase">
                  <span className="text-accent">{edu.credential}</span>
                  <span className="text-subtle">{edu.period}</span>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                  {edu.institution}
                </h3>
                <p className="mt-1 font-serif italic text-lg text-muted">
                  {edu.degree}
                </p>

                <p className="mt-4 font-mono text-xs text-ink">
                  {edu.metric}{" "}
                  <span className="text-subtle">· {edu.location}</span>
                </p>

                <p className="mt-4 text-sm leading-7 text-muted">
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
