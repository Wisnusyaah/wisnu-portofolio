"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

const FILTERS = ["All", "Offensive", "Detection & EDR", "Network"] as const;

export function EngagementsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [active, setActive] = useState<ProjectItem | null>(null);

  const items =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!active) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <section
      id="work"
      className="scroll-mt-14 border-b border-hairline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
              ( Selected Engagements )
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
              Security Work{" "}
              <span className="font-serif italic font-normal text-muted">
                &amp; Case Studies
              </span>
            </h2>
          </div>

          {/* Minimal underlined text filter tabs — no pill clutter */}
          <div
            role="tablist"
            aria-label="Filter engagements"
            className="flex flex-wrap items-center gap-5 font-mono text-xs"
          >
            {FILTERS.map((tab) => {
              const selected = filter === tab;
              const count =
                tab === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(tab)}
                  className={`cursor-pointer border-b pb-1.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                    selected
                      ? "border-accent text-ink"
                      : "border-transparent text-subtle hover:text-ink"
                  }`}
                >
                  {tab} <span className="text-subtle">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Column Header (Desktop) */}
        <div className="hidden grid-cols-12 border-t border-hairline py-3 font-mono text-[10px] tracking-[0.14em] text-subtle uppercase lg:grid">
          <span className="col-span-1">No.</span>
          <span className="col-span-5">Engagement</span>
          <span className="col-span-2">Discipline</span>
          <span className="col-span-3">Outcome &amp; Stack</span>
          <span className="col-span-1 text-right">Dossier</span>
        </div>

        {/* Swiss Hairline Interactive Index */}
        <div className="divide-y divide-hairline border-y border-hairline">
          {items.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActive(project)}
              className="group grid w-full cursor-pointer grid-cols-1 gap-4 py-7 text-left transition-colors hover:bg-surface/80 focus-visible:bg-surface focus-visible:outline-none lg:grid-cols-12 lg:items-start lg:gap-4 lg:px-3 lg:py-8"
            >
              {/* Index */}
              <div className="flex items-center justify-between lg:col-span-1 lg:block">
                <span className="font-mono text-xs text-subtle transition-colors group-hover:text-accent">
                  {project.index}
                </span>
                <span className="font-mono text-[11px] text-subtle lg:hidden">
                  {project.category} · {project.year}
                </span>
              </div>

              {/* Title + concise description */}
              <div className="lg:col-span-5 lg:pr-6">
                <h3 className="text-xl font-medium tracking-[-0.02em] text-ink transition-transform duration-200 group-hover:translate-x-1 sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
                  {project.summary}
                </p>
              </div>

              {/* Discipline + year */}
              <div className="hidden lg:col-span-2 lg:block">
                <p className="text-sm text-ink">{project.category}</p>
                <p className="mt-1 font-mono text-xs text-subtle">
                  {project.code} · {project.year}
                </p>
              </div>

              {/* Outcome + inline colophon tools */}
              <div className="lg:col-span-3 lg:pr-4">
                <p className="font-mono text-xs font-medium text-ink">
                  {project.outcomeTag}
                </p>
                <p className="mt-1.5 font-mono text-[11px] leading-5 text-subtle">
                  {project.tools.slice(0, 4).join(" / ")}
                  {project.tools.length > 4
                    ? ` +${project.tools.length - 4}`
                    : ""}
                </p>
              </div>

              {/* Action cue */}
              <div className="flex items-center justify-between pt-1 lg:col-span-1 lg:justify-end lg:pt-0">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent lg:hidden">
                  Open Dossier
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center border border-hairline text-muted transition-all duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Height Slide-Over Security Dossier Drawer */}
      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
        >
          <div className="animate-drawer flex h-full w-full max-w-2xl flex-col border-l border-hairline-strong bg-canvas text-ink">
            {/* Sticky Dossier Top Bar */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] uppercase">
                <span className="text-accent">CASE // {active.code}</span>
                <span className="text-subtle">·</span>
                <span className="text-muted">{active.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close dossier"
                className="inline-flex cursor-pointer items-center gap-1.5 border border-hairline px-3 py-1.5 font-mono text-[11px] uppercase text-muted transition-colors hover:border-ink hover:text-ink"
              >
                <span>ESC</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Scrollable Dossier Content */}
            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-8">
              <p className="font-mono text-xs text-subtle">
                {active.outcomeTag} · {active.year}
              </p>
              <h3
                id="dossier-title"
                className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl"
              >
                {active.title}
              </h3>

              <p className="mt-5 text-sm leading-7 text-muted sm:text-[15px]">
                {active.overview}
              </p>

              {/* Methodology Pipeline */}
              {active.methodology ? (
                <div className="mt-9 border-t border-hairline pt-6">
                  <h4 className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
                    Methodology Sequence
                  </h4>
                  <ol className="mt-4 grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-3">
                    {active.methodology.map((step, idx) => (
                      <li key={step} className="bg-canvas p-3.5">
                        <span className="font-mono text-[10px] text-accent">
                          0{idx + 1}
                        </span>
                        <p className="mt-1 text-xs font-medium text-ink">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              {/* Ruled Findings Ledger */}
              <div className="mt-9 border-t border-hairline pt-6">
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
                  {active.findingsTitle} ({active.findings.length})
                </h4>
                <div className="mt-4 divide-y divide-hairline border-y border-hairline">
                  {active.findings.map((finding, idx) => (
                    <div
                      key={finding.title}
                      className="grid gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <span className="font-mono text-[11px] text-subtle sm:col-span-1">
                        0{idx + 1}
                      </span>
                      <div className="sm:col-span-11">
                        <p className="text-sm font-medium text-ink">
                          {finding.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-6 text-muted">
                          {finding.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Environment & Tooling */}
              <div className="mt-9 border-t border-hairline pt-6">
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
                  Environment &amp; Tooling
                </h4>
                <p className="mt-3 font-mono text-xs leading-7 text-ink">
                  {active.tools.join("  ·  ")}
                </p>
              </div>

              {/* Deliverable / Outcome */}
              <div className="mt-9 border-t border-hairline pt-6">
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
                  {active.takeawaysTitle}
                </h4>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {active.takeaways}
                </p>
              </div>
            </div>

            {/* Sticky Footer with External POC / Report Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-surface px-6 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-3">
                {active.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-xs font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-ink"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="cursor-pointer font-mono text-xs uppercase text-muted transition-colors hover:text-ink"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
