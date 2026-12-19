import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { education, profile } from "@/data/content";
import { FadeUp } from "./ui/SplitReveal";
import { SectionHeading } from "./ui/SectionHeading";
import { ArrowUpRight, CheckIcon, DownloadIcon } from "./ui/Icons";

export function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = timelineRef.current;
    const progress = progressRef.current;
    if (!el || !progress) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(progress, { scaleY: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 72%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="education" className="relative z-10 scroll-mt-20 py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 h-[26rem] w-[26rem] rounded-full bg-crimson/[0.05] blur-[130px]"
      />
      <div className="shell relative">
        <SectionHeading
          index="04"
          label="Education & credentials"
          title={"LEARNING,\nPROVING, REPEATING."}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <FadeUp>
                <p className="max-w-sm text-[0.95rem] leading-relaxed text-grey">
                  A degree in AI &amp; ML, backed by verified cloud and database fundamentals. I learn
                  by shipping, then prove it with certifications.
                </p>
              </FadeUp>

              <FadeUp delay={0.1} className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-crimson/12 text-crimson">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">Microsoft Certified</p>
                  <p className="mono-label mt-1 text-[0.48rem] text-white/35">Azure Fundamentals — verified</p>
                </div>
              </FadeUp>

              <FadeUp delay={0.15} className="mt-6">
                <a
                  href={profile.resume}
                  download="Haresh-Katodiya-Resume.txt"
                  className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white/70 transition-all duration-300 hover:border-crimson/60 hover:bg-crimson/[0.07] hover:text-white"
                >
                  <DownloadIcon className="h-3.5 w-3.5 text-crimson" />
                  Download résumé
                  <ArrowUpRight className="h-3 w-3 opacity-40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
              </FadeUp>

              <FadeUp delay={0.2} className="mt-10 hidden border-t border-white/10 pt-6 lg:block">
                <p className="mono-label text-[0.5rem] text-white/25">Marwadi University</p>
                <p className="mt-3 font-display text-3xl font-extrabold uppercase leading-none tracking-[-0.05em] text-white/12">
                  2024
                  <br />
                  2028
                </p>
              </FadeUp>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div ref={timelineRef} className="relative pl-8 sm:pl-10">
              <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-white/12 sm:left-[9px]" />
              <span
                ref={progressRef}
                aria-hidden="true"
                className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-crimson via-crimson to-crimson/20 sm:left-[9px]"
              />
              <div className="space-y-2">
                {education.map((item) => (
                  <FadeUp key={item.title} y={26}>
                    <article className="group relative border-b border-white/10 py-7 last:border-b-0">
                      <span
                        aria-hidden="true"
                        className="absolute -left-8 top-[2.15rem] flex h-[15px] w-[15px] items-center justify-center rounded-full border border-crimson/60 bg-ink sm:-left-10"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-crimson transition-transform duration-300 group-hover:scale-150" />
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-crimson">
                          {item.period}
                        </span>
                        <span className="h-px w-4 bg-white/15" />
                        <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[0.45rem] uppercase tracking-[0.14em] text-white/35">
                          {item.type}
                        </span>
                        <span className="ml-auto flex items-center gap-1.5 font-mono text-[0.47rem] uppercase tracking-[0.12em] text-white/40">
                          {item.status === "Verified" ? (
                            <>
                              <CheckIcon className="h-2.5 w-2.5 text-crimson" /> {item.status}
                            </>
                          ) : (
                            item.status
                          )}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold uppercase leading-tight tracking-[-0.03em] text-white transition-colors duration-300 group-hover:text-crimson-soft sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-white/40">
                        {item.org}
                      </p>
                      <p className="mt-3 max-w-xl text-[0.86rem] leading-relaxed text-grey">{item.detail}</p>
                    </article>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
