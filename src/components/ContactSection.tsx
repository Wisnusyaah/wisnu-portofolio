"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const copyValue = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0e141c] to-[#0a0d12] p-7 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-0 h-72 w-72 rounded-full bg-emerald-500/[0.09] blur-[100px]"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs tracking-[0.2em] text-emerald-400 uppercase">
                06 / Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                Ready to contribute to your security team.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400 sm:text-[15px]">
                Available for full-time Penetration Tester, Junior Security
                Analyst, SOC / Blue Team, or Application Security roles in
                Indonesia or remote. Reach out directly or grab my latest CV.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-400"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send an Email</span>
                </a>
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvDownloadName}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <Download className="h-4 w-4 text-emerald-400" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
              {/* Email Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#090c11]/85 p-5 transition-colors hover:border-emerald-400/30">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <button
                    type="button"
                    onClick={() => copyValue("email", PROFILE.email)}
                    className="inline-flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 font-mono text-[11px] text-slate-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[11px] text-slate-500 uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block truncate text-sm font-medium text-slate-100 transition-colors hover:text-emerald-300"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#090c11]/85 p-5 transition-colors hover:border-emerald-400/30">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Phone className="h-4 w-4" />
                  </span>
                  <button
                    type="button"
                    onClick={() => copyValue("phone", PROFILE.phoneDisplay)}
                    className="inline-flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 font-mono text-[11px] text-slate-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[11px] text-slate-500 uppercase">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-1 block text-sm font-medium text-slate-100 transition-colors hover:text-emerald-300"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* LinkedIn Card */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#090c11]/85 p-5 transition-colors hover:border-emerald-400/30"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[11px] text-slate-500 uppercase">
                    LinkedIn
                  </p>
                  <p className="mt-1 truncate text-sm font-medium text-slate-100 group-hover:text-emerald-300">
                    {PROFILE.linkedinDisplay}
                  </p>
                </div>
              </a>

              {/* GitHub Card */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#090c11]/85 p-5 transition-colors hover:border-emerald-400/30"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Github className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[11px] text-slate-500 uppercase">
                    GitHub
                  </p>
                  <p className="mt-1 truncate text-sm font-medium text-slate-100 group-hover:text-emerald-300">
                    {PROFILE.githubDisplay}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
