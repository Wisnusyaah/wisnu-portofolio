"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  FileText,
  Layers,
  ShieldAlert,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

const CATEGORIES = [
  "All",
  "Offensive Security",
  "Detection & EDR",
  "Network Engineering",
] as const;

const TONE_CLASSES: Record<ProjectItem["statusTone"], string> = {
  emerald: "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
  rose: "border-rose-400/30 bg-rose-500/10 text-rose-300",
  amber: "border-amber-400/30 bg-amber-500/10 text-amber-300",
  cyan: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
};

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-emerald-400 uppercase">
              02 / Selected Work
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Security Projects &amp; Case Studies
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-6 text-slate-400">
              Hands-on vulnerability assessments, Wazuh EDR simulations,
              offensive lab sprints, and segmented network deployments. Click
              any card to inspect full methodology and POC reports.
            </p>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${
                    isSelected
                      ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                      : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case study grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveProject(project)}
              className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0c1016] p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/35 hover:bg-[#0f141c] hover:shadow-xl hover:shadow-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-slate-500">
                    {project.code}
                  </span>
                  <span className="text-slate-700">/</span>
                  <span className="text-xs font-medium text-slate-400">
                    {project.category}
                  </span>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${TONE_CLASSES[project.statusTone]}`}
                >
                  {project.statusLabel}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-100 transition-colors group-hover:text-emerald-300 sm:text-xl">
                {project.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">
                {project.summary}
              </p>

              {/* Tool preview chips */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tools.slice(0, 4).map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tool}
                  </span>
                ))}
                {project.tools.length > 4 ? (
                  <span className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-slate-400">
                    +{project.tools.length - 4} more
                  </span>
                ) : null}
              </div>

              {/* Clean footer */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4 text-xs">
                <div className="flex items-center gap-2 font-mono text-slate-400">
                  <span>{project.metricPrimary}</span>
                  <span className="text-slate-600">·</span>
                  <span>{project.metricSecondary}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300 transition-transform group-hover:translate-x-0.5">
                  <span>Inspect Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {activeProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveProject(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        >
          <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0b0f15] shadow-2xl shadow-black/70">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#0e131b] px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-slate-400">
                    {activeProject.code}
                  </span>
                  <span className="text-slate-600">·</span>
                  <span className="text-xs font-medium text-slate-300">
                    {activeProject.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${TONE_CLASSES[activeProject.statusTone]}`}
                  >
                    {activeProject.statusLabel}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-white/25 hover:text-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
              <div>
                <h4 className="font-mono text-xs tracking-[0.16em] text-emerald-400 uppercase">
                  Overview
                </h4>
                <p className="mt-2.5 text-sm leading-7 text-slate-300">
                  {activeProject.overview}
                </p>
              </div>

              {activeProject.methodology ? (
                <div>
                  <div className="flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5 text-emerald-400" />
                    <h4 className="font-mono text-xs tracking-[0.16em] text-emerald-400 uppercase">
                      Methodology Flow
                    </h4>
                  </div>
                  <ol className="mt-3 grid gap-2 sm:grid-cols-3">
                    {activeProject.methodology.map((step, index) => (
                      <li
                        key={step}
                        className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 text-xs text-slate-200"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 font-mono text-[10px] font-semibold text-emerald-300">
                          {index + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              <div>
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-3.5 w-3.5 text-emerald-400" />
                  <h4 className="font-mono text-xs tracking-[0.16em] text-emerald-400 uppercase">
                    {activeProject.findingsTitle}
                  </h4>
                </div>
                <ul className="mt-3 divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-white/[0.02]">
                  {activeProject.findings.map((finding, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 px-4 py-3 text-sm leading-6 text-slate-200"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-400/80" />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-[0.16em] text-emerald-400 uppercase">
                  Tools &amp; Environment
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] p-4">
                <h4 className="font-mono text-xs tracking-[0.16em] text-emerald-300 uppercase">
                  {activeProject.takeawaysTitle}
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-200">
                  {activeProject.takeaways}
                </p>
              </div>
            </div>

            {/* Modal Footer with POC / Report Links */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0e131b] px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                {activeProject.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                  >
                    {link.kind === "certificate" ? (
                      <Award className="h-3.5 w-3.5" />
                    ) : (
                      <FileText className="h-3.5 w-3.5" />
                    )}
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-slate-100"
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
