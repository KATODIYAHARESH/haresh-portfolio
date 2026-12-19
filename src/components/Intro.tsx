import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ArrowUpRight } from "./ui/Icons";

type IntroProps = {
  onComplete: () => void;
  reducedMotion: boolean;
};

const GLITCH_CHARS = "HAR3SK01#%&4ΛΞ¥@";
const SCRAMBLE_LENGTH = 6;

function randomGlyphs(length: number, seed: string) {
  let out = "";
  for (let i = 0; i < length; i += 1) {
    // Keep roughly half the original letters so it reads as a corrupted word.
    const keep = Math.random() > 0.55 ? seed[i] : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
    out += keep;
  }
  return out;
}

/**
 * THE SIGNATURE INTRO
 * 0.0s HARESH reveals · 1.0s glitch scramble · 2.0s PORTFOLIO blur-in
 * 3.0s camera tilt + subtitle · 4.0s curtain wipes up · 4.6s site unlocked
 */
export function Intro({ onComplete, reducedMotion }: IntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const nameBlockRef = useRef<HTMLDivElement>(null);
  const ghostRedRef = useRef<HTMLSpanElement>(null);
  const ghostWhiteRef = useRef<HTMLSpanElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const portfolioWordRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const edgeRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let timeline: gsap.core.Timeline | null = null;
    let scrambleTimer: number | null = null;
    let cancelled = false;
    let skipping = false;

    const setText = (value: string) => {
      if (nameRef.current) nameRef.current.textContent = value;
      if (ghostRedRef.current) ghostRedRef.current.textContent = value;
      if (ghostWhiteRef.current) ghostWhiteRef.current.textContent = value;
    };

    const startScramble = () => {
      if (scrambleTimer !== null) return;
      scrambleTimer = window.setInterval(() => {
        setText(randomGlyphs(SCRAMBLE_LENGTH, "HARESH"));
        if (ghostRedRef.current) ghostRedRef.current.style.transform = `translate3d(${(Math.random() - 0.5) * 14}px, ${(Math.random() - 0.5) * 4}px, 0)`;
        if (ghostWhiteRef.current) ghostWhiteRef.current.style.transform = `translate3d(${(Math.random() - 0.5) * 8}px, ${(Math.random() - 0.5) * 3}px, 0)`;
      }, 48);
    };

    const stopScramble = () => {
      if (scrambleTimer !== null) {
        window.clearInterval(scrambleTimer);
        scrambleTimer = null;
      }
      setText("HARESH");
    };

    const complete = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      if (scrambleTimer !== null) window.clearInterval(scrambleTimer);
      onComplete();
    };

    const skip = () => {
      if (finishedRef.current || skipping) return;
      skipping = true;
      scrambleTimer !== null && window.clearInterval(scrambleTimer);
      scrambleTimer = null;
      timeline?.kill();
      if (reducedMotion) {
        complete();
        return;
      }
      gsap.to(root, {
        yPercent: -100,
        duration: 0.55,
        ease: "expo.inOut",
        onComplete: complete,
      });
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") skip();
    };
    window.addEventListener("keydown", onKey);
    root.addEventListener("intro:skip", skip as EventListener);

    const build = () => {
      if (cancelled) return;

      const ctx = gsap.context(() => {
        if (reducedMotion) {
          // Minimal, motion-safe version of the sequence.
          gsap.set([portfolioRef.current, subtitleRef.current], { autoAlpha: 1 });
          gsap.set(cameraRef.current, { rotate: -1.4 });
          gsap.set(nameBlockRef.current, { autoAlpha: 0 });
          if (progressRef.current) progressRef.current.textContent = "100";
          gsap.to(progressBarRef.current, { scaleX: 1, duration: 1.2, ease: "power2.out" });
          timeline = gsap.timeline({ onComplete: () => skip() });
          timeline.to({}, { duration: 1.4 });
          return;
        }

        timeline = gsap.timeline({ onComplete: complete, defaults: { ease: "power3.out" } });

        // Stage reset
        gsap.set(portfolioRef.current, { autoAlpha: 0 });
        gsap.set(subtitleRef.current, { autoAlpha: 0, y: 16 });
        gsap.set([ghostRedRef.current, ghostWhiteRef.current], { opacity: 0 });
        gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(edgeRef.current, { opacity: 0 });

        // 0.0 – 1.0 · HARESH appears
        timeline.fromTo(
          nameBlockRef.current,
          { autoAlpha: 0, yPercent: 18, filter: "blur(18px)", letterSpacing: "0.14em" },
          {
            autoAlpha: 1,
            yPercent: 0,
            filter: "blur(0px)",
            letterSpacing: "-0.055em",
            duration: 0.95,
            ease: "expo.out",
          },
          0.05,
        );

        // 1.0 – 2.0 · the glitch
        timeline.call(startScramble, [], 1.0);
        timeline.to(
          [nameRef.current, ghostRedRef.current, ghostWhiteRef.current],
          { skewX: -7, x: 3, duration: 0.055, repeat: 15, yoyo: true, ease: "none" },
          1.0,
        );
        timeline.to(nameRef.current, { opacity: 0.35, duration: 0.05, repeat: 17, yoyo: true, ease: "steps(1)" }, 1.02);
        timeline.to(
          ghostRedRef.current,
          { opacity: 0.85, x: -7, duration: 0.09, repeat: 9, yoyo: true, ease: "none" },
          1.0,
        );
        timeline.to(
          ghostWhiteRef.current,
          { opacity: 0.55, x: 6, duration: 0.11, repeat: 7, yoyo: true, ease: "none" },
          1.05,
        );
        timeline.call(stopScramble, [], 1.94);
        timeline.to(
          [ghostRedRef.current, ghostWhiteRef.current],
          { opacity: 0, duration: 0.18 },
          1.94,
        );

        // HARESH hands over to PORTFOLIO
        timeline.to(
          nameBlockRef.current,
          { autoAlpha: 0, filter: "blur(16px)", scale: 1.08, duration: 0.4, ease: "power2.in" },
          1.96,
        );

        // 2.0 – 3.0 · PORTFOLIO resolves
        timeline.fromTo(
          portfolioRef.current,
          { autoAlpha: 0, scale: 1.28, filter: "blur(28px)", yPercent: 4, skewX: -6 },
          {
            autoAlpha: 1,
            scale: 1,
            filter: "blur(0px)",
            yPercent: 0,
            skewX: 0,
            duration: 1.05,
            ease: "expo.out",
          },
          2.02,
        );
        timeline.fromTo(
          portfolioWordRef.current,
          { letterSpacing: "0.12em" },
          { letterSpacing: "-0.06em", duration: 1.05, ease: "expo.out" },
          2.02,
        );

        // 3.0 – 4.0 · camera tilt + subtitle
        timeline.to(
          cameraRef.current,
          {
            xPercent: -7,
            yPercent: 6,
            rotate: -2.4,
            rotateY: -11,
            rotateX: 7,
            scale: 1.05,
            transformPerspective: 1400,
            duration: 1.15,
            ease: "power2.inOut",
          },
          2.95,
        );
        timeline.fromTo(
          subtitleRef.current,
          { autoAlpha: 0, y: 18, filter: "blur(8px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.65, ease: "power3.out" },
          3.3,
        );
        timeline.to(edgeRef.current, { opacity: 1, duration: 0.3 }, 3.95);

        // 4.0 – 4.7 · curtain wipes up, revealing the site
        timeline.to(
          root,
          { yPercent: -100, duration: 0.82, ease: "expo.inOut" },
          4.0,
        );

        const progress = { value: 0 };
        timeline.to(
          progress,
          {
            value: 100,
            duration: 4.42,
            ease: "none",
            onUpdate: () => {
              if (progressRef.current) {
                progressRef.current.textContent = String(Math.round(progress.value)).padStart(3, "0");
              }
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${progress.value / 100})`;
              }
            },
          },
          0,
        );
      }, root);

      return ctx;
    };

    let ctx: ReturnType<typeof gsap.context> | undefined;
    const start = () => {
      if (cancelled) return;
      ctx = build();
    };

    // Wait for the display face (briefly) so the type never reflows mid-glitch.
    const fontFallback = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 900);
    });
    if (document.fonts?.ready) {
      Promise.race([document.fonts.ready.then(() => undefined), fontFallback])
        .then(start)
        .catch(start);
    } else {
      start();
    }

    return () => {
      cancelled = true;
      if (scrambleTimer !== null) window.clearInterval(scrambleTimer);
      window.removeEventListener("keydown", onKey);
      root.removeEventListener("intro:skip", skip as EventListener);
      timeline?.kill();
      ctx?.revert();
    };
    // The intro must run exactly once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Intro animation. Press Escape to skip."
      className="grain fixed inset-0 z-[200] flex flex-col overflow-hidden bg-ink text-white"
    >
      {/* faint radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 42% at 50% 48%, rgba(255,255,255,0.075) 0%, rgba(225,29,46,0.055) 34%, rgba(5,5,5,0) 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[52vw] w-[52vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[90px]"
        style={{ background: "radial-gradient(circle, rgba(225,29,46,0.20), transparent 65%)" }}
      />

      {/* HUD */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 font-display text-[0.6rem] font-bold tracking-tight text-white">
            HK
          </span>
          <span className="mono-label hidden text-white/45 sm:block">Haresh Katodiya — ©2026</span>
        </div>
        <button
          type="button"
          onClick={() => {
            const el = rootRef.current;
            if (el) el.dispatchEvent(new CustomEvent("intro:skip"));
          }}
          className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-[0.625rem] uppercase tracking-[0.22em] text-white/70 transition-colors duration-300 hover:border-crimson/60 hover:bg-crimson/10 hover:text-white focus-visible:border-crimson"
        >
          Skip intro
          <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Stage */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4">
        <div ref={cameraRef} className="relative w-full" style={{ willChange: "transform" }}>
          <div className="flex flex-col items-center justify-center">
            <div className="relative grid place-items-center">
              {/* HARESH */}
              <div ref={nameBlockRef} className="relative opacity-0 [grid-area:1/1]">
                <span
                  ref={ghostRedRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 select-none font-display text-[clamp(4rem,17vw,14rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.055em] text-crimson opacity-0 mix-blend-screen"
                >
                  HARESH
                </span>
                <span
                  ref={ghostWhiteRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 select-none font-display text-[clamp(4rem,17vw,14rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.055em] text-white/60 opacity-0 mix-blend-screen"
                >
                  HARESH
                </span>
                <h1
                  ref={nameRef}
                  className="relative font-display text-[clamp(4rem,17vw,14rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.055em] text-white"
                >
                  HARESH
                </h1>
              </div>

              {/* PORTFOLIO + subtitle */}
              <div
                ref={portfolioRef}
                className="pointer-events-none flex flex-col items-center opacity-0 [grid-area:1/1]"
              >
                <div
                  ref={portfolioWordRef}
                  className="whitespace-nowrap font-display text-[clamp(3.05rem,13.4vw,12.5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.06em] text-white"
                  style={{ textShadow: "0 0 90px rgba(225,29,46,0.22)" }}
                >
                  PORTFOLIO
                </div>
                <div
                  ref={subtitleRef}
                  className="mt-5 flex w-full items-center gap-3 self-start pl-[0.6%] opacity-0 sm:mt-7 sm:gap-4"
                >
                  <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-crimson" />
                  <span className="mono-label whitespace-nowrap text-[0.7rem] text-white sm:text-[0.82rem]">
                    AI &amp; ML Engineer
                  </span>
                  <span className="hidden h-px flex-1 bg-white/20 sm:block" />
                  <span className="mono-label hidden whitespace-nowrap text-[0.55rem] text-white/35 sm:block">
                    WKN / IND
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom HUD */}
      <div className="relative z-10 px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="mb-3 flex items-end justify-between">
          <span className="mono-label hidden text-white/30 sm:block">Building the interface</span>
          <div className="ml-auto flex items-baseline gap-1.5 font-mono text-white/45">
            <span ref={progressRef} className="text-xs tabular-nums text-white/80">
              000
            </span>
            <span className="text-[0.55rem] tracking-[0.25em]">/100</span>
          </div>
        </div>
        <div className="h-px w-full overflow-hidden bg-white/10">
          <span ref={progressBarRef} className="block h-full w-full origin-left scale-x-0 bg-crimson" />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="mono-label text-[0.55rem] text-white/25">Press Esc to skip</span>
          <span className="mono-label text-[0.55rem] text-white/25">AI / ML / Full-Stack</span>
        </div>
      </div>

      <div
        ref={edgeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-crimson to-transparent opacity-0"
      />
    </div>
  );
}
