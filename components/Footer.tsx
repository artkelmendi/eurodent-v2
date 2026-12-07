"use client";

import { useRef } from "react";
import { Mark } from "./Logo";
import { ArrowDown, Instagram } from "./icons";
import { gsap, useGSAP, scrollToId } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { CONTACT } from "@/lib/copy";

/** Curtain footer: the page lifts away to reveal the clinic's original black logo plate. */
export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();

  useGSAP(
    () => {
      const el = root.current!;
      const [logo] = Array.from(el.querySelectorAll<HTMLElement>("[data-f=logo]"));
      const [mark] = Array.from(el.querySelectorAll<HTMLElement>("[data-f=mark]"));
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true } })
        .fromTo(logo, { yPercent: 35, scale: 0.88, opacity: 0.2 }, { yPercent: 0, scale: 1, opacity: 1, ease: "none" }, 0)
        .fromTo(mark, { rotation: -90, scale: 0.6 }, { rotation: 0, scale: 1, ease: "none" }, 0);
    },
    { scope: root },
  );

  return (
    <footer
      ref={root}
      className="relative h-[min(620px,100svh)]"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
    >
      <div className="fixed bottom-0 left-0 flex h-[min(620px,100svh)] w-full flex-col bg-ink text-white">
        <div className="pointer-events-none absolute left-1/2 top-[38%] h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(39,166,223,0.16),transparent)]" />

        <div data-f="logo" className="relative flex flex-1 flex-col items-center justify-center px-[var(--gutter)] text-center">
          <span data-f="mark" className="block size-[clamp(64px,7vw,96px)]">
            <Mark id="ft" className="size-full drop-shadow-[0_0_40px_rgba(39,166,223,0.45)]" />
          </span>
          <p className="mt-6 font-display text-[clamp(44px,9vw,150px)] leading-none tracking-[0.12em]">EURODENT</p>
          <p className="mt-4 pl-[0.6em] font-display text-[clamp(11px,1.3vw,17px)] tracking-[0.6em] text-blue">DENTAL CLINIC</p>
          <p className="mt-8 font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/50">{t.footer.tagline}</p>
        </div>

        <div className="relative border-t border-white/10 px-[var(--gutter)] py-6">
          <div className="flex flex-col gap-5 text-[13.5px] text-white/65 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {CONTACT.phones.map((p) => (
                <a key={p.href} href={p.href} className="u-link hover:text-white">
                  {p.display}
                </a>
              ))}
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
                <Instagram className="size-4" /> Instagram
              </a>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span>
                © 2026 EuroDent Dental Clinic · Pejë. {t.footer.rights}
              </span>
              <button onClick={() => scrollToId("top")} className="group flex items-center gap-2 text-white">
                <span className="hidden sm:inline">{t.footer.top}</span>
                <span className="grid size-9 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-blue">
                  <ArrowDown className="size-3.5 rotate-180" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
