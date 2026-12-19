import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { navLinks, profile } from "@/data/content";
import { scrollToSection } from "@/hooks/useSmoothScroll";
import { useFinePointer, useReducedMotion } from "@/hooks/useMotionPreference";
import { Magnetic } from "./ui/Magnetic";
import { ArrowUpRight, CloseIcon, MenuIcon } from "./ui/Icons";
import { cn } from "@/utils/cn";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let raf = 0;
    const update = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(progress, 1)})`;
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (!menuRef.current) return;
    if (open) {
      lenis?.stop();
      gsap.fromTo(menuRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 });
      gsap.fromTo(
        menuRef.current.querySelectorAll("[data-mobile-link]"),
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.6, ease: "power3.out", delay: 0.08 },
      );
    } else {
      lenis?.start();
    }
  }, [open]);

  const handleNav = (href: string) => {
    if (open) setOpen(false);
    window.setTimeout(() => scrollToSection(href), open ? 220 : 0);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[120] transition-all duration-500",
          scrolled ? "glass-nav py-3" : "border-b border-transparent py-5",
        )}
      >
        <div className="shell flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              handleNav("#top");
            }}
            className="group flex shrink-0 items-center gap-3"
            aria-label="Haresh Katodiya — back to top"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 font-display text-[0.7rem] font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:border-crimson group-hover:text-crimson">
              HK
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-crimson" />
            </span>
            <span className="hidden font-display text-[0.82rem] font-bold uppercase tracking-[0.02em] text-white sm:block">
              Haresh<span className="text-white/35"> Katodiya</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleNav(link.href);
                }}
                className="group flex items-baseline gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/60 transition-colors duration-300 hover:text-white"
              >
                <span className="text-[0.55rem] text-crimson/80">{link.index}</span>
                <span className="link-line">{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="mono-label mr-1 hidden items-center gap-2 text-[0.55rem] text-white/40 lg:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-crimson" />
              </span>
              Available
            </span>
            <Magnetic strength={finePointer && !reducedMotion ? 0.2 : 0}>
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  handleNav("#contact");
                }}
                className="group flex items-center gap-1.5 rounded-full bg-crimson px-4 py-2.5 font-mono text-[0.62rem] font-medium uppercase tracking-[0.16em] text-white shadow-[0_10px_30px_-12px_rgba(225,29,46,0.9)] transition-colors duration-300 hover:bg-crimson-soft"
              >
                Hire me
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-crimson hover:text-crimson md:hidden"
            >
              {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <span
          ref={progressRef}
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-crimson"
        />
      </header>

      {open ? (
        <div
          ref={menuRef}
          className="fixed inset-0 z-[110] flex flex-col justify-between bg-ink px-6 pb-8 pt-24 md:hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 45% at 80% 10%, rgba(225,29,46,0.14), transparent 65%)",
            }}
          />
          <nav aria-label="Mobile" className="relative flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                data-mobile-link
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleNav(link.href);
                }}
                className="group flex items-baseline justify-between border-b border-white/10 py-5"
              >
                <span className="font-display text-4xl font-extrabold uppercase tracking-[-0.04em] text-white">
                  {link.label}
                </span>
                <span className="font-mono text-[0.6rem] text-crimson">{link.index}</span>
              </a>
            ))}
          </nav>
          <div data-mobile-link className="relative space-y-4">
            <p className="mono-label text-white/35">{profile.availability}</p>
            <a href={`mailto:${profile.email}`} className="block break-all font-display text-xl font-semibold text-white">
              {profile.email}
            </a>
            <div className="flex items-center gap-4 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/50">
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-crimson">
                GitHub
              </a>
              <span className="h-3 w-px bg-white/20" />
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-crimson">
                LinkedIn
              </a>
              <span className="h-3 w-px bg-white/20" />
              <span>{profile.location.split(",")[0]}</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
