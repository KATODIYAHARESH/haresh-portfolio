import { useState, type FormEvent } from "react";
import { profile } from "@/data/content";
import { FadeUp, SplitReveal } from "./ui/SplitReveal";
import { Magnetic } from "./ui/Magnetic";
import { useFinePointer, useReducedMotion } from "@/hooks/useMotionPreference";
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "./ui/Icons";

type Status = "idle" | "sending" | "sent";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in every field before sending.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("That email address doesn't look right.");
      return;
    }
    setError("");
    setStatus("sending");

    window.setTimeout(() => {
      const subject = encodeURIComponent(`Portfolio inquiry — ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
    }, 850);
  };

  return (
    <section id="contact" className="relative z-10 scroll-mt-20 pb-16 pt-24 md:pt-32">
      <div className="shell relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-0 h-[30rem] w-[30rem] rounded-full bg-crimson/[0.08] blur-[130px]"
        />

        <FadeUp className="mb-10 flex items-center gap-4 border-b border-white/10 pb-5">
          <span className="mono-label text-crimson">05</span>
          <span className="mono-label text-grey">Contact / Start a project</span>
          <span className="ml-auto hidden h-1.5 w-1.5 rounded-full bg-crimson sm:block" />
          <span className="mono-label hidden text-white/30 sm:block">Usually replies in &lt; 24h</span>
        </FadeUp>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="relative">
              <SplitReveal
                as="h2"
                text={"LET'S BUILD\nSOMETHING."}
                className="display-lg text-white"
              />
              <span className="mt-5 block h-1 w-20 bg-crimson sm:mt-6" />
              <FadeUp delay={0.1}>
                <div className="mt-7 flex flex-col items-start gap-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-7">
                  <p className="max-w-md text-[0.95rem] leading-relaxed text-grey sm:flex-1">
                    Have a product idea, an AI problem, or an internship opportunity? My inbox is
                    open. I reply to every serious message.
                  </p>
                  <Magnetic strength={finePointer && !reducedMotion ? 0.4 : 0}>
                    <a
                      href={`mailto:${profile.email}`}
                      aria-label="Email Haresh Katodiya"
                      className="group flex h-28 w-28 flex-col items-center justify-center gap-1.5 rounded-full bg-crimson text-center shadow-[0_20px_70px_-22px_rgba(225,29,46,0.9)] transition-colors duration-300 hover:bg-crimson-soft sm:h-32 sm:w-32"
                    >
                      <ArrowUpRight className="h-5 w-5 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                      <span className="mono-label text-[0.52rem] text-white">Say hello</span>
                      <span className="font-mono text-[0.45rem] uppercase tracking-[0.16em] text-white/60">
                        Open to work
                      </span>
                    </a>
                  </Magnetic>
                </div>
              </FadeUp>
            </div>

            <div className="mt-12 border-t border-white/10">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-4 border-b border-white/10 py-5 transition-colors duration-300 hover:bg-white/[0.02]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-crimson">
                  <MailIcon className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="mono-label block text-[0.52rem] text-white/30">Email</span>
                  <span className="mt-1.5 block break-all font-display text-[0.95rem] font-medium tracking-[-0.01em] text-white transition-colors group-hover:text-crimson-soft sm:text-lg">
                    {profile.email}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={(event) => {
                    event.preventDefault();
                    void copyEmail();
                  }}
                  aria-label="Copy email address"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all hover:border-crimson hover:text-crimson"
                >
                  {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
                </button>
                <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-white/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson sm:block" />
              </a>

              <a
                href={`tel:${profile.phoneHref}`}
                className="group flex items-center gap-4 border-b border-white/10 py-5 transition-colors duration-300 hover:bg-white/[0.02]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-crimson">
                  <PhoneIcon className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="mono-label block text-[0.52rem] text-white/30">Phone</span>
                  <span className="mt-1.5 block font-display text-[0.95rem] font-medium tracking-[-0.01em] text-white transition-colors group-hover:text-crimson-soft sm:text-lg">
                    +91 {profile.phone}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson" />
              </a>

              <div className="grid grid-cols-2 gap-3 pt-5">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4 transition-all duration-300 hover:border-crimson/40 hover:bg-crimson/[0.04]"
                >
                  <span className="flex items-center gap-2.5">
                    <LinkedinIcon className="h-4 w-4 text-white/50 transition-colors group-hover:text-crimson" />
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/70">LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/20 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4 transition-all duration-300 hover:border-crimson/40 hover:bg-crimson/[0.04]"
                >
                  <span className="flex items-center gap-2.5">
                    <GithubIcon className="h-4 w-4 text-white/50 transition-colors group-hover:text-crimson" />
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/70">GitHub</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/20 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson" />
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="mono-label flex items-center gap-2 text-[0.5rem] text-white/35">
                  <PinIcon className="h-3 w-3 text-crimson" />
                  {profile.location}
                </span>
                <span className="mono-label flex items-center gap-2 text-[0.5rem] text-white/35">
                  <span className="h-1 w-1 rounded-full bg-crimson" />
                  IST · UTC +5:30
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-5">
            <FadeUp delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-coal p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-crimson/15 blur-[60px]"
                />
                <div className="relative flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="mono-label text-[0.5rem] text-crimson">Direct line</p>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-white">
                      Send a message
                    </h3>
                  </div>
                  <span className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-white/30">
                    Form / 01
                  </span>
                </div>

                <form onSubmit={onSubmit} className="relative mt-6 space-y-5" noValidate>
                  <div className="relative">
                    <label htmlFor="name" className="mono-label mb-2 block text-[0.54rem] text-white/40">
                      Your name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                      placeholder="Jane Doe"
                      className="w-full border-b border-white/15 bg-transparent pb-3 font-display text-[0.95rem] text-white placeholder:text-white/30 transition-colors duration-300 focus:border-crimson focus:outline-none"
                    />
                    <span className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-crimson transition-all duration-500 peer-focus:w-full" />
                  </div>

                  <div>
                    <label htmlFor="email" className="mono-label mb-2 block text-[0.54rem] text-white/40">
                      Email address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                      placeholder="jane@company.com"
                      className="w-full border-b border-white/15 bg-transparent pb-3 font-display text-[0.95rem] text-white placeholder:text-white/30 transition-colors duration-300 focus:border-crimson focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mono-label mb-2 block text-[0.54rem] text-white/40">
                      What are we building?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                      placeholder="A short brief, timeline, and what success looks like…"
                      className="w-full resize-none border-b border-white/15 bg-transparent pb-3 text-[0.9rem] leading-relaxed text-white placeholder:text-white/30 transition-colors duration-300 focus:border-crimson focus:outline-none"
                    />
                  </div>

                  <div aria-live="polite" className="min-h-[1.1rem]">
                    {error ? (
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-crimson-soft">{error}</p>
                    ) : status === "sent" ? (
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/60">
                        Your mail app should open with the message ready to send.
                      </p>
                    ) : null}
                  </div>

                  <Magnetic strength={0} className="block w-full">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group flex w-full items-center justify-between gap-3 rounded-full bg-crimson px-5 py-3.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-crimson-soft disabled:cursor-wait disabled:opacity-70"
                    >
                      <span>{status === "sending" ? "Preparing message…" : status === "sent" ? "Message ready" : "Send message"}</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                        {status === "sent" ? <CheckIcon className="h-3.5 w-3.5" /> : <ArrowUpRight className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  </Magnetic>
                  <p className="text-center font-mono text-[0.48rem] uppercase leading-relaxed tracking-[0.1em] text-white/25">
                    Or email directly at{" "}
                    <a href={`mailto:${profile.email}`} className="text-white/45 underline decoration-crimson/50 underline-offset-2 hover:text-crimson">
                      {profile.email}
                    </a>
                  </p>
                </form>
              </div>
            </FadeUp>

            <FadeUp delay={0.15} className="mt-4">
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4">
                <span className="mono-label flex items-center gap-2 text-[0.5rem] text-white/40">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-crimson" />
                  </span>
                  {profile.availability}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-crimson" />
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
