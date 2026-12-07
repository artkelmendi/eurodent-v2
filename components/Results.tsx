"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { CASES, CONTACT } from "@/lib/copy";
import { Arrow, ArrowLeft, Instagram } from "./icons";
import { asset } from "@/lib/asset";

const DURATION = 7; // seconds per case

/**
 * Smile stories. Every case opens zoomed in on the "before" photo, then the camera
 * pulls back to reveal the finished smile. Story-style progress bars auto-advance.
 */
export default function Results() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { t } = useLang();
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"before" | "after">("before");
  const [replay, setReplay] = useState(0);
  const state = useRef({ z: 1, first: true, visible: false, hover: false });
  const progress = useRef<gsap.core.Tween | null>(null);
  const n = CASES.length;

  const go = useCallback((i: number) => setIdx(((i % n) + n) % n), [n]);

  // ----- section reveal
  useGSAP(
    () => {
      const el = root.current!;
      const lines = Array.from(el.querySelectorAll<HTMLElement>("[data-r=tline]"));
      const fades = Array.from(el.querySelectorAll<HTMLElement>("[data-r=fade]"));
      const [frame] = Array.from(el.querySelectorAll<HTMLElement>("[data-r=frame]"));
      const thumbs = Array.from(el.querySelectorAll<HTMLElement>("[data-r=thumb]"));
      gsap.set(lines, { yPercent: 110 });
      gsap.set(fades, { opacity: 0, y: 30 });
      gsap.set(thumbs, { x: 70, opacity: 0, scale: 0.85 });
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 70%" } })
        .to(lines, { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" })
        .to(fades, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: "expo.out" }, 0.2);
      // the stage zooms up to full size as it scrolls in (transform only)
      gsap
        .timeline({ scrollTrigger: { trigger: frame, start: "top bottom", end: "top 35%", scrub: 0.4 } })
        .fromTo(frame, { scale: 0.84, yPercent: 6 }, { scale: 1, yPercent: 0, ease: "none" });
      // thumbnails slide in one after another
      gsap
        .timeline({ scrollTrigger: { trigger: thumbs[0]?.parentElement ?? frame, start: "top 92%" } })
        .to(thumbs, { x: 0, opacity: 1, scale: 1, duration: 1, stagger: 0.06, ease: "expo.out" });

      ScrollTrigger.create({
        trigger: el,
        start: "top 60%",
        end: "bottom 30%",
        onToggle: (self) => {
          state.current.visible = self.isActive;
          // first time the stage comes into view, replay the opening zoom
          if (self.isActive && state.current.first) {
            state.current.first = false;
            setReplay(1);
            return;
          }
          const p = progress.current;
          if (!p) return;
          if (self.isActive && !state.current.hover) p.play();
          else p.pause();
        },
      });
    },
    { scope: root },
  );

  // ----- case transition
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-r=layer]"));
    const bars = Array.from(el.querySelectorAll<HTMLElement>("[data-r=bar]"));
    const cur = layers[idx];
    const zoom = cur.querySelector<HTMLElement>("[data-r=zoom]")!;
    const box = cur.querySelector<HTMLElement>("[data-r=box]")!;
    const [ix, iy] = CASES[idx].inset;
    const cx = (ix + 100) / 2;
    const cy = (iy + 100) / 2;
    const s = state.current;

    gsap.set(bars, { scaleX: (k: number) => (k < idx ? 1 : 0) });
    gsap.set(cur, { zIndex: ++s.z, visibility: "visible" });
    gsap.set(zoom, { transformOrigin: `${cx}% ${cy}%` });
    gsap.set(box, { opacity: 0 });

    const tl = gsap.timeline();
    tl.call(() => setPhase("before"))
      .fromTo(
        cur,
        { clipPath: `circle(0% at ${cx}% ${cy}%)` },
        { clipPath: `circle(150% at ${cx}% ${cy}%)`, duration: 1.2, ease: "expo.inOut" },
        0,
      )
      .fromTo(zoom, { scale: 2.05 }, { scale: 1.85, duration: 1.5, ease: "power2.out" }, 0)
      .call(() => setPhase("after"), [], 1.45)
      .to(zoom, { scale: 1, duration: 1.6, ease: "expo.inOut" }, 1.35)
      .fromTo(
        box,
        { opacity: 0, clipPath: "inset(0% 100% 100% 0%)" },
        { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.out" },
        2.7,
      )
      // slow drift towards the smile while the story plays
      .to(zoom, { scale: 1.07, transformOrigin: "42% 40%", duration: DURATION, ease: "none" }, 2.95);

    // hide the layers underneath once covered
    tl.call(
      () => layers.forEach((l, k) => k !== idx && gsap.set(l, { visibility: "hidden" })),
      [],
      1.25,
    );

    progress.current?.kill();
    const p = gsap.fromTo(
      bars[idx],
      { scaleX: 0 },
      { scaleX: 1, duration: DURATION, ease: "none", paused: true, onComplete: () => go(idx + 1) },
    );
    progress.current = p;
    if (s.visible && !s.hover) p.play();

    return () => {
      tl.kill();
    };
  }, [idx, replay, go]);

  // ----- swipe on touch
  const startX = useRef<number | null>(null);
  const onDown = (e: React.PointerEvent) => (startX.current = e.clientX);
  const onUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
  };
  const hover = (h: boolean) => {
    state.current.hover = h;
    const p = progress.current;
    if (!p) return;
    if (h) p.pause();
    else if (state.current.visible) p.play();
  };

  const c = t.results.cases[idx];

  return (
    <section id="rezultatet" ref={root} className="relative overflow-hidden bg-paper py-[clamp(90px,15vh,170px)]">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p data-r="fade" className="kicker mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-ink/30" />
              {t.results.kicker}
            </p>
            <h2 className="display text-[clamp(40px,5.6vw,96px)]">
              {t.results.title.map((l, i) => (
                <span key={i} className="line-mask">
                  <span data-r="tline" className={i === 1 ? "text-blue-ink" : ""}>
                    {l}
                  </span>
                </span>
              ))}
            </h2>
          </div>
          <p data-r="fade" className="max-w-[380px] pb-2 text-[16px] leading-[1.65] text-ink-2">
            {t.results.sub}
          </p>
        </div>
      </div>

      <div className="wrap mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* copy + controls */}
        <div className="order-2 flex min-w-0 flex-col justify-end lg:order-1 lg:col-span-5">
          <div data-r="fade">
            <div className="flex items-end gap-5">
              <span className="relative block overflow-hidden font-display text-[clamp(64px,7vw,112px)] leading-[0.9] tabular-nums">
                <span key={idx} className="block animate-[numIn_0.9s_var(--ease-out-expo)_both]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="pb-3 font-mono text-[12px] tracking-[0.14em] text-ink-3">/ {String(n).padStart(2, "0")}</span>
            </div>
            <div className="mt-5 min-h-[86px] border-t border-ink/10 pt-5">
              <p key={`t${idx}`} className="display animate-[fadeUp_0.9s_var(--ease-out-expo)_both] text-[clamp(22px,1.9vw,30px)] !leading-[1.15]">
                {c.title}
              </p>
              <p key={`g${idx}`} className="mt-2 animate-[fadeUp_0.9s_0.08s_var(--ease-out-expo)_both] font-mono text-[11px] uppercase tracking-[0.14em] text-blue-ink">
                {t.results.case} {String(idx + 1).padStart(2, "0")} · {c.tag}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => go(idx - 1)}
                aria-label={t.results.prev}
                className="grid size-14 place-items-center rounded-full bg-white ring-1 ring-line transition-[background-color,color] duration-300 hover:bg-ink hover:text-white"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                onClick={() => go(idx + 1)}
                aria-label={t.results.next}
                className="grid size-14 place-items-center rounded-full bg-ink text-white transition-colors duration-300 hover:bg-blue"
              >
                <Arrow className="size-4" />
              </button>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                className="ml-2 flex items-center gap-2 text-[14px] font-medium text-ink"
              >
                <Instagram className="size-5 text-blue" />
                <span className="u-link">{t.results.more}</span>
              </a>
            </div>
          </div>
        </div>

        {/* story stage */}
        <div className="order-1 ml-auto w-full min-w-0 lg:order-2 lg:col-span-7 lg:w-[min(100%,calc(64vh*4/3))]">
          <div
            data-r="frame"
            ref={stage}
            onPointerEnter={() => hover(true)}
            onPointerLeave={() => hover(false)}
            onPointerDown={onDown}
            onPointerUp={onUp}
            className="relative aspect-[4/3] touch-pan-y select-none overflow-hidden rounded-[28px] bg-ink will-change-transform"
          >
            {CASES.map((cs, k) => (
              <div key={cs.img} data-r="layer" className="absolute inset-0 overflow-hidden" style={{ visibility: k === 0 ? "visible" : "hidden" }}>
                <div data-r="zoom" className="absolute inset-0 will-change-transform">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(cs.img)} alt={`${t.results.before} / ${t.results.after} — ${t.results.cases[k].title}`} className="size-full object-cover" draggable={false} />
                  <div
                    data-r="box"
                    className="absolute bottom-[2%] right-[1.5%] rounded-[6px] border-[1.5px] border-white/90 opacity-0"
                    style={{ left: `${cs.inset[0] + 0.6}%`, top: `${cs.inset[1] + 0.8}%` }}
                  >
                    <span className="absolute -top-[13px] left-3 rounded-full bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
                      {t.results.before}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* story bars */}
            <div className="absolute inset-x-0 top-0 z-[200] flex gap-1.5 p-4">
              {CASES.map((cs, k) => (
                <button
                  key={cs.img}
                  onClick={() => go(k)}
                  aria-label={`${t.results.case} ${k + 1}`}
                  className="h-4 flex-1 py-1.5"
                >
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/35">
                    <span data-r="bar" className="block h-full origin-left scale-x-0 bg-white" />
                  </span>
                </button>
              ))}
            </div>

            {/* phase label */}
            <div className="absolute left-4 top-11 z-[200] flex h-8 items-center overflow-hidden rounded-full bg-white/90 px-3.5 backdrop-blur">
              <span className={`mr-2 size-1.5 rounded-full transition-colors duration-500 ${phase === "before" ? "bg-amber-400" : "bg-blue"}`} />
              <span className="relative h-4 overflow-hidden font-mono text-[10.5px] uppercase leading-4 tracking-[0.16em] text-ink">
                <span className={`block transition-transform duration-700 ease-[var(--ease-out-expo)] ${phase === "after" ? "-translate-y-4" : ""}`}>
                  <span className="block h-4">{t.results.before}</span>
                  <span className="block h-4">{t.results.after}</span>
                </span>
              </span>
            </div>
          </div>

          {/* thumbnails */}
          <div className="no-scrollbar mt-4 flex gap-2.5 overflow-x-auto px-1 pb-1 pt-1">
            {CASES.map((cs, k) => (
              <div key={cs.img} data-r="thumb" className="shrink-0">
                <button
                  onClick={() => go(k)}
                  aria-label={`${t.results.case} ${k + 1}`}
                  className={`relative block h-[62px] w-[84px] overflow-hidden rounded-[12px] transition-opacity duration-500 ${
                    k === idx ? "opacity-100 ring-2 ring-blue ring-offset-2 ring-offset-paper" : "opacity-45 hover:opacity-80"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(cs.img)} alt="" className="size-full object-cover" loading="lazy" decoding="async" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
