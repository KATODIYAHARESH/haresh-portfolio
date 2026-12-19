import { profile, aboutCopy, counters } from "@/data/content";
import { FadeUp, SplitReveal } from "./ui/SplitReveal";
import { SectionHeading } from "./ui/SectionHeading";
import { Counter } from "./ui/Counter";
import { ArrowUpRight, PinIcon } from "./ui/Icons";

const facts = [
  { label: "Degree", value: "B.Tech CSE — AI & ML" },
  { label: "University", value: "Marwadi University" },
  { label: "Batch", value: "2024 — 2028" },
  { label: "Timezone", value: "IST · UTC +5:30" },
];

const currently = [
  "Engineering RAG research pipelines",
  "Designing agentic workflows that actually ship",
  "Open to AI / ML internships & placements",
];

export function About() {
  return (
    <section id="about" className="relative z-10 scroll-mt-24 py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="02"
          label="About / The operator"
          title={"BUILT TO\nSHIP — NOT\nTO DEMO."}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <FadeUp>
              <p className="text-[1.05rem] leading-[1.7] text-white/85 sm:text-lg md:text-[1.32rem] md:leading-[1.65]">
                {aboutCopy}
              </p>
            </FadeUp>

            <FadeUp delay={0.1} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={profile.resume}
                download="Haresh-Katodiya-Resume.txt"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 px-5 py-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/75 transition-all duration-300 hover:border-crimson/70 hover:bg-crimson/[0.07] hover:text-white"
              >
                Full résumé
                <ArrowUpRight className="h-3 w-3 text-crimson transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <span className="mono-label flex items-center gap-2 px-2 text-[0.55rem] text-white/35">
                <PinIcon className="h-3.5 w-3.5 text-crimson" />
                {profile.location}
              </span>
            </FadeUp>

            <div className="mt-12 border-t border-white/10">
              {facts.map((fact) => (
                <FadeUp
                  key={fact.label}
                  className="group grid grid-cols-2 items-baseline gap-4 border-b border-white/10 py-4 transition-colors hover:bg-white/[0.02]"
                >
                  <span className="mono-label text-[0.55rem] text-white/30 transition-colors group-hover:text-crimson">
                    {fact.label}
                  </span>
                  <span className="font-display text-sm font-medium tracking-[-0.01em] text-white/85 sm:text-[0.95rem]">
                    {fact.value}
                  </span>
                </FadeUp>
              ))}
            </div>

            <FadeUp delay={0.1} className="mt-10">
              <p className="mono-label mb-5 text-[0.55rem] text-crimson">Currently</p>
              <ul className="space-y-3">
                {currently.map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-grey">
                    <span className="mt-1.5 font-mono text-[0.55rem] text-crimson/80">0{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>

          <div className="lg:col-span-5">
            <FadeUp delay={0.15}>
              <div className="card-surface relative overflow-hidden rounded-3xl p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-crimson/15 blur-[60px]"
                />
                <div className="relative flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="mono-label text-[0.55rem] text-white/40">By the numbers</span>
                  <span className="mono-label text-[0.5rem] text-white/25">01 — 04</span>
                </div>
                <div className="relative grid grid-cols-2 gap-x-5 gap-y-10 pt-8">
                  {counters.map((counter) => (
                    <Counter key={counter.label} value={counter.value} suffix={counter.suffix} label={counter.label} />
                  ))}
                </div>
                <div className="mt-8 flex items-center gap-2 border-t border-white/10 pt-5">
                  <span className="h-1 w-1 rounded-full bg-crimson" />
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/35">
                    Updated Feb 2026
                  </span>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.22} className="mt-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="mono-label text-[0.55rem] text-white/35">Base</p>
                    <p className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-white">
                      Wankaner, Morbi
                    </p>
                    <p className="mt-1 text-sm text-grey">Gujarat, India</p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-crimson">
                    <PinIcon className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-7 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
                  {["Open to relocate", "Remote friendly", "Hybrid ready"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-2 py-1.5 text-center font-mono text-[0.44rem] uppercase leading-tight tracking-[0.06em] text-white/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.3} className="mt-5">
              <div className="flex items-center justify-between gap-4 rounded-3xl border border-crimson/25 bg-crimson/[0.05] p-6">
                <SplitReveal
                  as="p"
                  text={"GOOD IDEAS\nDESERVE\nSHIPPING."}
                  className="font-display text-lg font-bold uppercase leading-[1.05] tracking-[-0.03em] text-white"
                  stagger={0.02}
                />
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crimson">
                  <ArrowUpRight className="h-4 w-4 text-white" />
                </span>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
