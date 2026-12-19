import { featuredProjects, moreProjects, profile, type Project } from "@/data/content";
import { FadeUp, SplitReveal } from "./ui/SplitReveal";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";
import { ProjectVisual } from "./ProjectVisual";
import { ArrowUpRight, GithubIcon } from "./ui/Icons";
import { cn } from "@/utils/cn";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[0.57rem] uppercase tracking-[0.08em] text-white/50 transition-colors duration-300 group-hover:border-crimson/25 group-hover:text-white/70">
      {children}
    </span>
  );
}

function FeaturedCard({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <TiltCard strength={2.2}>
      <article
        id={project.id}
        className="group relative h-full overflow-hidden rounded-[26px] border border-white/10 bg-coal transition-colors duration-500 hover:border-crimson/35"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 78% 30%, rgba(225,29,46,0.10), transparent 70%)",
          }}
        />
        <div className="relative grid h-full grid-cols-1 lg:grid-cols-2">
          <div className={cn("flex flex-col p-6 sm:p-9 lg:p-11", flip && "lg:order-2")}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[0.6rem] text-crimson">{project.index}</span>
              <span className="h-px w-5 bg-white/15" />
              <span className="mono-label text-[0.52rem] text-white/35">{project.year}</span>
              {project.flag ? (
                <span className="ml-auto rounded-full border border-crimson/35 bg-crimson/[0.08] px-2.5 py-1 font-mono text-[0.48rem] uppercase tracking-[0.16em] text-crimson-soft">
                  {project.flag}
                </span>
              ) : null}
            </div>

            <h3 className="mt-7 max-w-lg font-display text-[clamp(1.75rem,3.6vw,2.9rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-white">
              {project.title}
            </h3>
            <p className="mt-3 font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.12em] text-crimson/80">
              {project.blurb}
            </p>
            <p className="mt-5 max-w-md text-[0.88rem] leading-relaxed text-grey">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6 lg:mt-auto">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                className="group/link inline-flex items-center gap-2.5 rounded-full border border-white/14 px-4 py-2.5 font-mono text-[0.57rem] uppercase tracking-[0.16em] text-white/75 transition-all duration-300 hover:border-crimson hover:bg-crimson hover:text-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                View on GitHub
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
              <span className="mono-label hidden text-[0.46rem] text-white/20 sm:block">
                Build / Ship / Iterate
              </span>
            </div>
          </div>

          <div
            className={cn(
              "relative min-h-[260px] overflow-hidden border-t border-white/10 sm:min-h-[320px] lg:min-h-full lg:border-t-0",
              flip ? "lg:order-1 lg:border-r" : "lg:border-l",
            )}
          >
            <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]">
              <ProjectVisual type={project.visual} />
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

function SmallCard({ project }: { project: Project }) {
  return (
    <TiltCard strength={4} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-coal transition-all duration-500 hover:border-crimson/35">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]">
            <ProjectVisual type={project.visual} />
          </div>
          <span className="absolute left-4 top-4 rounded-full border border-white/12 bg-ink/70 px-2.5 py-1 font-mono text-[0.5rem] text-white/60 backdrop-blur-md">
            {project.index} / {project.year}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-[1.15rem] font-bold uppercase leading-tight tracking-[-0.03em] text-white sm:text-[1.28rem]">
              {project.title}
            </h3>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 text-white/60 transition-all duration-300 hover:border-crimson hover:bg-crimson hover:text-white"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <p className="mt-3 text-[0.82rem] leading-relaxed text-grey">{project.description}</p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function Projects() {
  const featured = featuredProjects.filter((project) => project.feature);
  const secondary = featuredProjects.filter((project) => !project.feature);

  return (
    <section id="work" className="relative z-10 scroll-mt-20 py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="01"
          label="Selected work"
          title={"THINGS I'VE\nBUILT & SHIPPED."}
          description="Autonomous agents, research pipelines and dashboards — engineered end to end, from model orchestration to the final pixel."
        />

        <div className="space-y-6 md:space-y-8">
          {featured.map((project, index) => (
            <FadeUp key={project.id} y={40}>
              <FeaturedCard project={project} flip={index % 2 === 1} />
            </FadeUp>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-4">
            <span className="mono-label text-[0.55rem] text-crimson">03 — 06</span>
            <span className="mono-label text-[0.55rem] text-white/35">More products</span>
          </div>
          <span className="mono-label hidden text-[0.5rem] text-white/25 sm:block">
            Each one deployed, documented, and iterated
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {secondary.map((project) => (
            <FadeUp key={project.id} y={34}>
              <SmallCard project={project} />
            </FadeUp>
          ))}
        </div>

        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <SplitReveal
              as="h3"
              text={"MORE IN THE LAB."}
              className="font-display text-2xl font-extrabold uppercase tracking-[-0.035em] text-white sm:text-3xl"
            />
            <span className="mono-label text-[0.5rem] text-white/30">07 — 11 · Automation / Experiments</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((project, index) => (
              <FadeUp key={project.title} delay={index * 0.02}>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full items-start gap-4 border-b border-white/10 px-1 py-6 transition-colors duration-300 hover:bg-white/[0.025] sm:px-4"
                >
                  <span className="mt-0.5 font-mono text-[0.55rem] text-crimson/70">
                    {String(index + 7).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="flex items-start justify-between gap-2">
                      <span className="font-display text-[0.98rem] font-semibold leading-snug tracking-[-0.015em] text-white/90 transition-colors group-hover:text-white">
                        {project.title}
                      </span>
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson" />
                    </span>
                    <span className="mt-1.5 block text-[0.78rem] leading-relaxed text-white/40">
                      {project.description}
                    </span>
                    <span className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-white/30"
                        >
                          /{tag}
                        </span>
                      ))}
                    </span>
                  </span>
                </a>
              </FadeUp>
            ))}
            <FadeUp className="flex">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group flex w-full items-center justify-between gap-4 border-b border-white/10 px-1 py-6 transition-colors hover:bg-crimson/[0.05] sm:px-4"
              >
                <span className="font-display text-[0.95rem] font-semibold text-crimson">
                  All repositories
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-crimson/40 text-crimson transition-all duration-300 group-hover:bg-crimson group-hover:text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
