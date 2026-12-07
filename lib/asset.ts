const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix public files with the GitHub Pages base path. */
export const asset = (p: string) => `${BASE}${p}`;

/** Large photos ship with an 800px "-sm" twin so phones decode far fewer pixels. */
const WIDTHS: Record<string, number> = {
  "/img/clinic.webp": 2400,
  "/img/surgery.webp": 1400,
  "/img/implant.webp": 1400,
  "/img/braces.webp": 1600,
  "/img/caries.webp": 1600,
  "/img/hygiene.webp": 1400,
  "/img/xray.webp": 1600,
  "/img/scan.webp": 1600,
  "/img/doc1.webp": 1200,
  "/img/mirror.webp": 1400,
};

export function pic(p: string, sizes = "100vw") {
  const w = WIDTHS[p];
  if (!w) return { src: asset(p), decoding: "async" as const };
  return {
    src: asset(p),
    srcSet: `${asset(p.replace(".webp", "-sm.webp"))} 800w, ${asset(p)} ${w}w`,
    sizes,
    decoding: "async" as const,
  };
}
