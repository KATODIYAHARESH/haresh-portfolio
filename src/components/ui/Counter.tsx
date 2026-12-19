import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function Counter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const numberRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = numberRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = `${value}`;
      return;
    }

    const counter = { current: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        current: value,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
        onUpdate: () => {
          el.textContent = `${Math.round(counter.current)}`;
        },
      });
    }, el);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [value]);

  return (
    <div className="group relative">
      <div className="flex items-start gap-0.5">
        <span
          ref={numberRef}
          className="font-display text-[clamp(2.6rem,5vw,4.25rem)] font-extrabold leading-none tracking-[-0.05em] text-white tabular-nums"
        >
          0
        </span>
        <span className="font-display text-xl font-semibold text-crimson md:text-2xl">{suffix}</span>
      </div>
      <p className="mono-label mt-3 text-[0.625rem] leading-relaxed text-grey">{label}</p>
      <span className="absolute -bottom-4 left-0 h-px w-0 bg-crimson transition-all duration-700 group-hover:w-full" />
    </div>
  );
}
