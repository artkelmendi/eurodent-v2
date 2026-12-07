"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { pic } from "@/lib/asset";

const IMAGES = ["/img/doc1.webp", "/img/mirror.webp"];

export default function Doctors() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();

  useGSAP(
    () => {
      const el = root.current!;
      const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
      const lines = q("[data-d=tline]");
      gsap.set(lines, { yPercent: 110 });
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 70%" } })
        .to(lines, { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" });

      q("[data-d=card]").forEach((card, i) => {
        const [frame] = Array.from(card.querySelectorAll<HTMLElement>("[data-d=frame]"));
        const [img] = Array.from(card.querySelectorAll<HTMLElement>("[data-d=img]"));
        const info = Array.from(card.querySelectorAll<HTMLElement>("[data-d=info]"));
        const from = i === 0 ? -1 : 1;

        gsap.set(frame, { clipPath: from < 0 ? "inset(0% 100% 0% 0% round 26px)" : "inset(0% 0% 0% 100% round 26px)" });
        gsap.set(img, { scale: 1.45, xPercent: from * 12 });
        gsap.set(info, { opacity: 0, y: 30 });

        gsap
          .timeline({ scrollTrigger: { trigger: card, start: "top 78%" } })
          .to(frame, { clipPath: "inset(0% 0% 0% 0% round 26px)", duration: 1.5, ease: "expo.inOut" })
          .to(img, { scale: 1.15, xPercent: 0, duration: 2, ease: "expo.out" }, 0.25)
          .to(info, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: "expo.out" }, 0.7);

        // gentle parallax inside the frame
        gsap.fromTo(
          img.parentElement,
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="mjeket" ref={root} className="relative bg-white py-[clamp(90px,15vh,170px)]">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-ink/30" />
              {t.doctors.kicker}
            </p>
            <h2 className="display text-[clamp(40px,6vw,100px)]">
              {t.doctors.title.map((l, i) => (
                <span key={i} className="line-mask">
                  <span data-d="tline" className={i === 1 ? "text-ink-3" : ""}>
                    {l}
                  </span>
                </span>
              ))}
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-8 lg:gap-12">
          {t.doctors.people.map((p, i) => (
            <article key={i} data-d="card" className={`w-full max-w-[560px] ${i === 1 ? "md:mt-[22vh] md:justify-self-end" : ""}`}>
              <div data-d="frame" className="group relative aspect-[4/4.7] overflow-hidden rounded-[26px] bg-paper">
                <div className="absolute -inset-y-[8%] inset-x-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    data-d="img"
                    {...pic(IMAGES[i], "(min-width: 768px) 560px, 100vw")}
                    alt=""
                    className="size-full object-cover transition-[filter] duration-700 group-hover:brightness-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,12,18,0.55),rgba(6,12,18,0)_42%)]" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                  <span className="font-display text-[clamp(52px,6vw,104px)] leading-[0.8] text-white">
                    {p.name.split(" ")[1]}
                  </span>
                  {p.badge && (
                    <span className="mb-2 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink backdrop-blur">
                      {p.badge}
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-7 grid gap-3">
                <div data-d="info">
                  <h3 className="display text-[clamp(30px,2.8vw,44px)]">{p.name}</h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-blue-ink">{p.role}</p>
                </div>
                <p data-d="info" className="text-[15.5px] leading-[1.65] text-ink-2">
                  {p.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
