"use client";

import Image from "next/image";
import { useState } from "react";
import { CalendarIcon, ChevronDownIcon, UsersIcon } from "@/components/icons";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/Button";
import type { HeaderContent, PropertyDetailsPageContent } from "@/types/content";

interface PropertyHeroSectionProps {
  header: HeaderContent;
  hero: PropertyDetailsPageContent["hero"];
  bookingBar: PropertyDetailsPageContent["bookingBar"];
}

export function PropertyHeroSection({ header, hero, bookingBar }: PropertyHeroSectionProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(
    bookingBar.fields.find((f) => f.id === "guests")?.defaultValue ?? "2 guests"
  );
  const [availabilityNotice, setAvailabilityNotice] = useState<string | null>(null);

  const checkInField = bookingBar.fields.find((f) => f.id === "checkIn");
  const checkOutField = bookingBar.fields.find((f) => f.id === "checkOut");
  const guestsField = bookingBar.fields.find((f) => f.id === "guests");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const dates = checkIn && checkOut ? `${checkIn} to ${checkOut}` : "your selected dates";
    setAvailabilityNotice(
      `Suites are available at ${hero.propertyName} for ${guests} (${dates}). Select a room below to continue booking.`
    );
    const roomsEl = document.getElementById("rooms");
    if (roomsEl) {
      roomsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section id="property-booking" className="relative w-full bg-surface-page">
      {/* Immersive dark hero */}
      <div className="relative h-[640px] lg:h-[950px] w-full overflow-hidden bg-ink-primary flex flex-col">
        <Image
          src={hero.overlayImage.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <Image
          src={hero.primaryImage.src}
          alt={hero.primaryImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/35"
        />

        <SiteHeader content={header} />

        <div className="relative z-10 mx-auto flex flex-1 w-full max-w-canvas flex-col justify-end px-space-24 md:px-space-48 xl:px-space-160 pb-[88px] lg:pb-[180px]">
          <div className="flex max-w-[1000px] flex-col gap-space-8 lg:gap-space-12">
            <h1 className="font-primary font-light text-[32px] leading-[37px] md:text-[52px] md:leading-[58px] lg:text-[64px] lg:leading-[70px] text-ink-inverse">
              {hero.propertyName}
            </h1>
            <p className="font-secondary font-semibold text-[11px] leading-[16px] tracking-[1.4px] uppercase text-ink-inverse">
              {hero.locationLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Floating Booking Bar */}
      <div className="relative z-20 mx-auto -mt-[64px] lg:-mt-[61px] w-full max-w-canvas px-space-24 md:px-space-48 xl:px-space-160">
        <form
          onSubmit={handleSearch}
          className="flex flex-col lg:flex-row lg:items-end gap-space-16 lg:gap-space-16 border border-stroke-divider bg-surface-page p-space-16 lg:p-space-32 shadow-[0_8px_32px_rgba(26,26,26,0.06)]"
        >
          <div className="grid grid-cols-2 lg:flex lg:flex-1 gap-space-12 lg:gap-space-16">
            {/* Check-in */}
            <label className="flex flex-1 flex-col gap-space-8">
              <span className="font-secondary font-semibold text-[12px] tracking-[1.2px] uppercase text-ink-primary">
                {checkInField?.label ?? "Check-in"}
              </span>
              <div className="relative flex h-[48px] items-center gap-space-8 bg-surface-field px-space-14">
                <CalendarIcon className="h-[18px] w-[18px] shrink-0 text-ink-secondary" />
                <input
                  type="date"
                  aria-label={checkInField?.label ?? "Check-in date"}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent font-secondary text-[14px] lg:text-body-sm text-ink-primary placeholder:text-ink-secondary focus:outline-none"
                />
              </div>
            </label>

            {/* Check-out */}
            <label className="flex flex-1 flex-col gap-space-8">
              <span className="font-secondary font-semibold text-[12px] tracking-[1.2px] uppercase text-ink-primary">
                {checkOutField?.label ?? "Check-out"}
              </span>
              <div className="relative flex h-[48px] items-center gap-space-8 bg-surface-field px-space-14">
                <CalendarIcon className="h-[18px] w-[18px] shrink-0 text-ink-secondary" />
                <input
                  type="date"
                  aria-label={checkOutField?.label ?? "Check-out date"}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent font-secondary text-[14px] lg:text-body-sm text-ink-primary placeholder:text-ink-secondary focus:outline-none"
                />
              </div>
            </label>
          </div>

          {/* Guests */}
          <label className="flex flex-1 flex-col gap-space-8">
            <span className="font-secondary font-semibold text-[12px] tracking-[1.2px] uppercase text-ink-primary">
              {guestsField?.label ?? "Guests"}
            </span>
            <div className="relative flex h-[48px] items-center gap-space-8 bg-surface-field px-space-14">
              <UsersIcon className="h-[18px] w-[18px] shrink-0 text-ink-secondary" />
              <select
                aria-label={guestsField?.label ?? "Guests"}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full appearance-none bg-transparent pr-space-24 font-secondary text-[14px] lg:text-body-sm text-ink-primary focus:outline-none"
              >
                {(guestsField?.options ?? ["1 guest", "2 guests", "3 guests", "4 guests"]).map(
                  (opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  )
                )}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-space-14 h-[16px] w-[16px] text-ink-secondary" />
            </div>
          </label>

          <Button type="submit" variant="primary" className="w-full lg:w-[120px] shrink-0">
            {bookingBar.submitLabel}
          </Button>
        </form>

        {availabilityNotice && (
          <p role="status" className="mt-space-12 font-secondary text-[14px] text-ink-accent">
            {availabilityNotice}
          </p>
        )}
      </div>
    </section>
  );
}
