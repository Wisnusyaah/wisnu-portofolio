"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const [monochrome, setMonochrome] = useState(false);

  return (
    <section id="top" className="border-b border-hairline">
      <div className="mx-auto max-w-[1360px] px-5 pt-6 pb-10 sm:px-8 sm:pt-8 sm:pb-14">
        {/* Monumental edge-to-edge Swiss display wordmark */}
        <div className="animate-rise pb-5 sm:pb-6">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
            <span>CYBERSECURITY ENGINEER · OFFENSIVE &amp; EDR</span>
            <span>PORTFOLIO EDITION — 2026</span>
          </div>
          <h1 className="text-[clamp(2.75rem,8.4vw,7.9rem)] leading-[0.88] font-semibold tracking-[-0.045em] text-ink uppercase">
            Wisnu Gholimsyah
          </h1>
        </div>

        {/* Hairline split into asymmetric 12-column editorial spread */}
        <div className="grid gap-8 border-t border-hairline pt-6 sm:pt-7 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 columns: Editorial thesis + clear recruiter CTAs */}
          <div className="animate-rise-delay-1 flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="max-w-2xl text-[clamp(1.6rem,2.85vw,2.5rem)] leading-[1.16] tracking-[-0.025em] text-ink">
                Breaking web applications before adversaries do—specializing in{" "}
                <span className="font-serif italic font-normal text-ink">
                  penetration testing
                </span>
                ,{" "}
                <span className="font-serif italic font-normal text-ink">
                  vulnerability research
                </span>
                , and{" "}
                <span className="font-serif italic font-normal text-ink">
                  Wazuh EDR
                </span>
                .
              </p>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-[15px]">
                B.Sc. Informatics graduate from Telkom University and former AI
                Engineer Intern at BPJS Kesehatan. Documented 18 security
                findings across live web assessments and 100 Merdeka Siber
                offensive labs, delivered with manual CVSS v3.1 reporting.
              </p>

              {/* Sharp architectural CTAs — zero glow slop */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvDownloadName}
                  className="group inline-flex items-center gap-2.5 bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV (PDF)</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-hairline-strong px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Contact Me</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="#work"
                  className="link-editorial ml-1 py-2 font-mono text-xs tracking-[0.06em] text-muted uppercase hover:text-ink"
                >
                  <span>Selected Work</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom contact strip with single surgical accent link */}
            <div className="mt-8 grid gap-4 border-t border-hairline pt-5 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
                  Direct Email
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="link-editorial mt-1.5 text-sm font-medium text-accent"
                >
                  <span>{PROFILE.email}</span>
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
                  Status
                </p>
                <p className="mt-1.5 text-sm text-ink">
                  Open to Pentest &amp; SecOps roles
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
                  Channels
                </p>
                <div className="mt-1.5 flex items-center gap-4 text-sm text-muted">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-ink"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-ink"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 columns: Exhibition portrait plate (sharp geometry, caption outside photo) */}
          <div className="animate-rise-delay-2 lg:col-span-5">
            <figure className="mx-auto max-w-md border border-hairline bg-surface lg:ml-auto lg:max-w-[440px]">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-mat">
                <Image
                  src={PROFILE.portraitPath}
                  alt={`${PROFILE.name} — ${PROFILE.role}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 440px"
                  className={`object-cover object-[center_16%] transition-all duration-500 ${
                    monochrome
                      ? "grayscale contrast-115"
                      : "grayscale-[12%] contrast-[1.03]"
                  }`}
                />
              </div>

              <figcaption className="flex items-center justify-between gap-3 border-t border-hairline px-4 py-2.5 font-mono text-[11px] tracking-[0.06em]">
                <span className="text-muted">
                  FIG. 01 — {PROFILE.locationShort.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => setMonochrome((prev) => !prev)}
                  className="cursor-pointer uppercase text-subtle transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
                >
                  {monochrome ? "B&W ( Y )" : "B&W ( N )"}
                </button>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Hairline specification ledger (replaces generic 4-box KPI grid) */}
        <dl className="mt-10 grid grid-cols-2 border-y border-hairline lg:mt-12 lg:grid-cols-4">
          {PROFILE.ledger.map((item, idx) => (
            <div
              key={item.label}
              className={`py-5 pr-4 ${
                idx > 0 ? "lg:border-l lg:border-hairline lg:pl-6" : ""
              } ${idx % 2 === 1 ? "border-l border-hairline pl-4 lg:pl-6" : ""} ${
                idx >= 2 ? "border-t border-hairline lg:border-t-0" : ""
              }`}
            >
              <dt className="font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
                {item.label}
              </dt>
              <dd className="mt-2 font-mono text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                {item.value}
              </dd>
              <dd className="mt-1 text-xs text-muted">{item.subvalue}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
