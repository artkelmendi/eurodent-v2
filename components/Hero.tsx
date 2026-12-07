"use client";

import { useRef } from "react";
import { gsap, useGSAP, onIntroDone, scrollToId } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { CASES } from "@/lib/copy";
import { asset } from "@/lib/asset";
import { Arrow, ArrowDown } from "./icons";

const fmtLux = (v: number) => String(Math.round(v / 100) * 100).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

function Accent({ line, word }: { line: string; word: string }) {
  const i = line.indexOf(word);
  if (i < 0) return <>{line}</>;
  return (
    <>
      {line.slice(0, i)}
      <em className="relative not-italic text-blue-ink">
        <span
          aria-hidden="true"
          className="absolute inset-x-[-0.25em] top-[10%] bottom-0 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(39,166,223,0.16),transparent)]"
        />
        {word}
      </em>
      {line.slice(i + word.length)}
    </>
  );
}

/** Small "latest result" card that keeps cycling the clinic's own before/after posts. */
function LatestResult() {
  const ref = useRef<HTMLButtonElement>(null);
  const { t } = useLang();

  useGSAP(
    () => {
      const el = ref.current!;
      const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-lc=layer]"));
      const [num] = Array.from(el.querySelectorAll<HTMLElement>("[data-lc=num]"));
      let i = 0;
      let z = 2;
      gsap.set(layers, { clipPath: "inset(0% 0% 0% 100%)" });
      gsap.set(layers[0], { clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 });
      gsap.set(layers[0].firstElementChild, { scale: 1.05 });

      const step = () => {
        if (document.hidden || el.getBoundingClientRect().bottom < 0) return;
        const prev = layers[i];
        i = (i + 1) % layers.length;
        const cur = layers[i];
        gsap.set(cur, { zIndex: ++z });
        gsap.fromTo(
          cur,
          { clipPath: "inset(0% 0% 0% 100%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "expo.inOut" },
        );
        gsap.fromTo(cur.firstElementChild, { scale: 1.45, xPercent: 10 }, { scale: 1.05, xPercent: 0, duration: 1.7, ease: "expo.out" });
        gsap.to(prev.firstElementChild, { scale: 1.25, xPercent: -12, duration: 1.15, ease: "expo.inOut" });
        num.textContent = String(i + 1).padStart(2, "0");
      };

      let iv = 0;
      const off = onIntroDone(() => {
        iv = window.setInterval(step, 3400);
      });
      return () => {
        off();
        window.clearInterval(iv);
      };
    },
    { scope: ref },
  );

  return (
    <button
      ref={ref}
      data-h="side"
      onClick={() => scrollToId("rezultatet")}
      className="group hidden w-[224px] overflow-hidden rounded-[18px] bg-white/90 p-2 text-left shadow-[0_30px_60px_-30px_rgba(11,17,23,0.45)] ring-1 ring-black/5 backdrop-blur [@media(min-width:1200px)_and_(min-height:740px)]:block"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-paper">
        {CASES.map((c, k) => (
          <div key={c.img} data-lc="layer" className="absolute inset-0 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(c.img)} alt="" className="size-full object-cover" decoding="async" loading={k < 2 ? "eager" : "lazy"} />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between px-2 pb-1 pt-3">
        <span className="kicker !text-[10.5px] text-ink">{t.hero.latest}</span>
        <span className="flex items-center gap-2 font-mono text-[11px] tabular-nums text-ink-2">
          <span data-lc="num">01</span>/{String(CASES.length).padStart(2, "0")}
          <span className="grid size-6 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:-rotate-45">
            <Arrow className="size-3" />
          </span>
        </span>
      </div>
    </button>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();

  useGSAP(
    () => {
      const el = root.current!;
      const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
      const [lamp] = q("[data-h=lamp]");
      const [head] = q("[data-h=head]");
      const leds = q("[data-h=led]");
      const [faceglow] = q("[data-h=faceglow]");
      const [bloom] = q("[data-h=bloom]");
      const [beam] = q("[data-h=beam]");
      const [pool] = q("[data-h=pool]");
      const [dim] = q("[data-h=dim]");
      const lines = q("[data-h=line]");
      const fades = q("[data-h=fade]");
      const sides = q("[data-h=side]");
      const [lux] = q("[data-h=lux]");
      const [content] = q("[data-h=content]");
      const [cue] = q("[data-h=cue]");

      // ---- lights off
      gsap.set(lines, { yPercent: 112 });
      gsap.set(fades, { opacity: 0, y: 26 });
      gsap.set(sides, { opacity: 0, y: 18 });
      gsap.set(head, { rotationX: 18 });
      gsap.set(pool, { x: el.clientWidth / 2, y: el.clientHeight * 0.52 });

      // ---- switch on
      const luxObj = { v: 0 };
      const on = gsap
        .timeline({ paused: true })
        .to(leds, {
          keyframes: { opacity: [0, 1, 0.15, 1, 0.55, 1] },
          duration: 0.6,
          stagger: { each: 0.055, from: "center" },
          ease: "none",
        })
        .to(faceglow, { opacity: 0.6, duration: 0.5 }, 0.25)
        .to(bloom, { opacity: 0.9, duration: 0.7 }, 0.3)
        .to(dim, { opacity: 0, duration: 1.4, ease: "power2.out" }, 0.35)
        .to([pool, beam], { opacity: 1, duration: 1.6, ease: "power2.out" }, 0.35)
        .to(head, { rotationX: 0, duration: 1.8, ease: "expo.out" }, 0.05)
        .to(
          luxObj,
          {
            v: 35000,
            duration: 2,
            ease: "expo.out",
            onUpdate: () => {
              if (lux) lux.textContent = fmtLux(luxObj.v);
            },
          },
          0.3,
        )
        .to(lines, { yPercent: 0, duration: 1.4, stagger: 0.13, ease: "expo.out" }, 0.55)
        .to(fades, { opacity: 1, y: 0, duration: 1.2, stagger: 0.09, ease: "expo.out" }, 0.85)
        .to(sides, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, ease: "expo.out" }, 1.05);

      const off = onIntroDone(() => on.play());

      // ---- scroll cue
      if (cue) gsap.fromTo(cue, { yPercent: -110 }, { yPercent: 360, duration: 1.7, repeat: -1, ease: "power2.inOut" });

      // ---- the lamp follows the cursor, like a dentist adjusting the light
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine)", () => {
        const ry = gsap.quickTo(head, "rotationY", { duration: 1.2, ease: "power3.out" });
        const rz = gsap.quickTo(lamp, "rotation", { duration: 1.6, ease: "power3.out" });
        const bz = gsap.quickTo(beam, "rotation", { duration: 1.6, ease: "power3.out" });
        const px = gsap.quickTo(pool, "x", { duration: 1.5, ease: "power3.out" });
        const py = gsap.quickTo(pool, "y", { duration: 1.5, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
          ry(nx * 18);
          rz(-nx * 2.6);
          bz(-nx * 10);
          px(e.clientX - r.left);
          py(e.clientY - r.top);
        };
        el.addEventListener("pointermove", move);
        return () => el.removeEventListener("pointermove", move);
      });
      mm.add("(pointer: coarse)", () => {
        gsap.to(pool, { x: "+=90", y: "-=40", duration: 4.5, yoyo: true, repeat: -1, ease: "sine.inOut" });
        gsap.to(head, { rotationY: 10, duration: 4.5, yoyo: true, repeat: -1, ease: "sine.inOut" });
      });

      // ---- scroll away: lamp rises, copy drifts up
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } })
        .to(content, { yPercent: -16, opacity: 0, ease: "none" }, 0)
        .to(lamp, { yPercent: -55, ease: "none" }, 0)
        .to(beam, { opacity: 0, ease: "none" }, 0);

      return () => {
        off();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="relative h-[100svh] min-h-[660px] overflow-hidden bg-white">
      {/* room tone */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(130% 100% at 50% 0%, #fbfcfd 0%, #eef2f5 55%, #e1e7ec 100%)" }}
      />
      {/* pool of light that follows the cursor */}
      <div
        data-h="pool"
        className="pointer-events-none absolute left-0 top-0 -ml-[700px] -mt-[460px] h-[920px] w-[1400px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(closest-side, #ffffff 0%, rgba(255,255,255,0.92) 38%, rgba(255,255,255,0) 100%)",
          opacity: 0,
        }}
      />
      {/* light beam — a soft conic cone, no blur filter, cheap to rotate */}
      <div
        data-h="beam"
        className="pointer-events-none absolute left-1/2 top-[calc(11vh+96px)] h-[92vh] w-[min(1400px,150vw)] will-change-transform"
        style={{
          marginLeft: "calc(min(1400px, 150vw) / -2)",
          transformOrigin: "50% 0%",
          background:
            "conic-gradient(from 156deg at 50% 0%, rgba(255,255,255,0) 0deg, rgba(255,255,255,0.75) 13deg, rgba(246,252,255,0.95) 24deg, rgba(255,255,255,0.75) 35deg, rgba(255,255,255,0) 48deg, rgba(255,255,255,0) 360deg)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 25%, transparent 95%)",
          maskImage: "linear-gradient(to bottom, #000 0%, #000 25%, transparent 95%)",
          opacity: 0,
        }}
      />

      {/* copy */}
      <div
        data-h="content"
        className="relative z-[4] flex h-full flex-col items-center justify-end px-[var(--gutter)] pb-[clamp(110px,16vh,170px)] text-center"
      >
        <p data-h="fade" className="kicker mb-6 flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-blue shadow-[0_0_0_4px_rgba(39,166,223,0.18)]" />
          {t.hero.kicker}
        </p>
        <h1 className="display text-[clamp(44px,7.4vw,128px)]">
          {t.hero.lines.map((line, i) => (
            <span key={i} className="line-mask">
              <span data-h="line">
                <Accent line={line} word={t.hero.accent} />
              </span>
            </span>
          ))}
        </h1>
        <p data-h="fade" className="mt-7 max-w-[580px] text-[16.5px] leading-[1.65] text-ink-2 sm:text-[17.5px]">
          {t.hero.sub}
        </p>
        <div data-h="fade" className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button className="btn btn-dark" onClick={() => scrollToId("kontakti")}>
            <span className="roll">
              <span>{t.hero.cta}</span>
              <span aria-hidden="true">{t.hero.cta}</span>
            </span>
            <span className="btn-dot">
              <Arrow className="size-4" />
            </span>
          </button>
          <button className="btn btn-light" onClick={() => scrollToId("rezultatet")}>
            <span className="roll">
              <span>{t.hero.cta2}</span>
              <span aria-hidden="true">{t.hero.cta2}</span>
            </span>
            <span className="btn-dot">
              <ArrowDown className="size-4" />
            </span>
          </button>
        </div>
      </div>

      {/* lights-off veil */}
      <div
        data-h="dim"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{ background: "radial-gradient(120% 100% at 50% 18%, rgba(52,68,82,0.34), rgba(22,31,40,0.62))" }}
      />

      {/* operatory lamp */}
      <div
        data-h="lamp"
        className="pointer-events-none absolute left-1/2 top-0 z-10 -ml-[calc(clamp(280px,38vw,560px)/2)] flex w-[clamp(280px,38vw,560px)] flex-col items-center"
        style={{ transformOrigin: "50% 0%" }}
      >
        <div
          className="h-[11vh] w-[12px]"
          style={{ background: "linear-gradient(90deg,#c3ccd3,#f8fafb 45%,#bcc6ce)" }}
        />
        <div
          className="-mt-1 size-[34px] rounded-full"
          style={{
            background: "radial-gradient(circle at 35% 30%, #fff, #d6dee4 60%, #b3bec7)",
            boxShadow: "0 8px 16px -8px rgba(11,17,23,0.45)",
          }}
        />
        <div
          className="-mt-2 h-[22px] w-[16px]"
          style={{ background: "linear-gradient(90deg,#c3ccd3,#f8fafb 45%,#bcc6ce)" }}
        />
        <div className="relative [perspective:900px]">
          <div data-h="bloom" className="absolute left-[-14%] top-[-10%] h-[150%] w-[128%] rounded-[50%] bg-[radial-gradient(closest-side,#ffffff_45%,rgba(255,255,255,0))]" style={{ opacity: 0 }} />
          <div data-h="head" className="lamp-head">
            <span className="lamp-handle left-[-3.4%]" />
            <span className="lamp-handle right-[-3.4%]" />
            <div className="lamp-face">
              <span data-h="faceglow" className="lamp-face-glow" />
              {Array.from({ length: 7 }).map((_, i) => (
                <span key={i} className="led">
                  <span data-h="led" className="led-on" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* bottom rail */}
      <div className="absolute inset-x-0 bottom-0 z-[6] grid grid-cols-[1fr_auto_1fr] items-end gap-4 px-[var(--gutter)] pb-7">
        <div data-h="side" className="hidden md:block">
          <p className="kicker">{t.hero.lamp}</p>
          <p className="mt-2 font-mono text-[13px] tabular-nums text-ink">
            <span data-h="lux">0</span> lux · 5 500 K
          </p>
          <p className="mt-1 font-mono text-[11px] text-ink-2">{t.hero.doctors}</p>
        </div>
        <button
          data-h="side"
          onClick={() => scrollToId("klinika")}
          className="kicker col-start-2 flex flex-col items-center gap-3"
        >
          {t.hero.scroll}
          <span className="relative block h-11 w-px overflow-hidden bg-ink/15">
            <span data-h="cue" className="absolute left-0 top-0 block h-3 w-px bg-ink" />
          </span>
        </button>
        <div className="flex justify-end">
          <LatestResult />
        </div>
      </div>
    </section>
  );
}
