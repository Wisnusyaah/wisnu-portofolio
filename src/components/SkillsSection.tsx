import { CORE_SKILLS, TOOL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-emerald-400 uppercase">
              04 / Capabilities
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Technical Skills &amp; Security Arsenal
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-400">
            Hands-on proficiency across offensive testing tools, blue-team
            telemetry, scripting languages, and security reporting frameworks.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Core proficiencies */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0c1016] p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
              <div>
                <h3 className="text-base font-semibold text-slate-100">
                  Core Proficiencies
                </h3>
                <p className="mt-0.5 text-xs text-slate-400">
                  Primary security &amp; engineering domains
                </p>
              </div>
              <span className="font-mono text-[11px] text-emerald-400">
                6 domains
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {CORE_SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-baseline justify-between gap-3">
                    <div>
                      <span className="text-sm font-medium text-slate-100">
                        {skill.name}
                      </span>
                      <span className="ml-2 font-mono text-[11px] text-slate-500">
                        {skill.category}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-medium tabular-nums text-emerald-300">
                      {skill.level}%
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{skill.detail}</p>
                  <div
                    role="progressbar"
                    aria-label={skill.name}
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Categorized tools & languages */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {TOOL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-white/[0.08] bg-[#0c1016] p-6 transition-colors hover:border-white/[0.15]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-100">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[11px] text-slate-500">
                    {group.items.length} items
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{group.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-emerald-400/35 hover:bg-emerald-500/[0.07] hover:text-emerald-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
