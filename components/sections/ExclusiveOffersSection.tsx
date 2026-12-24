"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CircleIconButton } from "@/components/ui/CircleIconButton";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { OffersContent } from "@/types/content";

interface ExclusiveOffersSectionProps {
  content: OffersContent;
}

export function ExclusiveOffersSection({ content }: ExclusiveOffersSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const hasDesktopOverflow = content.cards.length > 3;
  const hasMobileOverflow = content.cards.length > 1;

  const updateScrollButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  function scrollByCard(direction: "prev" | "next") {
    const track = trackRef.current;
    if (!track) return;
    const step = 357;
    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="offers"
      className="w-full bg-surface-brand-subtle py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col xl:flex-row xl:items-center gap-space-32 xl:gap-space-120">
        {/* Left intro column matching Figma 647:8976 (440px wide on desktop) */}
        <div className="flex flex-col gap-space-16 lg:gap-space-24 xl:w-[440px] shrink-0">
          <p className="font-secondary font-semibold text-[12px] leading-none tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
            {content.eyebrow}
          </p>
          <CmsHeading
            as={content.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[1.1] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
          >
            {content.headingLines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </CmsHeading>
          <p className="font-secondary font-normal text-[16px] leading-[1.55] lg:text-body-lg text-ink-secondary">
            {content.description}
          </p>
          {(hasMobileOverflow || hasDesktopOverflow) && (
            <div
              className={`items-center gap-space-12 pt-space-12 md:pt-space-24 ${
                hasDesktopOverflow ? "flex" : "flex md:hidden"
              }`}
            >
              <CircleIconButton
                direction="prev"
                variant="outline"
                aria-label="Previous offer"
                disabled={!canPrev}
                onClick={() => scrollByCard("prev")}
              />
              <CircleIconButton
                direction="next"
                variant="filled"
                aria-label="Next offer"
                disabled={!canNext}
                onClick={() => scrollByCard("next")}
              />
            </div>
          )}
        </div>

        {/* Right 3 offer cards matching Figma 647:8983 / 647:9990 */}
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className={`flex flex-1 gap-space-24 lg:gap-space-32 overflow-x-auto no-scrollbar scroll-smooth min-w-0 -mx-space-24 px-space-24 md:mx-0 md:px-0 ${
            hasDesktopOverflow ? "" : "md:grid md:grid-cols-3 md:overflow-visible"
          }`}
        >
          {content.cards.map((card) => (
            <article
              key={card.id}
              className={`group flex w-[290px] sm:w-[320px] shrink-0 flex-col gap-space-20 ${
                hasDesktopOverflow ? "md:w-[calc((100%-64px)/3)]" : "md:w-auto"
              }`}
            >
              <div className="relative h-[340px] lg:h-[460px] w-full overflow-hidden bg-surface-page">
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(max-width: 768px) 290px, 326px"
                  className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
                />
                <span className="absolute left-space-8 top-space-8 z-10 bg-surface-page px-space-14 py-space-8 font-secondary font-semibold text-tag uppercase text-ink-primary">
                  {card.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-space-20">
                <h3 className="font-primary font-normal text-[26px] leading-[1.15] lg:text-h4 text-ink-primary">
                  {card.title}
                </h3>
                <p className="font-secondary font-normal text-body-md text-ink-secondary">
                  {card.description}
                </p>
                <div className="mt-auto">
                  <Button variant="text-link-strong" withArrow href={card.href}>
                    {card.ctaLabel}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
