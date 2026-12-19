import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/content";
import { scrollToSection } from "@/hooks/useSmoothScroll";
import { ArrowUpRight, GithubIcon, LinkedinIcon, MailIcon } from "./ui/Icons";

function LocalTime() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    setTime(format());
    const interval = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return <span className="font-mono tabular-nums">{time} IST</span>;
}

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink">
      <div className="shell pb-8 pt-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 font-display text-[0.72rem] font-extrabold text-white">
                HK
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-crimson" />
              </span>
              <span className="font-display text-[0.95rem] font-bold uppercase tracking-[-0.01em] text-white">
                Haresh<span className="text-white/35"> Katodiya</span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/40">
              AI &amp; ML Engineer building complete products end to end. Available for internships,
              placements and ambitious collaborations.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Haresh Katodiya"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-crimson hover:text-crimson"
              >
                <MailIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Haresh Katodiya on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-crimson hover:text-crimson"
              >
                <GithubIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Haresh Katodiya on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-crimson hover:text-crimson"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="ml-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/35 transition-colors hover:text-white"
              >
                +91 {profile.phone}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-3 sm:gap-x-20">
            <div>
              <p className="mono-label mb-4 text-[0.48rem] text-white/25">Index</p>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="link-line font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono-label mb-4 text-[0.48rem] text-white/25">Elsewhere</p>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="link-line font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-white"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="link-line font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-white"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="link-line font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-white"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={profile.resume}
                    download="Haresh-Katodiya-Resume.txt"
                    className="link-line font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-white"
                  >
                    Résumé
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:text-right">
            <p className="mono-label mb-4 text-[0.48rem] text-white/25">Local time</p>
            <p className="font-display text-xl font-semibold tracking-[-0.02em] text-white">
              <LocalTime />
            </p>
            <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/30">
              {profile.location}
            </p>
            <button
              type="button"
              onClick={() => scrollToSection("#top")}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/55 transition-all hover:border-crimson hover:text-white"
            >
              Back to top
              <ArrowUpRight className="h-3 w-3 text-crimson transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        <div className="mt-12 select-none overflow-hidden border-t border-white/10 pt-8">
          <p className="whitespace-nowrap font-display text-[clamp(2.6rem,10.5vw,9.5rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.05em] text-white/[0.07]">
            Haresh Katodiya
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/35">
            © 2026 Haresh Katodiya.{" "}
            <span className="text-white/65">Built different.</span>
          </p>
          <div className="flex items-center gap-5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-white/25">
            <span>React · GSAP · Three.js</span>
            <span className="h-1 w-1 rounded-full bg-crimson/70" />
            <span>Made in Gujarat</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
