"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BadgeCheck, Check, Copy, Eye, X } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";

export function CertificationsSection() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCert(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCert]);

  const handleCopy = async (credentialId: string) => {
    try {
      await navigator.clipboard.writeText(credentialId);
      setCopiedId(credentialId);
      window.setTimeout(() => {
        setCopiedId((current) => (current === credentialId ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const openCertModal = (cert: CertificationItem) => {
    setActiveImageIndex(0);
    setActiveCert(cert);
  };

  return (
    <section
      id="certifications"
      className="scroll-mt-24 border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-emerald-400 uppercase">
              05 / Credentials
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Verified Certifications
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-400">
            Industry-recognized cybersecurity certifications with verifiable
            credential IDs and full certificate previews.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => {
            const isCopied = copiedId === cert.credentialId;
            return (
              <article
                key={cert.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c1016] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/30 hover:shadow-xl hover:shadow-black/40"
              >
                {/* Certificate thumbnail preview */}
                <button
                  type="button"
                  onClick={() => openCertModal(cert)}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] bg-[#11161f] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-400/60"
                >
                  <Image
                    src={cert.images[0].src}
                    alt={cert.images[0].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0c1016] via-[#0c1016]/25 to-transparent"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#090c11]/85 px-2.5 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-md transition-colors group-hover:border-emerald-400/40 group-hover:text-emerald-300">
                    <Eye className="h-3.5 w-3.5" />
                    <span>
                      {cert.images.length > 1
                        ? `Preview (${cert.images.length} pages)`
                        : "Preview"}
                    </span>
                  </span>
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-emerald-300 uppercase">
                      <BadgeCheck className="h-3 w-3" />
                      Verified
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {cert.issued}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-base font-semibold leading-snug text-slate-100">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-emerald-300/90">
                    {cert.issuer}
                  </p>

                  {cert.scope ? (
                    <p className="mt-2.5 font-mono text-[11px] text-slate-400">
                      {cert.scope}
                    </p>
                  ) : null}

                  <div className="mt-auto space-y-2 border-t border-white/[0.07] pt-4 text-xs">
                    {cert.validUntil ? (
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Valid Until</span>
                        <span className="font-mono text-slate-200">
                          {cert.validUntil}
                        </span>
                      </div>
                    ) : null}

                    <div className="flex items-center justify-between gap-2">
                      <span className="shrink-0 text-slate-400">ID</span>
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span
                          title={cert.credentialId}
                          className="truncate font-mono text-[11px] text-slate-200"
                        >
                          {cert.credentialId}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(cert.credentialId)}
                          aria-label={`Copy credential ID for ${cert.title}`}
                          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
                        >
                          {isCopied ? (
                            <Check className="h-3 w-3 text-emerald-400" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {activeCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveCert(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
        >
          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0b0f15] shadow-2xl shadow-black/80">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0e131b] px-5 py-4 sm:px-6">
              <div>
                <h3
                  id="cert-modal-title"
                  className="text-base font-semibold text-slate-50 sm:text-lg"
                >
                  {activeCert.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-slate-400">
                  {activeCert.issuer} · ID: {activeCert.credentialId}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {activeCert.images.length > 1 ? (
                  <div className="flex items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
                    {activeCert.images.map((img, index) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                          activeImageIndex === index
                            ? "bg-emerald-500 text-slate-950"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {img.label}
                      </button>
                    ))}
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#07090c] p-4 sm:p-6">
              <div className="relative mx-auto aspect-[16/11] w-full max-w-3xl overflow-hidden rounded-xl border border-white/10 bg-[#11161f]">
                <Image
                  src={activeCert.images[activeImageIndex].src}
                  alt={activeCert.images[activeImageIndex].alt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 860px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
