import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  heading: string | string[];
  tone?: "dark" | "light";
  rightSlot?: ReactNode;
  className?: string;
  eyebrowClassName?: string;
  headingClassName?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  tone = "dark",
  rightSlot,
  className = "",
  eyebrowClassName = "text-eyebrow",
  headingClassName = "text-[40px] leading-[46px] md:text-[52px] md:leading-[58px] lg:text-h1",
}: SectionHeaderProps) {
  const eyebrowColor = tone === "light" ? "text-ink-inverse" : "text-ink-accent";
  const headingColor = tone === "light" ? "text-ink-inverse" : "text-ink-primary";
  const lines = Array.isArray(heading) ? heading : [heading];

  return (
    <div
      className={`flex flex-col gap-space-24 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="flex flex-col gap-space-14 lg:gap-space-24 max-w-[900px]">
        <p className={`font-secondary font-semibold uppercase ${eyebrowClassName} ${eyebrowColor}`}>
          {eyebrow}
        </p>
        <h2 className={`font-primary font-light ${headingClassName} ${headingColor}`}>
          {lines.map((line, idx) => (
            <span key={idx} className="block">
              {line}
            </span>
          ))}
        </h2>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
