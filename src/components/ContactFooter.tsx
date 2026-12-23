"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactFooter() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (kind: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => {
        setCopied((curr) => (curr === kind ? null : curr));
      }, 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <footer id="contact" className="scroll-mt-14">
      <div className="mx-auto max-w-[1360px] px-5 pt-20 pb-12 sm:px-8 sm:pt-28">
        <p className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
          ( Contact &amp; Availability )
        </p>

        {/* Monumental editorial closer */}
        <h2 className="mt-4 max-w-4xl text-[clamp(2.5rem,6.5vw,5.75rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-ink">
          Let&apos;s secure{" "}
          <span className="font-serif italic font-normal text-muted">
            what matters.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-[15px]">
          Open to Penetration Tester, Junior Cybersecurity Analyst, SOC / Blue
          Team, and Application Security opportunities in Indonesia or remote.
        </p>

        {/* Surgical highlight email + Download CV */}
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="link-editorial text-2xl font-medium tracking-[-0.02em] text-accent sm:text-4xl"
          >
            <span>{PROFILE.email}</span>
          </a>

          <button
            type="button"
            onClick={() => handleCopy("email", PROFILE.email)}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-hairline px-3 py-1.5 font-mono text-[11px] uppercase text-muted transition-colors hover:border-ink hover:text-ink"
          >
            {copied === "email" ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Hairline Contact & Resume Directory */}
        <div className="mt-14 grid border-y border-hairline sm:grid-cols-2 lg:grid-cols-4">
          {/* Resume PDF */}
          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvDownloadName}
            className="group flex flex-col justify-between py-6 pr-4 transition-colors hover:text-accent"
          >
            <span className="font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
              Curriculum Vitae
            </span>
            <span className="mt-3 inline-flex items-center justify-between text-sm font-medium text-ink group-hover:text-accent">
              <span>Download CV (PDF)</span>
              <Download className="h-4 w-4" />
            </span>
          </a>

          {/* Phone */}
          <div className="flex flex-col justify-between border-t border-hairline py-6 sm:border-t-0 sm:border-l sm:pl-6 lg:pr-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
                Phone / WhatsApp
              </span>
              <button
                type="button"
                onClick={() => handleCopy("phone", PROFILE.phoneDisplay)}
                className="cursor-pointer font-mono text-[10px] uppercase text-subtle hover:text-ink"
              >
                {copied === "phone" ? "Copied" : "Copy"}
              </button>
            </div>
            <a
              href={PROFILE.phoneHref}
              className="mt-3 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              {PROFILE.phoneDisplay}
            </a>
          </div>

          {/* LinkedIn */}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between border-t border-hairline py-6 sm:pr-4 lg:border-t-0 lg:border-l lg:pl-6"
          >
            <span className="font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
              LinkedIn
            </span>
            <span className="mt-3 inline-flex items-center justify-between text-sm font-medium text-ink group-hover:text-accent">
              <span>{PROFILE.linkedinDisplay}</span>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          {/* GitHub */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between border-t border-hairline py-6 sm:border-l sm:pl-6 lg:border-t-0"
          >
            <span className="font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
              GitHub
            </span>
            <span className="mt-3 inline-flex items-center justify-between text-sm font-medium text-ink group-hover:text-accent">
              <span>{PROFILE.githubDisplay}</span>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>

        {/* Bottom Swiss Colophon */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.08em] text-subtle uppercase">
          <span>© 2026 {PROFILE.name}</span>
          <span>BANDUNG / JAKARTA, INDONESIA</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex cursor-pointer items-center gap-1 text-muted transition-colors hover:text-ink"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
