import { SplitReveal, FadeUp } from "./SplitReveal";
import { cn } from "@/utils/cn";

export function SectionHeading({
  index,
  label,
  title,
  description,
  className,
  titleClassName,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={cn("mb-14 md:mb-20", className)}>
      <FadeUp className="mb-6 flex items-center gap-4 border-b border-white/10 pb-5">
        <span className="mono-label text-crimson">{index}</span>
        <span className="mono-label text-grey">{label}</span>
        <span className="ml-auto hidden h-1.5 w-1.5 rounded-full bg-crimson sm:block" />
        <span className="mono-label hidden text-white/30 sm:block">HK — 2026</span>
      </FadeUp>
      <SplitReveal
        text={title}
        className={cn("display-lg max-w-5xl text-white", titleClassName)}
      />
      {description ? (
        <FadeUp delay={0.12}>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-grey md:text-lg">
            {description}
          </p>
        </FadeUp>
      ) : null}
    </div>
  );
}
