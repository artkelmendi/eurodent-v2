import { forwardRef } from "react";

export const TOOTH_PATH =
  "M31 33C31 24 37.5 19.5 44 21.5C46.6 22.3 48.4 23.2 50 23.2C51.6 23.2 53.4 22.3 56 21.5C62.5 19.5 69 24 69 33C69 41 66.5 47 65.6 54C64.4 64 63.6 82 62 104L55.2 104C55 90 54.2 78.5 50 76.5C45.8 78.5 45 90 44.8 104L38 104C36.4 82 35.6 64 34.4 54C33.5 47 31 41 31 33Z";
const TOOTH_SHADE =
  "M60 23.6C65.8 24.4 69 28 69 33C69 41 66.5 47 65.6 54C64.8 61 64.2 72 63.4 86C62.2 70 61.8 58 62.5 50C63.4 40 64.6 30 60 23.6Z";

type MarkProps = { className?: string; id: string };

/** EuroDent mark — blue disc with the white tooth (rebuilt from the clinic's logo). */
export const Mark = forwardRef<SVGSVGElement, MarkProps>(function Mark({ className, id }, ref) {
  return (
    <svg ref={ref} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-g`} cx="36%" cy="28%" r="82%">
          <stop offset="0" stopColor="#5cc6f2" />
          <stop offset="0.55" stopColor="#27a6df" />
          <stop offset="1" stopColor="#1580bf" />
        </radialGradient>
        <clipPath id={`${id}-c`}>
          <circle cx="50" cy="50" r="50" />
        </clipPath>
      </defs>
      <circle data-mark="disc" cx="50" cy="50" r="50" fill={`url(#${id}-g)`} />
      <g clipPath={`url(#${id}-c)`}>
        <g data-mark="tooth">
          <path d={TOOTH_PATH} fill="#fff" />
          <path d={TOOTH_SHADE} fill="#d3ecf9" />
        </g>
        <rect data-mark="shine" x="-60" y="-20" width="26" height="140" fill="#fff" opacity="0" transform="rotate(20)" />
      </g>
    </svg>
  );
});

export function Wordmark({ className = "", tone = "ink" }: { className?: string; tone?: "ink" | "white" }) {
  return (
    <span className={`flex flex-col items-start leading-none ${className}`}>
      <span
        className={`font-display text-[20px] tracking-[0.16em] ${tone === "white" ? "text-white" : "text-ink"}`}
      >
        EURODENT
      </span>
      <span className="mt-[5px] font-display text-[7.5px] tracking-[0.5em] text-blue">DENTAL CLINIC</span>
    </span>
  );
}
