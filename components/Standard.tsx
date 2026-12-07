"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { pic } from "@/lib/asset";

const ICONS = [
  null,
  // calm wave — pain-free
  <path pathLength={1} key="a" d="M4 26c5 0 6.5-9 12-9s7 14 12.5 14S36 22 44 22" />,
  // shield + check — sterile
  <g key="b">
    <path pathLength={1} d="M24 5 39 11v11c0 10-6.5 17.5-15 21-8.5-3.5-15-11-15-21V11Z" />
    <path pathLength={1} d="m17 24 5 5 9-10" />
  </g>,
  // plan sheet — clear price
  <g key="c">
    <rect pathLength={1} x="10" y="6" width="28" height="36" rx="4" />
    <path pathLength={1} d="M17 16h14M17 23h14M17 30h8" />
  </g>,
  null,
];

type Tile = { title: string; text: string };

const Photo = ({ i, src, className, tile }: { i: number; src: string; className: string; tile: Tile }) => (
  <article data-st="tile" className={`group relative overflow-hidden rounded-[24px] bg-ink ${className}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img data-st="img" {...pic(src, "(min-width: 768px) 50vw, 100vw")} alt="" className="absolute inset-0 size-full object-cover opacity-90 will-change-transform" loading="lazy" />
    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,12,18,0.8),rgba(6,12,18,0.05)_60%)]" />
    <div className="relative flex h-full flex-col justify-end p-7 text-white">
      <span className="font-mono text-[11px] tracking-[0.14em] text-white/60">0{i + 1}</span>
      <h3 className="display mt-3 text-[clamp(26px,2.4vw,38px)]">{tile.title}</h3>
      <p className="mt-3 max-w-[420px] text-[15px] leading-[1.6] text-white/75">{tile.text}</p>
    </div>
  </article>
);

const Plain = ({ i, tile }: { i: number; tile: Tile }) => (
  <article data-st="tile" className="flex flex-col justify-between rounded-[24px] bg-paper p-7 ring-1 ring-line">
    <div className="flex items-start justify-between">
      <svg
        data-st="icon"
        viewBox="0 0 48 48"
        className="size-12 text-blue"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICONS[i]}
      </svg>
      <span className="font-mono text-[11px] tracking-[0.14em] text-ink-3">0{i + 1}</span>
    </div>
    <div className="mt-14">
      <h3 className="display text-[clamp(24px,2vw,32px)]">{tile.title}</h3>
      <p className="mt-3 text-[15px] leading-[1.6] text-ink-2">{tile.text}</p>
    </div>
  </article>
);

export default function Standard() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();
  const tiles = t.standard.tiles;

  useGSAP(
    () => {
      const el = root.current!;
      const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
      const lines = q("[data-st=tline]");
      gsap.set(lines, { yPercent: 110 });
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 70%" } })
        .to(lines, { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" });

      const cards = q("[data-st=tile]");
      const strokesOf = (c: HTMLElement) => Array.from(c.querySelectorAll<SVGGeometryElement>("[data-st=icon] path, [data-st=icon] rect"));
      gsap.set(cards.flatMap(strokesOf), { strokeDasharray: 1, strokeDashoffset: 1 });

      const mm = gsap.matchMedia();
      // wide screens: the bento grid rises together
      mm.add("(min-width: 768px)", () => {
        gsap.set(cards, { opacity: 0, y: 70, scale: 0.94 });
        gsap
          .timeline({ scrollTrigger: { trigger: cards[0].parentElement, start: "top 82%" } })
          .to(cards, { opacity: 1, y: 0, scale: 1, duration: 1.3, stagger: 0.09, ease: "expo.out" })
          // icons draw themselves
          .to(cards.flatMap(strokesOf), { strokeDashoffset: 0, duration: 1.6, stagger: 0.12, ease: "power2.inOut" }, 0.35);
      });
      // phones: every tile slides in from alternating sides and zooms up as it arrives
      mm.add("(max-width: 767px)", () => {
        cards.forEach((c, k) => {
          gsap.set(c, { opacity: 0, x: k % 2 ? 60 : -60, scale: 0.9 });
          gsap
            .timeline({ scrollTrigger: { trigger: c, start: "top 90%" } })
            .to(c, { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: "expo.out" })
            .to(strokesOf(c), { strokeDashoffset: 0, duration: 1.4, stagger: 0.12, ease: "power2.inOut" }, 0.3);
        });
      });

      // photos keep zooming slowly with the scroll
      q("[data-st=img]").forEach((img) =>
        gsap.fromTo(
          img,
          { scale: 1.3 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
        ),
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-x-clip bg-white pb-[clamp(90px,15vh,170px)]">
      <div className="wrap">
        <p className="kicker mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-ink/30" />
          {t.standard.kicker}
        </p>
        <h2 className="display text-[clamp(40px,6vw,100px)]">
          {t.standard.title.map((l, i) => (
            <span key={i} className="line-mask">
              <span data-st="tline" className={i === 1 ? "text-ink-3" : ""}>
                {l}
              </span>
            </span>
          ))}
        </h2>

        <div className="mt-16 grid auto-rows-[minmax(280px,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Photo i={0} tile={tiles[0]} src="/img/xray.webp" className="min-h-[420px] md:col-span-2 lg:row-span-2 lg:min-h-[600px]" />
          <Plain i={1} tile={tiles[1]} />
          <Plain i={2} tile={tiles[2]} />
          <Plain i={3} tile={tiles[3]} />
          <Photo i={4} tile={tiles[4]} src="/img/scan.webp" className="min-h-[280px]" />
        </div>
      </div>
    </section>
  );
}
