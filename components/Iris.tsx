"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { pic } from "@/lib/asset";

/**
 * The lamp's lens becomes an iris: a small circle of light opens on scroll
 * until the whole clinic fills the screen, zooming out as it opens.
 * Built from a scaled round mask + counter-scaled photo (GPU transforms only,
 * no per-frame clip-path repaints) so it stays smooth on low-end phones.
 */
export default function Iris() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();

  useGSAP(
    () => {
      const el = root.current!;
      const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
      const [circle] = q("[data-i=circle]");
      const [inner] = q("[data-i=inner]");
      const [shade] = q("[data-i=shade]");
      const [label] = q("[data-i=label]");
      const [ring] = q("[data-i=ring]");
      const lines = q("[data-i=line]");
      const [cap] = q("[data-i=cap]");

      // p: 0 = small lens, 1 = full screen
      const st = { s0: 0.1, p: 0, z: 1.6 };
      const setCircleX = gsap.quickSetter(circle, "scaleX");
      const setCircleY = gsap.quickSetter(circle, "scaleY");
      const setInnerX = gsap.quickSetter(inner, "scaleX");
      const setInnerY = gsap.quickSetter(inner, "scaleY");
      gsap.set([circle, inner], { force3D: true, transformOrigin: "50% 50%" });
      const render = () => {
        const s = st.s0 + (1 - st.s0) * st.p;
        const z = st.z / s;
        setCircleX(s);
        setCircleY(s);
        setInnerX(z);
        setInnerY(z);
      };

      const fit = () => {
        const W = el.clientWidth;
        const H = el.clientHeight;
        const D = Math.hypot(W, H);
        const r0 = Math.max(56, 0.05 * D);
        gsap.set(circle, { width: D, height: D, left: (W - D) / 2, top: (H - D) / 2 });
        gsap.set(inner, { width: W, height: H, left: (D - W) / 2, top: (D - H) / 2 });
        gsap.set(ring, { width: r0 * 2, height: r0 * 2 });
        gsap.set(label, { top: H / 2 + r0 + 26 });
        st.s0 = (2 * r0) / D;
        render();
      };
      fit();
      window.addEventListener("resize", fit);

      gsap.set(shade, { opacity: 0 });
      gsap.set(lines, { yPercent: 110 });
      gsap.set(cap, { opacity: 0, y: 20 });
      gsap.fromTo(ring, { scale: 1, opacity: 0.9 }, { scale: 1.35, opacity: 0, duration: 2.2, repeat: -1, ease: "power2.out" });

      gsap
        .timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "+=150%", pin: true, scrub: 0.6 },
        })
        .to(label, { opacity: 0, y: 30, duration: 0.15, ease: "none" }, 0)
        .to(ring.parentElement, { autoAlpha: 0, duration: 0.1 }, 0)
        .to(st, { p: 1, duration: 0.7, ease: "power2.inOut", onUpdate: render }, 0)
        .to(st, { z: 1, duration: 0.85, ease: "power2.out", onUpdate: render }, 0)
        .to(shade, { opacity: 1, duration: 0.3 }, 0.5)
        .to(lines, { yPercent: 0, duration: 0.3, stagger: 0.08, ease: "power3.out" }, 0.62)
        .to(cap, { opacity: 1, y: 0, duration: 0.2 }, 0.78)
        .to({}, { duration: 0.15 });

      return () => window.removeEventListener("resize", fit);
    },
    { scope: root },
  );

  return (
    <section id="klinika" ref={root} className="relative h-[100svh] overflow-hidden bg-white">
      <div data-i="circle" className="absolute overflow-hidden rounded-full bg-paper will-change-transform">
        <div data-i="inner" className="absolute will-change-transform">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...pic("/img/clinic.webp")} alt="Dental treatment room" className="size-full object-cover" />
          <div
            data-i="shade"
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,12,18,0.82)_0%,rgba(6,12,18,0.4)_38%,rgba(6,12,18,0)_68%),linear-gradient(to_right,rgba(6,12,18,0.35),rgba(6,12,18,0)_55%)]"
          />
        </div>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 size-0">
        <span data-i="ring" className="absolute left-0 top-0 block -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue/60" />
      </div>

      <p data-i="label" className="kicker absolute inset-x-0 top-[60%] px-6 text-center">
        {t.iris.label}
      </p>

      <div className="absolute inset-x-0 bottom-0 px-[var(--gutter)] pb-[9vh] text-white">
        <h2 className="display text-[clamp(44px,8vw,140px)]">
          {t.iris.title.map((l, i) => (
            <span key={i} className="line-mask">
              <span data-i="line">{l}</span>
            </span>
          ))}
        </h2>
        <p data-i="cap" className="mt-6 font-mono text-[12px] uppercase tracking-[0.16em] text-white/75">
          {t.iris.caption}
        </p>
      </div>
    </section>
  );
}
