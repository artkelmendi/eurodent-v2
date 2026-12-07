"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, getLenis } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { TREATMENT_IMAGES } from "@/lib/copy";
import { pic } from "@/lib/asset";

/**
 * "From surgery to a single cavity": a pinned spectrum. Scrolling walks the list from
 * the most complex treatment to the most routine; each step slides a new photo up
 * over the last while it zooms out into place. On phones it becomes a pinned deck of
 * cards: each card slides up and zooms out over the previous one, which sinks back.
 * Everything is transform/opacity only so it stays smooth on weak phones.
 */
export default function Treatments() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();
  const items = t.treatments.items;
  const n = items.length;
  const [idx, setIdx] = useState(0);

  useGSAP(
    () => {
      const el = root.current!;
      const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));

      // title reveal
      const titleLines = q("[data-t=tline]");
      gsap.set(titleLines, { yPercent: 110 });
      gsap
        .timeline({ scrollTrigger: { trigger: titleLines[0].parentElement, start: "top 85%" } })
        .to(titleLines, { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" });

      const mm = gsap.matchMedia();

      // ---------- desktop: pinned spectrum
      mm.add("(min-width: 1024px)", () => {
        const [pin] = q("[data-t=pin]");
        const rows = q("[data-t=row]");
        const layers = q("[data-t=layer]");
        const [dot] = q("[data-t=dot]");
        const [fill] = q("[data-t=fill]");

        let active = -1;
        let z = 1;
        // each layer is a sliding window (outer) with the photo counter-sliding inside it,
        // so the wipe is a pure transform instead of a clip-path repaint
        // (y: 0 everywhere guards against a pin refresh re-parsing the % offset into px)
        gsap.set(layers, { y: 0, yPercent: 100 });
        gsap.set(
          layers.map((l) => l.firstElementChild),
          { y: 0, yPercent: -100 },
        );

        const go = (i: number, dir: 1 | -1) => {
          if (i === active) return;
          const prev = layers[active];
          active = i;
          setIdx(i);

          const cur = layers[i];
          const img = cur.firstElementChild as HTMLElement;
          gsap.set(cur, { zIndex: ++z });
          gsap.fromTo(cur, { y: 0, yPercent: dir * 100 }, { y: 0, yPercent: 0, duration: 1.1, ease: "expo.inOut", overwrite: true });
          gsap.killTweensOf(img);
          gsap.fromTo(img, { y: 0, yPercent: -dir * 100 }, { y: 0, yPercent: 0, duration: 1.1, ease: "expo.inOut" });
          gsap.fromTo(img, { scale: 1.4 }, { scale: 1, duration: 1.6, ease: "expo.out" });
          if (prev) {
            gsap.to(prev.firstElementChild, { scale: 1.12, duration: 1.1, ease: "expo.inOut", overwrite: "auto" });
          }
          gsap.to(dot, { top: `${(i / (n - 1)) * 100}%`, duration: 0.9, ease: "expo.out" });
          gsap.to(fill, { scaleY: i / (n - 1), duration: 0.9, ease: "expo.out" });
        };
        go(0, 1);

        const st = gsap.timeline({
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${window.innerHeight * 0.8 * n}`,
            pin: true,
            scrub: true,
            onUpdate: (self) => {
              const i = Math.min(n - 1, Math.floor(self.progress * n * 0.999));
              go(i, self.direction === -1 ? -1 : 1);
            },
          },
        });

        // clicking a row scrolls to its step
        const handlers = rows.map((r, k) => {
          const h = () => {
            const trig = st.scrollTrigger!;
            const y = trig.start + ((trig.end - trig.start) * (k + 0.5)) / n;
            const lenis = getLenis();
            if (lenis) lenis.scrollTo(y, { duration: 1.2 });
            else window.scrollTo({ top: y, behavior: "smooth" });
          };
          r.addEventListener("click", h);
          return h;
        });

        return () => rows.forEach((r, k) => r.removeEventListener("click", handlers[k]));
      });

      // ---------- phones/tablets: pinned card deck
      mm.add("(max-width: 1023px)", () => {
        const [deck] = q("[data-t=deck]");
        const cards = q("[data-t=card]");
        const imgs = q("[data-t=cimg]");
        const veils = q("[data-t=veil]");
        const texts = cards.map((c) => Array.from(c.querySelectorAll<HTMLElement>("[data-t=ctext]")));
        const [count] = q("[data-t=count]");
        const bars = q("[data-t=bar]");

        gsap.set(cards.slice(1), { y: 0, yPercent: 108 });
        gsap.set(imgs.slice(1), { scale: 1.35 });
        gsap.set(veils, { opacity: 0 });
        gsap.set(texts.slice(1).flat(), { y: 34, opacity: 0 });

        // first card zooms into view as the deck arrives
        gsap
          .timeline({ scrollTrigger: { trigger: deck, start: "top 85%", end: "top top", scrub: 0.5 } })
          .fromTo(cards[0], { scale: 0.86 }, { scale: 1, ease: "none" }, 0)
          .fromTo(imgs[0], { scale: 1.45 }, { scale: 1.05, ease: "none" }, 0);

        let shown = 0;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: deck,
            start: "top top",
            end: () => `+=${window.innerHeight * 0.9 * (n - 1)}`,
            pin: true,
            scrub: 0.6,
            snap: { snapTo: 1 / (n - 1), inertia: false, duration: { min: 0.25, max: 0.6 }, delay: 0.08, ease: "power2.inOut" },
            onUpdate: (self) => {
              const i = Math.round(self.progress * (n - 1));
              if (i !== shown) {
                shown = i;
                count.textContent = String(i + 1).padStart(2, "0");
                bars.forEach((b, k) => b.classList.toggle("!bg-blue", k <= i));
              }
            },
          },
        });
        for (let i = 1; i < n; i++) {
          const at = i - 1;
          tl.to(cards[i], { yPercent: 0, duration: 1, ease: "power2.out" }, at)
            .to(imgs[i], { scale: 1.05, duration: 1, ease: "power2.out" }, at)
            .fromTo(cards[i - 1], { scale: 1 }, { scale: 0.88, duration: 1, immediateRender: false }, at)
            .to(veils[i - 1], { opacity: 0.55, duration: 1 }, at)
            .fromTo(texts[i - 1], { y: 0, opacity: 1 }, { y: -24, opacity: 0, duration: 0.4, stagger: 0.04, immediateRender: false }, at)
            .to(texts[i], { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: "power2.out" }, at + 0.5);
        }
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="trajtimet" ref={root} className="relative bg-white">
      <div className="wrap pb-[6vh] pt-[clamp(90px,14vh,160px)]">
        <p className="kicker mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-ink/30" />
          {t.treatments.kicker}
        </p>
        <h2 className="display text-[clamp(40px,6.2vw,104px)]">
          {t.treatments.title.map((l, i) => (
            <span key={i} className="line-mask">
              <span data-t="tline" className={i === 1 ? "text-ink-3" : ""}>
                {l}
              </span>
            </span>
          ))}
        </h2>
      </div>

      {/* desktop pinned spectrum */}
      <div data-t="pin" className="relative hidden h-[100svh] lg:block">
        <div className="wrap grid h-full grid-cols-12 items-center gap-10 pt-[calc(var(--nav-h)*0.6)]">
          <div className="col-span-5 flex h-[74vh] gap-8">
            {/* complexity rail */}
            <div className="relative flex w-14 shrink-0 flex-col items-center justify-between py-1">
              <span className="kicker [writing-mode:vertical-rl] rotate-180 !text-[10px]">{t.treatments.scaleTop}</span>
              <div className="relative my-4 w-px flex-1 bg-line">
                <span data-t="fill" className="absolute inset-0 origin-top scale-y-0 bg-blue" />
                <span
                  data-t="dot"
                  className="absolute left-1/2 top-0 -ml-1.5 -mt-1.5 size-3 rounded-full bg-blue shadow-[0_0_0_6px_rgba(39,166,223,0.18),0_0_18px_4px_rgba(39,166,223,0.45)]"
                />
              </div>
              <span className="kicker [writing-mode:vertical-rl] rotate-180 !text-[10px]">{t.treatments.scaleBottom}</span>
            </div>

            <ol className="flex flex-1 flex-col justify-between">
              {items.map((it, i) => (
                <li key={i} data-t="row" data-active={idx === i} className="group/row cursor-pointer border-t border-line pt-4 first:border-t-0 first:pt-0">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] tracking-[0.1em] text-ink-3 transition-colors duration-500 group-data-[active=true]/row:text-blue-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="display text-[clamp(22px,2vw,34px)] text-ink-3 transition-colors duration-500 group-hover/row:text-ink-2 group-data-[active=true]/row:text-ink">
                      {it.name}
                    </span>
                  </div>
                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)] group-data-[active=true]/row:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="max-w-[440px] pl-9 pt-3 text-[15px] leading-[1.6] text-ink-2">{it.text}</p>
                      <div className="flex flex-wrap gap-2 pb-1 pl-9 pt-4">
                        {it.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-paper px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-2 ring-1 ring-line">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative col-span-7 h-[74vh] overflow-hidden rounded-[28px] bg-paper">
            {TREATMENT_IMAGES.map((src, i) => (
              <div key={src} data-t="layer" className="absolute inset-0 overflow-hidden will-change-transform">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...pic(src, "58vw")} alt={items[i].name} className="size-full object-cover will-change-transform" />
              </div>
            ))}
            <div className="pointer-events-none absolute inset-0 z-[100] bg-[linear-gradient(to_top,rgba(6,12,18,0.55),rgba(6,12,18,0)_45%)]" />
            <div className="absolute inset-x-0 bottom-0 z-[101] flex items-end justify-between gap-6 p-7 text-white">
              <div>
                <p className="font-mono text-[12px] tracking-[0.14em] text-white/70">
                  <span>{String(idx + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
                </p>
                <p key={idx} className="display mt-2 animate-[fadeUp_0.9s_var(--ease-out-expo)_both] text-[clamp(26px,2.4vw,40px)]">
                  {items[idx].name}
                </p>
              </div>
              {/* complexity meter */}
              <div className="flex items-end gap-[5px] rounded-2xl bg-white/12 p-3 backdrop-blur-md">
                {Array.from({ length: n }).map((_, k) => (
                  <span
                    key={k}
                    data-on={k < n - idx}
                    className="w-[5px] rounded-full bg-white/25 transition-colors duration-500 data-[on=true]:bg-white"
                    style={{ height: 8 + k * 5 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* phones: pinned card deck */}
      <div data-t="deck" className="relative h-[100svh] overflow-hidden lg:hidden">
        <div className="wrap flex h-full flex-col pb-6 pt-[calc(var(--nav-h)+10px)]">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-[12px] tracking-[0.14em] text-ink-2">
              <span data-t="count" className="text-ink">
                01
              </span>{" "}
              / {String(n).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-1.5">
              {items.map((_, k) => (
                <span key={k} data-t="bar" className={`h-[3px] w-5 rounded-full bg-line transition-colors duration-300 ${k === 0 ? "!bg-blue" : ""}`} />
              ))}
            </div>
          </div>

          <div className="relative flex-1">
            {items.map((it, i) => (
              <article
                key={i}
                data-t="card"
                className="absolute inset-0 flex flex-col overflow-hidden rounded-[26px] bg-white shadow-[0_-12px_40px_-18px_rgba(11,17,23,0.35)] ring-1 ring-line will-change-transform"
                style={{ zIndex: i + 1 }}
              >
                <div className="relative min-h-0 flex-1 overflow-hidden bg-paper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    data-t="cimg"
                    {...pic(TREATMENT_IMAGES[i], "100vw")}
                    alt={it.name}
                    className="size-full object-cover will-change-transform"
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[11px] tracking-[0.1em]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="shrink-0 px-5 pb-5 pt-5">
                  <h3 data-t="ctext" className="display text-[clamp(28px,8vw,40px)]">
                    {it.name}
                  </h3>
                  <p data-t="ctext" className="mt-2 line-clamp-3 text-[15px] leading-[1.55] text-ink-2">
                    {it.text}
                  </p>
                  <div data-t="ctext" className="mt-3 flex flex-wrap gap-2">
                    {it.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-2 ring-1 ring-line">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span data-t="veil" className="pointer-events-none absolute inset-0 bg-ink" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
