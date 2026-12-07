"use client";

import { useEffect, useRef } from "react";
import { Mark } from "./Logo";
import { gsap, ScrollTrigger, getLenis, prefersReducedMotion } from "@/lib/motion";
import type { Lang } from "@/lib/copy";

const NAMES: Record<Lang, string> = { sq: "Shqip", en: "English" };

type Props = { from: Lang; to: Lang | null; onCovered: () => void; onDone: () => void };

/**
 * Language switch: a white panel sweeps up behind a blue "scan light",
 * the language name rolls over, copy swaps while the screen is covered,
 * then the panel lifts away.
 */
export default function LangCurtain({ from, to, onCovered, onDone }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const cb = useRef({ onCovered, onDone });
  useEffect(() => {
    cb.current = { onCovered, onDone };
  });

  useEffect(() => {
    if (!to) return;
    if (prefersReducedMotion()) {
      cb.current.onCovered();
      cb.current.onDone();
      return;
    }
    const el = ref.current!;
    const q = (s: string) => el.querySelector<HTMLElement>(s)!;
    const panel = q("[data-lc=panel]");
    const fromW = q("[data-lc=from]");
    const toW = q("[data-lc=to]");
    const meta = q("[data-lc=meta]");
    const lines = Array.from(el.querySelectorAll<HTMLElement>("[data-lc=edge]"));
    const lenis = getLenis();
    lenis?.stop();

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(el, { visibility: "hidden" });
        lenis?.start();
        cb.current.onDone();
      },
    });
    tl.set(el, { visibility: "visible" })
      .fromTo(panel, { yPercent: 102 }, { yPercent: 0, duration: 0.6, ease: "expo.inOut" })
      .fromTo(lines, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0)
      .fromTo(meta, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out" }, 0.3)
      .fromTo(fromW, { yPercent: 0 }, { yPercent: -110, duration: 0.6, ease: "expo.inOut" }, 0.45)
      .fromTo(toW, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "expo.inOut" }, 0.45)
      .add(() => cb.current.onCovered(), 0.62)
      // re-measure pinned sections once the new copy has rendered
      .add(() => requestAnimationFrame(() => ScrollTrigger.refresh()), 0.75)
      .to(meta, { opacity: 0, y: -10, duration: 0.35, ease: "power2.in" }, 1.08)
      .to(toW, { yPercent: -110, duration: 0.5, ease: "power3.in" }, 1.08)
      .to(panel, { yPercent: -102, duration: 0.65, ease: "expo.inOut" }, 1.18);

    return () => {
      tl.kill();
    };
  }, [to]);

  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 z-[95]" style={{ visibility: "hidden" }} aria-hidden="true">
      <div data-lc="panel" className="pointer-events-auto absolute inset-0 flex items-center justify-center bg-white">
        <span
          data-lc="edge"
          className="absolute inset-x-0 top-0 h-[2px] bg-blue shadow-[0_0_28px_8px_rgba(39,166,223,0.5)]"
        />
        <span
          data-lc="edge"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-blue shadow-[0_0_28px_8px_rgba(39,166,223,0.5)]"
        />
        <div className="text-center">
          <div data-lc="meta" className="kicker flex items-center justify-center gap-3">
            <Mark id="lc" className="size-6" />
            <span>
              {from.toUpperCase()} → {(to ?? from).toUpperCase()}
            </span>
          </div>
          <div className="relative mt-6 overflow-hidden pb-[0.12em] font-display text-[clamp(60px,12vw,170px)] leading-[1.05] tracking-[-0.02em]">
            <span data-lc="from" className="block">
              {NAMES[from]}
            </span>
            <span data-lc="to" className="absolute inset-0 block text-blue-ink">
              {NAMES[to ?? from]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
