"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CircleIconButton } from "@/components/ui/CircleIconButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ReelsContent } from "@/types/content";

interface ReelsSectionProps {
  content: ReelsContent;
}

export function ReelsSection({ content }: ReelsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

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
    const step = window.innerWidth >= 1280 ? 408 : 300;
    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="reels"
      className="w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-space-48">
        <SectionHeader
          eyebrow={content.eyebrow}
          heading={content.heading}
          eyebrowClassName="text-[12px] leading-[1.3] tracking-[1.8px] lg:text-eyebrow"
          headingClassName="text-[38px] leading-[1.1] md:text-[52px] md:leading-[58px] lg:text-h1"
          rightSlot={
            <div className="hidden md:flex items-center gap-space-12">
              <CircleIconButton
                direction="prev"
                variant="outline"
                aria-label="Previous reel"
                disabled={!canPrev}
                onClick={() => scrollByCard("prev")}
              />
              <CircleIconButton
                direction="next"
                variant="filled"
                aria-label="Next reel"
                disabled={!canNext}
                onClick={() => scrollByCard("next")}
              />
            </div>
          }
        />

        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="-mx-space-24 px-space-24 xl:mx-0 xl:px-0 flex xl:grid xl:grid-cols-4 gap-space-16 lg:gap-space-32 overflow-x-auto xl:overflow-visible no-scrollbar scroll-smooth"
        >
          {content.cards.map((card) => (
            <article
              key={card.id}
              className="group flex w-[240px] sm:w-[300px] xl:w-auto shrink-0 flex-col gap-space-16 lg:gap-space-24"
            >
              <Link
                href={card.href}
                className="relative block h-[427px] sm:h-[520px] xl:h-[668px] w-full overflow-hidden bg-surface-page-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
              >
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(max-width: 640px) 240px, (max-width: 1280px) 300px, 376px"
                  className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
                />
              </Link>
              <div className="flex flex-col gap-[6px] lg:gap-space-12">
                <h3 className="font-primary font-normal text-[22px] leading-none lg:text-h4 text-ink-primary">
                  {card.title}
                </h3>
                <p className="font-secondary font-normal text-[14px] leading-none lg:text-body-lg text-ink-secondary">
                  {card.viewsLabel}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
