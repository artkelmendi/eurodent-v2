"use client";

import { useRef, useState } from "react";
import { Mark } from "./Logo";
import { gsap, useGSAP, markIntroDone, prefersReducedMotion } from "@/lib/motion";
import { useLang } from "@/lib/i18n";

const WORD = "EURODENT".split("");

/**
 * Logo reveal: the blue disc lights up like a lamp lens, the tooth rises into it,
 * the wordmark rises letter by letter, then the mark flies into the navbar while
 * the white curtain lifts off the (still dark) operatory.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const { t } = useLang();

  useGSAP(
    () => {
      const el = root.current!;
      const q = <T extends Element = HTMLElement>(s: string) => Array.from(el.querySelectorAll<T>(s));
      const navMark = document.querySelector<HTMLElement>("[data-nav-mark]");
      const finish = () => {
        if (navMark) gsap.set(navMark, { opacity: 1 });
        document.documentElement.classList.remove("is-intro");
        markIntroDone();
        setGone(true);
      };

      const skip = new URLSearchParams(window.location.search).has("nointro");
      if (skip || prefersReducedMotion()) {
        finish();
        return;
      }

      document.documentElement.classList.add("is-intro");
      if (navMark) gsap.set(navMark, { opacity: 0 });

      const [group] = q("[data-pl=group]");
      const [markWrap] = q("[data-pl=markwrap]");
      const [disc] = q<SVGElement>("[data-mark=disc]");
      const [tooth] = q<SVGElement>("[data-mark=tooth]");
      const [shine] = q<SVGElement>("[data-mark=shine]");
      const rings = q("[data-pl=ring]");
      const chars = q("[data-pl=char]");
      const [sub] = q("[data-pl=sub]");
      const [bar] = q("[data-pl=bar]");
      const [count] = q("[data-pl=count]");
      const [bg] = q("[data-pl=bg]");
      const meta = q("[data-pl=meta]");
      const [foot] = q("[data-pl=foot]");

      gsap.set(group, { opacity: 1 });
      gsap.set(disc, { scale: 0, svgOrigin: "50 50" });
      gsap.set(tooth, { y: 74 });
      gsap.set(chars, { yPercent: 115 });
      gsap.set(sub, { opacity: 0, letterSpacing: "1.6em" });
      gsap.set(bar, { scaleX: 0, transformOrigin: "0 50%" });
      gsap.set(meta, { opacity: 0, y: 10 });

      const counter = { v: 0 };
      const tl = gsap.timeline({ delay: 0.25 });

      tl.to(meta, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, 0)
        .to(bar, { scaleX: 1, duration: 2.1, ease: "power3.inOut" }, 0)
        .to(
          counter,
          {
            v: 100,
            duration: 2.1,
            ease: "power3.inOut",
            onUpdate: () => {
              count.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0,
        )
        .to(disc, { scale: 1, duration: 1.1, ease: "expo.out" }, 0.05)
        .fromTo(
          rings,
          { scale: 0.9, opacity: 0.55 },
          { scale: 2.8, opacity: 0, duration: 1.6, stagger: 0.28, ease: "power2.out" },
          0.15,
        )
        .to(tooth, { y: 0, duration: 1.15, ease: "expo.out" }, 0.4)
        .fromTo(shine, { x: 0, opacity: 0.55 }, { x: 200, opacity: 0.55, duration: 1, ease: "power2.inOut" }, 1.0)
        .set(shine, { opacity: 0 })
        .to(chars, { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.55)
        .to(sub, { opacity: 1, letterSpacing: "0.62em", duration: 1.4, ease: "expo.out" }, 0.95)
        // ---- exit
        .addLabel("exit", 2.55)
        .to(chars, { yPercent: -115, duration: 0.6, stagger: 0.03, ease: "power3.in" }, "exit")
        .to(sub, { opacity: 0, y: -8, duration: 0.45, ease: "power2.in" }, "exit")
        .to(foot, { opacity: 0, duration: 0.5 }, "exit+=0.2")
        .to(bar, { scaleX: 0, transformOrigin: "100% 50%", duration: 0.6, ease: "power3.in" }, "exit")
        .add(() => {
          // fly the mark into the navbar mark
          if (!navMark) return;
          const a = markWrap.getBoundingClientRect();
          const b = navMark.getBoundingClientRect();
          gsap.to(markWrap, {
            x: b.left + b.width / 2 - (a.left + a.width / 2),
            y: b.top + b.height / 2 - (a.top + a.height / 2),
            scale: b.width / a.width,
            duration: 1.15,
            ease: "expo.inOut",
          });
        }, "exit+=0.35")
        .to(bg, { yPercent: -100, duration: 1.15, ease: "expo.inOut" }, "exit+=0.45")
        .add(finish, "exit+=1.5");

      const speedUp = () => tl.timeScale(2.5);
      el.addEventListener("pointerdown", speedUp);
      return () => el.removeEventListener("pointerdown", speedUp);
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div ref={root} className="preloader fixed inset-0 z-[100] cursor-progress" aria-hidden="true">
      <div data-pl="bg" className="absolute inset-0 bg-white" />
      <div data-pl="group" className="absolute inset-0 grid place-items-center" style={{ opacity: 0 }}>
        <div className="flex flex-col items-center">
          <div data-pl="markwrap" className="relative size-[86px] sm:size-[104px]">
            <span data-pl="ring" className="absolute inset-0 rounded-full border border-blue/60" />
            <span data-pl="ring" className="absolute inset-0 rounded-full border border-blue/40" />
            <Mark id="pl" className="relative size-full drop-shadow-[0_14px_30px_rgba(39,166,223,0.35)]" />
          </div>
          <div className="mt-7 flex font-display text-[clamp(42px,8vw,92px)] leading-none tracking-[0.12em] text-ink">
            {WORD.map((c, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.06em]">
                <span data-pl="char" className="inline-block">
                  {c}
                </span>
              </span>
            ))}
          </div>
          <div
            data-pl="sub"
            className="mt-4 whitespace-nowrap pl-[0.62em] font-display text-[clamp(11px,1.35vw,16px)] tracking-[0.62em] text-blue"
          >
            DENTAL CLINIC
          </div>
        </div>
        <div data-pl="foot" className="absolute inset-x-0 bottom-0 px-[var(--gutter)] pb-7">
          <div className="kicker flex items-end justify-between">
            <span data-pl="meta">{t.intro.city}</span>
            <span data-pl="meta" className="tabular-nums">
              <span data-pl="count">000</span>%
            </span>
          </div>
          <div className="mt-4 h-px w-full bg-line">
            <div data-pl="bar" className="h-px w-full bg-blue" />
          </div>
        </div>
      </div>
    </div>
  );
}
