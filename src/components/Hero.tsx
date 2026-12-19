import { useRef, useLayoutEffect } from "react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/data/content";
import { scrollToSection } from "@/hooks/useSmoothScroll";
import { useFinePointer, useReducedMotion } from "@/hooks/useMotionPreference";
import { usePortraitSource } from "@/hooks/usePortraitSource";
import { PortraitSlot } from "./PortraitSlot";
import { SplitReveal, FadeUp } from "./ui/SplitReveal";
import { Magnetic } from "./ui/Magnetic";
import { ArrowDown, ArrowUpRight, DownloadIcon, GithubIcon, LinkedinIcon, PinIcon } from "./ui/Icons";

const chips = [
  { label: "RAG", className: "right-2 top-16 sm:-right-5 sm:top-20" },
  { label: "LLM Agents", className: "left-2 top-1/2 sm:-left-8" },
  { label: "React", className: "right-3 bottom-28 sm:-right-6 sm:bottom-32" },
  { label: "Python", className: "left-4 bottom-16 sm:-left-4 sm:bottom-20" },
];

const heroTicker = [
  "Python",
  "RAG Pipelines",
  "LLM Agents",
  "React",
  "TypeScript",
  "ChromaDB",
  "Gemini",
  "Claude",
  "Streamlit",
  "Next.js",
  "n8n",
  "Azure",
];

function RotatingBadge() {
  return (
    <div className="absolute -left-5 top-3 z-20 flex h-24 w-24 items-center justify-center rounded-full border border-white/12 bg-ink/70 backdrop-blur-md sm:-left-9 sm:top-6 sm:h-28 sm:w-28">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path
            id="hero-badge-path"
            d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="rgba(255,255,255,0.72)"
          fontSize="8.1"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2.1"
        >
          <textPath href="#hero-badge-path" startOffset="0">
            AI • ML • FULL-STACK • AI • ML • FULL-STACK •
          </textPath>
        </text>
      </svg>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-crimson shadow-[0_0_30px_rgba(225,29,46,0.55)]">
        <ArrowDown className="h-4 w-4 text-white" />
      </span>
    </div>
  );
}

export function Hero() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const portrait = usePortraitSource();

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const el = portraitRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="top" className="relative z-10 overflow-hidden pb-0 pt-24 sm:pt-28 lg:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18%] top-[6%] h-[42rem] w-[42rem] rounded-full opacity-60 blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(225,29,46,0.16), transparent 66%)" }}
      />

      <div id="hero-shell" className="shell relative">
        {/* status bar */}
        <FadeUp
          immediate
          delay={0.1}
          className="flex items-center justify-between gap-4 border-b border-white/10 pb-4"
        >
          <span className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-crimson" />
            </span>
            <span className="mono-label text-[0.58rem] text-white/70 sm:text-[0.62rem]">
              Available for internships &amp; placements
            </span>
          </span>
          <span className="mono-label hidden items-center gap-2 text-[0.58rem] text-white/35 sm:flex">
            <PinIcon className="h-3 w-3 text-crimson/80" />
            Wankaner, Gujarat, IN
          </span>
          <span className="mono-label hidden text-[0.58rem] text-white/25 md:block">Portfolio — v.2026</span>
        </FadeUp>

        <div className="grid grid-cols-1 gap-14 pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-14">
          {/* Copy */}
          <div className="relative flex flex-col justify-center lg:col-span-7">
            <FadeUp immediate delay={0.15}>
              <p className="mono-label flex items-center gap-3 text-white/50">
                <span className="h-px w-8 bg-crimson" />
                Hello, I&apos;m
              </p>
            </FadeUp>

            <SplitReveal
              as="h1"
              immediate
              delay={0.22}
              stagger={0.055}
              text={"HARESH\nKATODIYA"}
              className="display-xl mt-5 text-white sm:mt-6"
            />

            <FadeUp immediate delay={0.62} className="mt-8 max-w-[36rem]">
              <p className="text-[0.82rem] leading-relaxed text-grey sm:text-sm">
                {profile.tagline}
              </p>
              <p className="mt-4 font-display text-lg font-medium leading-snug tracking-[-0.02em] text-white sm:text-xl md:text-[1.4rem]">
                I build complete, working AI products end to end,
                <span className="text-grey"> not isolated notebooks.</span>
              </p>
            </FadeUp>

            <FadeUp immediate delay={0.8} className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <Magnetic strength={finePointer && !reducedMotion ? 0.25 : 0}>
                <a
                  href="#work"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection("#work");
                  }}
                  className="group flex items-center gap-3 rounded-full bg-crimson px-6 py-3.5 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-white shadow-[0_20px_50px_-24px_rgba(225,29,46,1)] transition-colors duration-300 hover:bg-crimson-soft sm:px-7 sm:text-[0.7rem]"
                >
                  View projects
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </a>
              </Magnetic>
              <Magnetic strength={finePointer && !reducedMotion ? 0.22 : 0}>
                <a
                  href={profile.resume}
                  download="Haresh-Katodiya-Resume.txt"
                  className="group flex items-center gap-3 rounded-full border border-white/18 px-6 py-3.5 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-white/80 transition-all duration-300 hover:border-crimson/70 hover:bg-crimson/[0.07] hover:text-white sm:px-7 sm:text-[0.7rem]"
                >
                  Download resume
                  <DownloadIcon className="h-3.5 w-3.5 text-crimson transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
            </FadeUp>

            <FadeUp immediate delay={0.95} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/10 pt-5">
              <span className="mono-label text-[0.55rem] text-white/30">Find me</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-white/60 transition-colors hover:text-crimson"
              >
                <GithubIcon className="h-3.5 w-3.5" /> GitHub
                <ArrowUpRight className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-white/60 transition-colors hover:text-crimson"
              >
                <LinkedinIcon className="h-3.5 w-3.5" /> LinkedIn
                <ArrowUpRight className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="ml-auto hidden font-mono text-[0.62rem] tracking-[0.04em] text-white/40 transition-colors hover:text-white lg:block"
              >
                {profile.email}
              </a>
            </FadeUp>
          </div>

          {/* Portrait */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div ref={portraitRef} className="relative w-full max-w-[26rem] lg:max-w-[27rem]">
              <div className="relative animate-float">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-[2rem] bg-crimson/20 blur-[50px]"
                />
                <RotatingBadge />

                <div className="portrait-frame group/portrait relative overflow-hidden rounded-[26px] border border-white/14 bg-carbon shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {portrait.src ? (
                      <img
                        src={portrait.src}
                        alt="Haresh Katodiya smiling in a white shirt, seated in a red cinema"
                        width={1024}
                        height={1280}
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                        onError={portrait.handleImageError}
                        className="duotone h-full w-full scale-[1.02] object-cover object-center transition-transform duration-[1200ms] ease-out group-hover/portrait:scale-[1.07]"
                      />
                    ) : (
                      <PortraitSlot
                        notice={portrait.notice}
                        choosePhoto={portrait.choosePhoto}
                        onFileChange={portrait.onFileChange}
                        inputRef={portrait.inputRef}
                      />
                    )}
                    {portrait.src ? (
                      <>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-crimson/25 via-transparent to-crimson-soft/10 opacity-60 mix-blend-color" />
                      </>
                    ) : null}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.13] mix-blend-overlay"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 4px)",
                      }}
                    />

                    {/* frame marks */}
                    <span className="absolute left-4 top-4 h-4 w-4 border-l border-t border-white/40" />
                    <span className="absolute right-4 top-4 h-4 w-4 border-r border-t border-white/40" />
                    <span className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-white/40" />
                    <span className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-white/40" />

                    <span className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-white/70">
                      <span className="h-1 w-1 rounded-full bg-crimson" /> Portrait 001
                    </span>
                    <span className="absolute right-5 top-5 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-white/50">
                      WKN / IN
                    </span>

                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 rounded-2xl border border-white/10 bg-ink/55 p-3.5 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-4">
                      <div>
                        <p className="font-display text-[0.92rem] font-bold uppercase leading-none tracking-[-0.01em] text-white">
                          Haresh Katodiya
                        </p>
                        <p className="mono-label mt-2 text-[0.5rem] text-crimson-soft">
                          AI &amp; ML Engineer
                        </p>
                      </div>
                      <span className="mono-label hidden text-[0.48rem] leading-relaxed text-white/35 sm:block">
                        B.Tech
                        <br />
                        AI &amp; ML
                      </span>
                    </div>
                  </div>
                </div>

                {chips.map((chip, index) => (
                  <span
                    key={chip.label}
                    className={`absolute z-20 hidden rounded-full border border-white/15 bg-ink/80 px-3.5 py-2 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/80 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md sm:block ${chip.className}`}
                    style={{ animation: `float ${6.5 + index * 0.7}s ease-in-out ${index * 0.5}s infinite` }}
                  >
                    <span className="mr-2 inline-block h-1 w-1 rounded-full bg-crimson align-middle" />
                    {chip.label}
                  </span>
                ))}

                <div className="absolute -bottom-5 left-4 z-20 flex items-center gap-2.5 rounded-full border border-crimson/30 bg-ink px-4 py-2.5 shadow-[0_16px_40px_-20px_rgba(225,29,46,0.9)] sm:-bottom-6 sm:left-8">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-crimson" />
                  </span>
                  <span className="mono-label text-[0.5rem] text-white/75">Open to work — 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* scroll cue + ticker */}
        <div className="mt-16 flex items-center justify-between gap-6 border-t border-white/10 pt-5 sm:mt-20">
          <span className="mono-label flex items-center gap-3 text-[0.55rem] text-white/35">
            <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/20 p-1">
              <span className="h-1.5 w-1 animate-bounce rounded-full bg-crimson" />
            </span>
            Scroll to explore
          </span>
          <span className="mono-label hidden text-[0.55rem] text-white/25 sm:block">
            {profile.role} — Full-Stack Developer
          </span>
          <span className="mono-label text-[0.55rem] text-white/35">©2026</span>
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden border-y border-white/10 bg-coal/60 py-3.5">
        <div className="marquee-mask flex">
          <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
            {[...heroTicker, ...heroTicker].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-6 whitespace-nowrap px-6 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-white/45"
              >
                {item}
                <span className="h-1 w-1 rounded-full bg-crimson/80" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
