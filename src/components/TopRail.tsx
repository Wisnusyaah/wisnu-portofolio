"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "profile", label: "Profile" },
  { id: "background", label: "Background" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

export function TopRail() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [clock, setClock] = useState<string>("--:--:--");
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const tick = () => setClock(formatter.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const y = window.scrollY;
      if (y < 260) {
        setActiveId("");
        return;
      }

      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveId(NAV_LINKS[NAV_LINKS.length - 1].id);
        return;
      }

      let current = "";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left identity + live WIB telemetry */}
        <div className="flex items-center gap-5 min-w-0">
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase whitespace-nowrap focus-visible:outline-none focus-visible:underline"
          >
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
            <span>W. GHOLIMSYAH</span>
          </a>

          <span
            className="hidden lg:inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-subtle tabular-nums whitespace-nowrap"
            aria-label="Local time in Bandung, Indonesia"
          >
            <span>BANDUNG, ID</span>
            <span>·</span>
            <span>{clock} WIB</span>
          </span>
        </div>

        {/* Center text navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-xs font-medium tracking-[0.02em] transition-colors focus-visible:outline-none focus-visible:underline ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[14px] h-[2px] bg-accent"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Right studio controls + CV link */}
        <div className="hidden md:flex items-center gap-5 font-mono text-[11px] tracking-[0.08em]">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "paper light" : "obsidian dark"} mode`}
            className="cursor-pointer uppercase text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:underline"
          >
            {theme === "dark" ? "Paper ( N )" : "Paper ( Y )"}
          </button>

          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvDownloadName}
            className="inline-flex items-center gap-1 uppercase text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:underline"
          >
            <span>CV.PDF</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted"
          >
            {theme === "dark" ? "Paper" : "Dark"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            className="inline-flex h-8 w-8 items-center justify-center border border-hairline text-ink"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-hairline bg-canvas px-5 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-hairline">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between border-t border-hairline pt-4 font-mono text-xs">
            <span className="text-subtle tabular-nums">{clock} WIB</span>
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1 text-accent"
            >
              <span>DOWNLOAD CV.PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
