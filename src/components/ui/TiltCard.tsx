import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useFinePointer, useReducedMotion } from "@/hooks/useMotionPreference";
import { cn } from "@/utils/cn";

export function TiltCard({
  children,
  className,
  strength = 7,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer || reducedMotion) return;

    const rotateX = gsap.quickTo(el, "rotationX", { duration: 0.55, ease: "power3.out" });
    const rotateY = gsap.quickTo(el, "rotationY", { duration: 0.55, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      rotateY(x * strength * 2);
      rotateX(-y * strength * 2);
    };
    const onLeave = () => {
      rotateX(0);
      rotateY(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
    };
  }, [finePointer, reducedMotion, strength]);

  return (
    <div className={cn("[perspective:1200px]", className)}>
      <div ref={ref} className="h-full w-full [transform-style:preserve-3d]">
        {children}
      </div>
    </div>
  );
}
