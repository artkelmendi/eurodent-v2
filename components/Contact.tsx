"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { CONTACT } from "@/lib/copy";
import { Arrow, Instagram, Mail, Pin } from "./icons";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();

  useGSAP(
    () => {
      const el = root.current!;
      const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
      const lines = q("[data-c=tline]");
      const rows = q("[data-c=row]");
      const [map] = q("[data-c=map]");
      const [glow] = q("[data-c=glow]");

      gsap.set(lines, { yPercent: 110 });
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 65%" } })
        .to(lines, { yPercent: 0, duration: 1.4, stagger: 0.12, ease: "expo.out" });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.set(rows, { opacity: 0, y: 40 });
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 65%" } })
          .to(rows, { opacity: 1, y: 0, duration: 1.2, stagger: 0.07, ease: "expo.out" }, 0.25);
      });
      // phones: each row slides in on its own as it reaches the screen
      mm.add("(max-width: 1023px)", () => {
        rows.forEach((r) => {
          gsap.set(r, { opacity: 0, x: -50 });
          gsap
            .timeline({ scrollTrigger: { trigger: r, start: "top 92%" } })
            .to(r, { opacity: 1, x: 0, duration: 1.1, ease: "expo.out" });
        });
      });

      // the map zooms up from a smaller card (transform only)
      gsap
        .timeline({ scrollTrigger: { trigger: map, start: "top bottom", end: "top 40%", scrub: 0.4 } })
        .fromTo(map, { scale: 0.82, yPercent: 8 }, { scale: 1, yPercent: 0, ease: "none" });

      gsap.fromTo(
        glow,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="kontakti" ref={root} className="relative overflow-hidden bg-white py-[clamp(90px,15vh,170px)]">
      <div
        data-c="glow"
        className="pointer-events-none absolute left-1/2 top-[-30%] h-[110vh] w-[150vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(39,166,223,0.13),rgba(39,166,223,0.04)_55%,transparent)]"
      />
      <div className="wrap relative">
        <p className="kicker mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-ink/30" />
          {t.contact.kicker}
        </p>
        <h2 className="display text-[clamp(40px,6.6vw,112px)]">
          {t.contact.title.map((l, i) => (
            <span key={i} className="line-mask">
              <span data-c="tline" className={i === 1 ? "text-blue-ink" : ""}>
                {l}
              </span>
            </span>
          ))}
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col lg:col-span-6">
            <p data-c="row" className="kicker mb-2">
              {t.contact.call}
            </p>
            {CONTACT.phones.map((p) => (
              <a key={p.href} data-c="row" href={p.href} className="group flex items-center justify-between gap-6 border-b border-line py-6">
                <span className="display text-[clamp(30px,3.7vw,58px)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
                  {p.display}
                </span>
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-white transition-[background-color,transform] duration-500 group-hover:-rotate-45 group-hover:bg-blue">
                  <Arrow className="size-4" />
                </span>
              </a>
            ))}

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div data-c="row">
                <p className="kicker">{t.contact.write}</p>
                <a href={`mailto:${CONTACT.email}`} className="mt-3 flex items-center gap-2.5 text-[15.5px] font-medium">
                  <Mail className="size-5 shrink-0 text-blue" />
                  <span className="u-link break-all">{CONTACT.email}</span>
                </a>
              </div>
              <div data-c="row">
                <p className="kicker">{t.contact.follow}</p>
                <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-2.5 text-[15.5px] font-medium">
                  <Instagram className="size-5 shrink-0 text-blue" />
                  <span className="u-link">@eurodent.dentalclinic</span>
                </a>
              </div>
            </div>
            <p data-c="row" className="mt-10 flex items-center gap-3 text-[14.5px] text-ink-2">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue opacity-60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-blue" />
              </span>
              {t.contact.note}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div data-c="map" className="relative aspect-[4/3.6] overflow-hidden will-change-transform rounded-[28px] bg-paper ring-1 ring-line">
              <iframe
                src={CONTACT.mapEmbed}
                title="EuroDent — Pejë"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0 grayscale-[0.85] contrast-[1.05]"
              />
              <div className="absolute inset-x-4 bottom-4 flex flex-col gap-4 rounded-[20px] bg-white/95 p-5 shadow-[0_20px_50px_-20px_rgba(11,17,23,0.35)] backdrop-blur sm:flex-row sm:items-end sm:justify-between">
                <div className="flex gap-3">
                  <Pin className="mt-0.5 size-5 shrink-0 text-blue" />
                  <div>
                    <p className="kicker !text-[10.5px]">{t.contact.visit}</p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.5] text-ink">
                      {t.contact.address.map((a) => (
                        <span key={a} className="block">
                          {a}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
                <a href={CONTACT.maps} target="_blank" rel="noreferrer" className="btn btn-dark !h-11 shrink-0 !pl-5 !pr-[6px] !text-[13.5px]">
                  <span className="roll">
                    <span>{t.contact.directions}</span>
                    <span aria-hidden="true">{t.contact.directions}</span>
                  </span>
                  <span className="btn-dot !size-8">
                    <Arrow className="size-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
