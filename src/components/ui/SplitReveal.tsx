import { createElement, useLayoutEffect, useRef, type ElementType } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/utils/cn";

type SplitRevealProps = {
  text: string;
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of waiting for scroll. */
  immediate?: boolean;
  start?: string;
};

/**
 * Word-by-word mask reveal. Lines are authored with "\n" so the typography
 * breaks exactly where the design intends instead of wrapping unpredictably.
 */
export function SplitReveal({
  text,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.035,
  immediate = false,
  start = "top 88%",
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(words, { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 118, opacity: 0, rotate: 3 },
        {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          duration: 1.15,
          stagger,
          delay,
          ease: "power4.out",
          scrollTrigger: immediate
            ? undefined
            : { trigger: el, start, once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [delay, immediate, stagger, start, text]);

  const lines = text.split("\n");

  return createElement(
    as,
    { ref, className: cn("will-change-transform", className) },
    lines.map((line, lineIndex) => (
      <span key={`${line}-${lineIndex}`} className={cn("block", lineClassName)}>
        {line.split(" ").map((word, wordIndex) => (
          <span
            key={`${word}-${wordIndex}`}
            className="inline-block overflow-hidden pb-[0.09em] align-bottom -mb-[0.09em]"
          >
            <span data-word className="mr-[0.22em] inline-block will-change-transform">
              {word}
            </span>
          </span>
        ))}
      </span>
    )),
  );
}

/** Fades a block of content upward as it enters the viewport. */
export function FadeUp({
  children,
  className,
  delay = 0,
  y = 28,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          delay,
          ease: "power3.out",
          scrollTrigger: immediate ? undefined : { trigger: el, start: "top 90%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay, immediate, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export { ScrollTrigger };
