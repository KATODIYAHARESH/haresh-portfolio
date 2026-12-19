import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useFinePointer, useReducedMotion } from "@/hooks/useMotionPreference";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!finePointer || reducedMotion) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3.out" });

    let visible = false;
    const onMove = (event: PointerEvent) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
      }
    };

    const isInteractive = (target: EventTarget | null) =>
      target instanceof Element
        ? Boolean(target.closest("a, button, input, textarea, select, [data-cursor='hover']"))
        : false;

    const onOver = (event: PointerEvent) => {
      const hover = isInteractive(event.target);
      gsap.to(ring, {
        scale: hover ? 1.8 : 1,
        borderColor: hover ? "rgba(225,29,46,0.95)" : "rgba(255,71,87,0.45)",
        backgroundColor: hover ? "rgba(225,29,46,0.12)" : "rgba(225,29,46,0)",
        duration: 0.35,
        ease: "power3.out",
      });
      gsap.to(dot, { scale: hover ? 0.4 : 1, duration: 0.3 });
    };

    const onLeave = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf([dot, ring]);
    };
  }, [finePointer, reducedMotion]);

  if (!finePointer || reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[300] hidden md:block">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border border-crimson-soft/45"
      />
      <div ref={dotRef} className="absolute left-0 top-0 h-[7px] w-[7px] rounded-full bg-crimson shadow-[0_0_14px_rgba(225,29,46,0.9)]" />
    </div>
  );
}
