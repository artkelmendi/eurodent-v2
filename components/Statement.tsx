"use client";

import { Fragment, useRef } from "react";
import { gsap, useGSAP } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { asset } from "@/lib/asset";

const PILLS = [asset("/img/surgery-sm.webp"), asset("/img/caries-sm.webp")];

/** Big statement whose words light up as you read, with photo "pills" that open inline. */
export default function Statement() {
  const root = useRef<HTMLElement>(null);
  const { t, lang } = useLang();

  const parts = t.statement.text.split(/(\{\d\})/);

  useGSAP(
    () => {
      const el = root.current!;
      const words = Array.from(el.querySelectorAll<HTMLElement>("[data-s=word]"));
      const pills = Array.from(el.querySelectorAll<HTMLElement>("[data-s=pill]"));

      gsap.set(words, { color: "#d3dae0" });
      gsap.set(pills, { width: 0 });

      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 60%", scrub: 0.5 } })
        .to(words, { color: "#0b1117", stagger: 0.1, ease: "none", duration: 0.4 }, 0)
        .to(pills, { width: "2.3em", stagger: 1.2, ease: "power2.out", duration: 1 }, 0.4);

      pills.forEach((p) => {
        const img = p.querySelector("img");
        gsap.fromTo(
          img,
          { scale: 1.6 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "top 30%", scrub: true } },
        );
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <section ref={root} className="wrap py-[clamp(110px,18vh,200px)]">
      <p className="kicker mb-10 flex items-center gap-3">
        <span className="h-px w-8 bg-ink/30" />
        {t.statement.kicker}
      </p>
      <p className="display max-w-[1250px] text-[clamp(30px,4.4vw,72px)] !leading-[1.12]">
        {parts.map((part, i) => {
          const m = part.match(/^\{(\d)\}$/);
          if (m) {
            return (
              <span
                key={i}
                data-s="pill"
                className="mx-[0.12em] inline-block h-[0.78em] w-[2.3em] overflow-hidden rounded-full align-[-0.04em]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={PILLS[Number(m[1])]} alt="" decoding="async" className="h-full w-[2.3em] max-w-none object-cover" />
              </span>
            );
          }
          return (
            <Fragment key={i}>
              {part
                .split(" ")
                .filter(Boolean)
                .map((w, k) => (
                  <span key={k} data-s="word">
                    {w}{" "}
                  </span>
                ))}
            </Fragment>
          );
        })}
      </p>
    </section>
  );
}
