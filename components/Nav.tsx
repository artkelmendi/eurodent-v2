"use client";

import { useRef, useState } from "react";
import { Mark, Wordmark } from "./Logo";
import { Arrow, Phone } from "./icons";
import { gsap, ScrollTrigger, useGSAP, onIntroDone, scrollToId, getLenis } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { CONTACT, type Lang } from "@/lib/copy";

function LangToggle({ className = "" }: { className?: string }) {
  const { target: lang, setLang } = useLang();
  const opts: Lang[] = ["sq", "en"];
  return (
    <div className={`relative flex h-9 items-center rounded-full bg-paper p-1 ring-1 ring-line ${className}`}>
      <span
        className="absolute left-1 top-1 h-7 w-[38px] rounded-full bg-white shadow-[0_2px_8px_-2px_rgba(11,17,23,0.25)] transition-transform duration-500 ease-[var(--ease-out-expo)]"
        style={{ transform: `translateX(${lang === "en" ? 38 : 0}px)` }}
      />
      {opts.map((o) => (
        <button
          key={o}
          onClick={() => setLang(o)}
          aria-pressed={lang === o}
          className={`relative z-10 h-7 w-[38px] font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
            lang === o ? "text-ink" : "text-ink-3 hover:text-ink-2"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export default function Nav() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      const el = ref.current!;
      const items = Array.from(el.querySelectorAll<HTMLElement>("[data-n=item]"));
      gsap.set(items, { opacity: 0, y: -14 });
      const off = onIntroDone(() =>
        gsap.to(items, { opacity: 1, y: 0, duration: 1.1, stagger: 0.06, ease: "expo.out", delay: 0.25 }),
      );

      let hidden = false;
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          el.dataset.scrolled = y > 40 ? "true" : "false";
          const shouldHide = y > 500 && self.direction === 1;
          if (shouldHide !== hidden) {
            hidden = shouldHide;
            gsap.to(el, { yPercent: hidden ? -100 : 0, duration: 0.7, ease: "expo.out", overwrite: "auto" });
          }
        },
      });
      return () => {
        off();
        st.kill();
      };
    },
    { scope: ref },
  );

  const go = (id: string) => {
    setOpen(false);
    getLenis()?.start();
    scrollToId(id);
  };

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) getLenis()?.stop();
    else getLenis()?.start();
  };

  return (
    <>
      <header
        ref={ref}
        className="fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 data-[scrolled=true]:bg-white/95 data-[scrolled=true]:shadow-[0_1px_0_rgba(11,17,23,0.06)] md:data-[scrolled=true]:bg-white/80 md:data-[scrolled=true]:backdrop-blur-xl"
      >
        <div className="flex h-[var(--nav-h)] items-center justify-between gap-6 px-[var(--gutter)]">
          <button onClick={() => go("top")} className="flex items-center gap-3" aria-label="EuroDent — home">
            <span data-nav-mark className="block size-9">
              <Mark id="nav" className="size-full" />
            </span>
            <span data-n="item">
              <Wordmark />
            </span>
          </button>

          <nav className="hidden items-center gap-9 lg:flex">
            {t.nav.links.map((l) => (
              <button key={l.id} data-n="item" onClick={() => go(l.id)} className="group text-[14.5px] font-medium text-ink">
                <span className="roll">
                  <span>{l.label}</span>
                  <span aria-hidden="true" className="text-blue-ink">
                    {l.label}
                  </span>
                </span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span data-n="item" className="hidden sm:block">
              <LangToggle />
            </span>
            <span data-n="item" className="hidden md:block">
              <button onClick={() => go("kontakti")} className="btn btn-dark !h-11 !pl-5 !pr-[6px] !text-[14px]">
                <span className="roll">
                  <span>{t.nav.book}</span>
                  <span aria-hidden="true">{t.nav.book}</span>
                </span>
                <span className="btn-dot !size-8">
                  <Arrow className="size-3.5" />
                </span>
              </button>
            </span>
            <button
              data-n="item"
              onClick={toggle}
              className="flex h-11 items-center gap-3 rounded-full bg-paper pl-4 pr-3 ring-1 ring-line lg:hidden"
              aria-expanded={open}
            >
              <span className="kicker !text-[10.5px] text-ink">{open ? t.nav.close : t.nav.menu}</span>
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 top-0 h-[1.5px] w-full bg-ink transition-transform duration-500 ${open ? "translate-y-[5px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-ink transition-transform duration-500 ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div
        className="fixed inset-0 z-40 flex flex-col justify-between bg-white px-[var(--gutter)] pb-10 pt-[calc(var(--nav-h)+40px)] transition-[clip-path] duration-700 ease-[var(--ease-out-expo)] lg:hidden"
        style={{ clipPath: open ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-2">
          {t.nav.links.map((l, i) => (
            <li key={l.id} className="overflow-hidden">
              <button
                onClick={() => go(l.id)}
                tabIndex={open ? 0 : -1}
                className="display flex items-baseline gap-4 py-1 text-[clamp(40px,11vw,64px)] transition-transform duration-700 ease-[var(--ease-out-expo)]"
                style={{ transform: open ? "translateY(0)" : "translateY(110%)", transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              >
                <span className="font-mono text-[12px] tracking-[0.1em] text-blue-ink">0{i + 1}</span>
                {l.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-5">
          <LangToggle className="self-start" />
          {CONTACT.phones.map((p) => (
            <a key={p.href} href={p.href} tabIndex={open ? 0 : -1} className="flex items-center gap-3 text-[18px] font-medium">
              <Phone className="size-5 text-blue" /> {p.display}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
