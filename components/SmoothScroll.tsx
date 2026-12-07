"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, setLenis, onIntroDone, prefersReducedMotion } from "@/lib/motion";

export default function SmoothScroll() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    // phones: the URL bar showing/hiding shouldn't re-measure every trigger
    ScrollTrigger.config({ ignoreMobileResize: true });

    // weak devices keep every motion but drop the costly paint effects (backdrop blur etc.)
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const weak =
      (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 || nav.connection?.saveData === true;
    document.documentElement.classList.toggle("lowfx", weak);

    const reduce = prefersReducedMotion();
    const lenis = reduce ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, autoRaf: false });
    const tick = (t: number) => lenis?.raf(t * 1000);

    if (lenis) {
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenis.stop();
    }

    const off = onIntroDone(() => {
      lenis?.start();
      ScrollTrigger.refresh();
    });

    // fonts change line heights -> re-measure triggers
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      off();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
