import { CAPABILITY_COLUMNS, PROFILE } from "@/data/portfolio";

export function ProfileSection() {
  return (
    <section
      id="profile"
      className="scroll-mt-14 border-b border-hairline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Top narrative spread */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
              ( Profile &amp; Capabilities )
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              Offensive curiosity,{" "}
              <span className="font-serif italic font-normal text-muted">
                engineering discipline.
              </span>
            </h2>

            <dl className="mt-8 divide-y divide-hairline border-y border-hairline text-xs">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono tracking-[0.1em] text-subtle uppercase">
                  Base
                </dt>
                <dd className="text-right text-ink">{PROFILE.locationFull}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono tracking-[0.1em] text-subtle uppercase">
                  Languages
                </dt>
                <dd className="text-right text-ink">{PROFILE.languages}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono tracking-[0.1em] text-subtle uppercase">
                  Focus
                </dt>
                <dd className="text-right text-ink">
                  AppSec · Pentesting · EDR
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-5 text-[15px] leading-8 text-muted sm:text-base lg:col-span-8 lg:pl-8">
            {PROFILE.bio.map((paragraph, idx) => (
              <p
                key={idx}
                className={idx === 0 ? "text-base text-ink sm:text-lg sm:leading-8" : ""}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* 3-Column Swiss Specimen Matrix (zero percentage progress bars) */}
        <div className="mt-16 border-t border-hairline pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
              Technical Specimen — Disciplines &amp; Tooling
            </p>
            <p className="font-mono text-[11px] text-subtle">
              3 core domains · 21 active tools &amp; languages
            </p>
          </div>

          <div className="grid border-y border-hairline lg:grid-cols-3">
            {CAPABILITY_COLUMNS.map((col, idx) => (
              <div
                key={col.title}
                className={`flex flex-col py-8 ${
                  idx > 0
                    ? "border-t border-hairline lg:border-t-0 lg:border-l lg:pl-8"
                    : ""
                } ${idx < CAPABILITY_COLUMNS.length - 1 ? "lg:pr-8" : ""}`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-serif italic text-2xl text-subtle">
                    {col.index}.
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
                    0{idx + 1} / 03
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-ink">
                  {col.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted">
                  {col.summary}
                </p>

                <ul className="mt-6 flex-1 space-y-2.5 border-t border-hairline pt-5 text-sm text-ink">
                  {col.disciplines.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-hairline pt-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
                    Tooling
                  </p>
                  <p className="mt-2 font-mono text-xs leading-6 text-muted">
                    {col.tooling.join(" · ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
