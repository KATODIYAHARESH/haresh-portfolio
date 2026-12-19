import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const words = ["DESIGN", "ENGINEERING", "INTELLIGENCE", "SHIP"];

export function Interlude() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-interlude-row='a']",
        { xPercent: 4 },
        {
          xPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
      gsap.fromTo(
        "[data-interlude-row='b']",
        { xPercent: -10 },
        {
          xPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Design, engineering, intelligence, ship"
      className="relative z-10 overflow-hidden border-y border-white/10 bg-coal/40 py-10 md:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 130% at 50% 50%, rgba(225,29,46,0.10), transparent 70%)",
        }}
      />
      <div data-interlude-row="a" className="relative flex w-max items-center whitespace-nowrap">
        {[...words, ...words, ...words].map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center">
            <span className="px-5 font-display text-[clamp(2.2rem,7vw,5.5rem)] font-extrabold uppercase leading-none tracking-[-0.05em] text-white/85">
              {word}
            </span>
            <span className="font-display text-[clamp(1rem,2vw,1.6rem)] text-crimson">✦</span>
          </span>
        ))}
      </div>
      <div
        data-interlude-row="b"
        aria-hidden="true"
        className="relative mt-2 flex w-max items-center whitespace-nowrap opacity-50"
      >
        {[...words, ...words, ...words].reverse().map((word, index) => (
          <span key={`${word}-rev-${index}`} className="flex items-center">
            <span className="text-outline px-5 font-display text-[clamp(2.2rem,7vw,5.5rem)] font-extrabold uppercase leading-none tracking-[-0.05em]">
              {word}
            </span>
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-white/30">
              0{index + 1}
            </span>
          </span>
        ))}
      </div>
      <p className="mono-label relative mx-auto mt-8 w-fit rounded-full border border-white/10 bg-ink/70 px-4 py-2 text-[0.5rem] text-white/40 backdrop-blur-md">
        Model training · LLM orchestration · Polish
      </p>
    </section>
  );
}
