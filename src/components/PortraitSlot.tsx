import type { ChangeEvent, RefObject } from "react";
import { ArrowUpRight } from "./ui/Icons";

type Props = {
  notice: string;
  choosePhoto: () => void;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  inputRef: RefObject<HTMLInputElement | null>;
};

/**
 * Rendered only while the real photograph is missing. It deliberately avoids
 * any invented face: a cinematic red-seat backdrop, the HK monogram and a
 * one-click local picker for the owner's own photo.
 */
export function PortraitSlot({ notice, choosePhoto, onFileChange, inputRef }: Props) {
  const rows = [
    { y: 30, scale: 0.74, opacity: 0.5 },
    { y: 122, scale: 0.88, opacity: 0.66 },
    { y: 232, scale: 1.04, opacity: 0.82 },
    { y: 360, scale: 1.24, opacity: 0.95 },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0a0808]">
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full blur-[1.5px]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="seat-red" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c21525" />
            <stop offset="55%" stopColor="#8e0f1c" />
            <stop offset="100%" stopColor="#4a070e" />
          </linearGradient>
          <linearGradient id="seat-black" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d1d1d" />
            <stop offset="100%" stopColor="#0a0a0a" />
          </linearGradient>
          <radialGradient id="slot-spot" cx="50%" cy="18%" r="62%">
            <stop offset="0%" stopColor="#ff4757" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#e11d2e" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="500" fill="#080606" />
        <rect width="400" height="500" fill="url(#slot-spot)" />

        {rows.map((row, rowIndex) => (
          <g key={rowIndex} transform={`translate(200 ${row.y}) scale(${row.scale}) translate(-200 0)`}>
            {Array.from({ length: 7 }).map((_, seatIndex) => {
              const x = -40 + seatIndex * 76;
              return (
                <g key={seatIndex}>
                  <rect
                    x={x}
                    y={0}
                    width="64"
                    height="104"
                    rx="20"
                    fill="url(#seat-red)"
                    opacity={row.opacity}
                  />
                  <rect
                    x={x + 22}
                    y="-6"
                    width="20"
                    height="116"
                    rx="9"
                    fill="url(#seat-black)"
                    opacity={row.opacity}
                  />
                  <rect x={x + 6} y="10" width="52" height="3" rx="1.5" fill="#ffffff" opacity="0.06" />
                </g>
              );
            })}
          </g>
        ))}

        <rect width="400" height="500" fill="#050505" opacity="0.34" />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(5,5,5,0.15), rgba(5,5,5,0.86) 78%)",
        }}
      />

      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute select-none font-display text-[11rem] font-extrabold uppercase leading-none tracking-[-0.07em] text-white/[0.05]"
        >
          HK
        </span>

        <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-crimson/50 bg-ink/80 font-display text-lg font-extrabold tracking-tight text-white shadow-[0_0_40px_-10px_rgba(225,29,46,0.9)] backdrop-blur-md">
          HK
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-crimson" />
        </span>

        <p className="relative mt-5 font-display text-[0.95rem] font-bold uppercase leading-tight tracking-[0.01em] text-white">
          The real portrait
        </p>
        <p className="relative mt-2 max-w-[14rem] font-mono text-[0.52rem] uppercase leading-relaxed tracking-[0.12em] text-white/45">
          {notice || "Haresh, white shirt, red seats — no substitutes."}
        </p>

        <button
          type="button"
          onClick={choosePhoto}
          className="group relative mt-5 inline-flex items-center gap-2 rounded-full bg-crimson px-4 py-2.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white shadow-[0_14px_40px_-18px_rgba(225,29,46,1)] transition-colors hover:bg-crimson-soft"
        >
          Set portrait
          <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={onFileChange}
          className="sr-only"
          aria-label="Choose your portrait photo"
        />
        <p className="relative mt-3 font-mono text-[0.43rem] uppercase tracking-[0.12em] text-white/25">
          or add public/images/haresh-katodiya.jpg
        </p>
      </div>
    </div>
  );
}
