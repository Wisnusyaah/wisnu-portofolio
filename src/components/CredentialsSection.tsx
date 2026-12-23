"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";

export function CredentialsSection() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [pageIdx, setPageIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCert]);

  const openLightbox = (cert: CertificationItem) => {
    setPageIdx(0);
    setActiveCert(cert);
  };

  const copyCredentialId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="credentials"
      className="scroll-mt-14 border-b border-hairline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
              ( Verified Credentials )
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
              Certifications{" "}
              <span className="font-serif italic font-normal text-muted">
                &amp; Plates
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Click any plate to inspect the full certificate document, including
            the 20-module Merdeka Siber syllabus.
          </p>
        </div>

        {/* Exhibition Plate Gallery */}
        <div className="grid gap-8 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => {
            const isCopied = copiedId === cert.credentialId;
            return (
              <article
                key={cert.id}
                className="group flex flex-col border-t border-hairline pt-5"
              >
                <div className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-[0.1em] text-subtle uppercase">
                  <span>PLATE {cert.index}</span>
                  <span>{cert.issued}</span>
                </div>

                {/* Flat matte exhibition frame */}
                <button
                  type="button"
                  onClick={() => openLightbox(cert)}
                  className="relative aspect-[16/11] w-full cursor-pointer overflow-hidden border border-hairline bg-mat p-4 text-left transition-colors group-hover:border-hairline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="relative h-full w-full overflow-hidden">
                    <Image
                      src={cert.images[0].src}
                      alt={cert.images[0].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <div className="mt-5 flex flex-1 flex-col">
                  <h3 className="text-lg font-medium leading-snug tracking-[-0.015em] text-ink">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-serif italic text-lg text-muted">
                    {cert.issuer}
                  </p>

                  {cert.scope ? (
                    <p className="mt-2 font-mono text-[11px] text-subtle">
                      {cert.scope}
                    </p>
                  ) : null}

                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between gap-2 border-t border-hairline py-2.5 font-mono text-[11px]">
                      <span className="shrink-0 text-subtle">ID</span>
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          title={cert.credentialId}
                          className="truncate text-ink"
                        >
                          {cert.credentialId}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyCredentialId(cert.credentialId)}
                          aria-label={`Copy credential ID for ${cert.title}`}
                          className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center border border-hairline text-subtle transition-colors hover:border-ink hover:text-ink"
                        >
                          {isCopied ? (
                            <Check className="h-3 w-3 text-accent" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-hairline pt-3 font-mono text-[11px]">
                      <span className="text-subtle">
                        {cert.validUntil
                          ? `Valid thru ${cert.validUntil}`
                          : "No Expiration"}
                      </span>
                      <button
                        type="button"
                        onClick={() => openLightbox(cert)}
                        className="inline-flex cursor-pointer items-center gap-1 uppercase text-ink transition-colors hover:text-accent"
                      >
                        <span>
                          {cert.images.length > 1 ? "Inspect (2)" : "Inspect"}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Architectural Certificate Lightbox */}
      {activeCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveCert(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div className="flex max-h-[92vh] w-full max-w-5xl flex-col border border-hairline-strong bg-canvas text-ink">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline px-5 py-4 sm:px-7">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
                  PLATE {activeCert.index} · {activeCert.issuer}
                </p>
                <h3
                  id="lightbox-title"
                  className="mt-1 text-base font-medium text-ink sm:text-lg"
                >
                  {activeCert.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                {activeCert.images.length > 1 ? (
                  <div className="flex border border-hairline font-mono text-[11px]">
                    {activeCert.images.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setPageIdx(idx)}
                        className={`cursor-pointer px-3 py-1.5 uppercase transition-colors ${
                          pageIdx === idx
                            ? "bg-ink text-canvas"
                            : "text-muted hover:text-ink"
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
                  aria-label="Close certificate lightbox"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-hairline text-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-mat p-4 sm:p-8">
              <div className="relative mx-auto aspect-[16/11] w-full max-w-4xl bg-surface">
                <Image
                  key={activeCert.images[pageIdx].src}
                  src={activeCert.images[pageIdx].src}
                  alt={activeCert.images[pageIdx].alt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 960px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline px-5 py-3 font-mono text-[11px] text-subtle sm:px-7">
              <span>CREDENTIAL ID: {activeCert.credentialId}</span>
              <span>
                ISSUED {activeCert.issued.toUpperCase()}
                {activeCert.validUntil
                  ? ` · VALID UNTIL ${activeCert.validUntil.toUpperCase()}`
                  : ""}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
