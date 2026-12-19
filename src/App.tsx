import { useCallback, useEffect, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useMotionPreference";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Background } from "@/components/Background";
import { Cursor } from "@/components/Cursor";
import { Intro } from "@/components/Intro";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Interlude } from "@/components/Interlude";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const reducedMotion = useReducedMotion();

  useSmoothScroll({ enabled: introDone, reducedMotion });

  // Lock the page until the signature intro has finished.
  useEffect(() => {
    const root = document.documentElement;
    if (introDone) {
      root.classList.remove("intro-locked");
    } else {
      root.classList.add("intro-locked");
      window.scrollTo(0, 0);
    }
    return () => root.classList.remove("intro-locked");
  }, [introDone]);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    window.scrollTo(0, 0);
  }, []);

  // Failsafe: never leave a visitor stranded on the intro.
  useEffect(() => {
    const failsafe = window.setTimeout(() => setIntroDone(true), 10_000);
    return () => window.clearTimeout(failsafe);
  }, []);

  useEffect(() => {
    if (!introDone) return;
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 240);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    gsap.fromTo(
      "#site-header-region",
      { opacity: 0 },
      { opacity: 1, duration: reducedMotion ? 0.01 : 0.8, ease: "power2.out" },
    );

    // A gentle settle as the curtain clears — no layout shift, just depth.
    if (!reducedMotion) {
      gsap.fromTo(
        "#hero-shell",
        { opacity: 0.45, y: 22 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.05 },
      );
    }

    return () => {
      window.clearTimeout(refresh);
      window.removeEventListener("load", onLoad);
    };
  }, [introDone, reducedMotion]);

  return (
    <>
      {introDone ? (
        <a
          href="#main"
          className="sr-only z-[400] rounded-full bg-crimson px-5 py-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
      ) : null}

      <Background />
      <Cursor />

      {!introDone ? (
        <Intro onComplete={handleIntroComplete} reducedMotion={reducedMotion} />
      ) : null}

      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[90] overflow-hidden" />

      <div id="site-header-region" inert={!introDone}>
        <Nav />
      </div>

      <main id="main" inert={!introDone} className="relative">
        <Hero />
        <About />
        <Projects />
        <Interlude />
        <Skills />
        <Education />
        <Contact />
      </main>

      <div inert={!introDone}>
        <Footer />
      </div>
    </>
  );
}
