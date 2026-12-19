import { marqueeSkills, skillGroups } from "@/data/content";
import { FadeUp } from "./ui/SplitReveal";
import { SectionHeading } from "./ui/SectionHeading";
import { ArrowUpRight } from "./ui/Icons";
import { cn } from "@/utils/cn";

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...marqueeSkills].reverse() : marqueeSkills;
  return (
    <div className="marquee-mask group flex overflow-hidden border-b border-white/10 py-4 md:py-5">
      <div
        className={cn(
          "flex w-max items-center group-hover:[animation-play-state:paused]",
          reverse ? "animate-marquee-rev" : "animate-marquee",
        )}
      >
        {[...items, ...items].map((skill, index) => (
          <span key={`${skill}-${index}`} className="flex items-center">
            <span
              className={cn(
                "whitespace-nowrap px-5 font-display text-[clamp(1.5rem,3.6vw,2.75rem)] font-extrabold uppercase leading-none tracking-[-0.035em] md:px-8",
                index % 7 === 0 ? "text-outline" : "text-white/80",
              )}
            >
              {skill}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
          </span>
        ))}
      </div>
    </div>
  );
}

const exploring = ["Agentic RAG", "Model Context Protocol", "LLM Evals", "Vector search at scale", "Azure AI"];

export function Skills() {
  return (
    <section id="skills" className="relative z-10 scroll-mt-20 py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="03"
          label="Technical arsenal"
          title={"THE STACK\nBEHIND THE WORK."}
          description="A practical toolkit, chosen for shipping. From model training and LLM orchestration to backend services and animated interfaces."
        />
      </div>

      <div className="relative border-y border-white/10 bg-coal/40">
        <div className="sr-only">
          <h3>Skills marquee</h3>
          <ul>
            {marqueeSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true">
          <MarqueeRow />
          <MarqueeRow reverse />
        </div>
      </div>

      <div className="shell mt-14">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <div className="grid grid-cols-1 bg-white/10 md:grid-cols-2 lg:grid-cols-6">
            {skillGroups.map((group, index) => (
              <FadeUp
                key={group.title}
                delay={index * 0.04}
                className={cn(
                  "group relative bg-ink p-6 transition-colors duration-500 hover:bg-carbon sm:p-7",
                  index === 1 ? "md:col-span-2 lg:col-span-3" : "lg:col-span-2",
                )}
              >
                <div className="mb-5 flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <span className="mono-label text-[0.5rem] text-crimson/80">{group.index}</span>
                    <h3 className="mt-2 font-display text-[1.02rem] font-bold uppercase tracking-[-0.02em] text-white">
                      {group.title}
                    </h3>
                  </div>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-white/25 transition-all duration-300 group-hover:border-crimson/50 group-hover:text-crimson">
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-white/55 transition-all duration-300 hover:border-crimson/45 hover:bg-crimson/[0.08] hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </FadeUp>
            ))}

            <FadeUp className="flex flex-col justify-between gap-5 bg-ink p-6 sm:p-7 md:col-span-2 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="mono-label text-[0.52rem] text-white/35">Currently exploring</span>
                <span className="flex items-center gap-2 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-white/30">
                  <span className="h-1 w-1 rounded-full bg-crimson" /> always shipping
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {exploring.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-crimson/25 bg-crimson/[0.05] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-white/70"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
