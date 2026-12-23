"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { CalendarIcon, ChevronDownIcon, MapPinIcon, UsersIcon } from "@/components/icons";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/Button";
import type { HeaderContent, HeroContent } from "@/types/content";

interface HeroSectionProps {
  header: HeaderContent;
  hero: HeroContent;
}

export function HeroSection({ header, hero }: HeroSectionProps) {
  const defaultDest =
    hero.bookingSearch.fields.find((f) => f.id === "destination")?.defaultValue ?? "Goa";
  const defaultGuests =
    hero.bookingSearch.fields.find((f) => f.id === "guests")?.defaultValue ?? "2 guests";
  const [destination, setDestination] = useState(defaultDest);
  const [property, setProperty] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(defaultGuests);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [searchFeedback, setSearchFeedback] = useState<string | null>(null);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const summaryParts = [
      destination,
      property || "All properties",
      checkIn && checkOut ? `${checkIn} → ${checkOut}` : "Flexible dates",
      guests,
    ];
    setSearchFeedback(`Availability request prepared for ${summaryParts.join(" · ")}.`);
  }

  const destOptions = hero.bookingSearch.fields.find((f) => f.id === "destination")?.options ?? [];
  const propOptions = hero.bookingSearch.fields.find((f) => f.id === "property")?.options ?? [];
  const guestOptions = hero.bookingSearch.fields.find((f) => f.id === "guests")?.options ?? [];

  return (
    <section aria-label="Hero and booking search" className="relative w-full bg-surface-page">
      {/* Hero viewport: 640px mobile (647:9818) / 908px desktop (647:8931) */}
      <div className="relative w-full h-[640px] md:h-[760px] lg:h-[908px] bg-black overflow-hidden flex flex-col justify-between">
        <Image
          src={hero.backgroundImage.src}
          alt={hero.backgroundImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <Image
          src={hero.overlayImage.src}
          alt={hero.overlayImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* Mobile readability gradient (647:9820) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.18) 0%, rgba(0, 0, 0, 0.25) 45%, rgba(0, 0, 0, 0.62) 100%)",
          }}
        />
        {/* Subtle bottom contrast gradient on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 h-[320px] bg-gradient-to-t from-black/30 to-transparent"
        />

        <SiteHeader content={header} />

        {/* Hero introduction: pb-[204px] mobile (647:9818) / pb-[139px] desktop (647:8931) */}
        <div className="relative z-10 mx-auto w-full max-w-canvas px-space-24 md:px-space-48 xl:px-space-160 pb-[204px] lg:pb-[139px]">
          <h1 className="max-w-[1000px] font-primary font-light text-[38px] leading-[1.06] md:text-[56px] md:leading-[62px] lg:text-h1 text-ink-inverse">
            {hero.titleLines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </h1>
        </div>
      </div>

      {/* Overlapping Booking Search Bar: -180px mobile (647:9817) / -95px desktop (647:8936) */}
      <div
        id="booking-search"
        className="relative z-20 mx-auto w-full max-w-canvas px-space-24 md:px-space-48 xl:px-space-160 -mt-[180px] lg:-mt-[95px]"
      >
        <form
          onSubmit={handleSearch}
          className="w-full bg-surface-page border border-[#e2e2e2] lg:border-stroke-subtle p-space-16 md:p-space-24 lg:p-space-32 grid grid-cols-2 gap-x-space-12 gap-y-space-24 lg:flex lg:flex-row lg:items-end lg:gap-space-16"
        >
          {/* Destination / City */}
          <div className="flex flex-1 flex-col gap-space-8 min-w-0">
            <label
              htmlFor="booking-destination"
              className={`font-secondary font-semibold text-field uppercase transition-colors ${
                activeField === "destination" ? "text-ink-primary" : "text-ink-label"
              }`}
            >
              Destination / City
            </label>
            <div
              className={`relative flex h-[48px] items-center gap-space-12 px-space-16 py-space-12 transition-colors ${
                activeField === "destination"
                  ? "bg-surface-page border-b-2 border-stroke-action-primary"
                  : "bg-surface-input border-b-2 border-transparent"
              }`}
            >
              <MapPinIcon className="shrink-0 text-icon-strong" />
              <select
                id="booking-destination"
                value={destination}
                onFocus={() => setActiveField("destination")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full appearance-none bg-transparent font-secondary font-normal text-input text-ink-primary focus:outline-none cursor-pointer pr-space-20"
              >
                {destOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDownIcon
                size={16}
                className="pointer-events-none absolute right-space-16 text-icon-default"
              />
            </div>
          </div>

          {/* Property */}
          <div className="flex flex-1 flex-col gap-space-8 min-w-0">
            <label
              htmlFor="booking-property"
              className={`font-secondary font-semibold text-field uppercase transition-colors ${
                activeField === "property" ? "text-ink-primary" : "text-ink-label"
              }`}
            >
              Property
            </label>
            <div
              className={`relative flex h-[48px] items-center gap-space-12 px-space-16 py-space-12 transition-colors ${
                activeField === "property"
                  ? "bg-surface-page border-b-2 border-stroke-action-primary"
                  : "bg-surface-input border-b-2 border-transparent"
              }`}
            >
              <MapPinIcon
                className={`shrink-0 ${property ? "text-icon-strong" : "text-icon-default"}`}
              />
              <select
                id="booking-property"
                value={property}
                onFocus={() => setActiveField("property")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setProperty(e.target.value)}
                className={`w-full appearance-none bg-transparent font-secondary font-normal text-input focus:outline-none cursor-pointer ${
                  property ? "text-ink-primary" : "text-ink-placeholder"
                }`}
              >
                <option value="">Properties</option>
                {propOptions.map((opt) => (
                  <option key={opt} value={opt} className="text-ink-primary">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Check-in */}
          <div className="flex flex-1 flex-col gap-space-8 min-w-0">
            <label
              htmlFor="booking-checkin"
              className={`font-secondary font-semibold text-field uppercase transition-colors ${
                activeField === "checkIn" ? "text-ink-primary" : "text-ink-label"
              }`}
            >
              Check-in
            </label>
            <div
              className={`relative flex h-[48px] items-center gap-space-12 px-space-16 py-space-12 transition-colors ${
                activeField === "checkIn"
                  ? "bg-surface-page border-b-2 border-stroke-action-primary"
                  : "bg-surface-input border-b-2 border-transparent"
              }`}
            >
              <CalendarIcon
                className={`shrink-0 ${checkIn ? "text-icon-strong" : "text-icon-default"}`}
              />
              <input
                id="booking-checkin"
                type={checkIn || activeField === "checkIn" ? "date" : "text"}
                value={checkIn}
                placeholder="Add date"
                onFocus={() => setActiveField("checkIn")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setCheckIn(e.target.value)}
                className={`w-full bg-transparent font-secondary font-normal text-input focus:outline-none ${
                  checkIn
                    ? "text-ink-primary"
                    : "text-ink-placeholder placeholder:text-ink-placeholder"
                }`}
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="flex flex-1 flex-col gap-space-8 min-w-0">
            <label
              htmlFor="booking-checkout"
              className={`font-secondary font-semibold text-field uppercase transition-colors ${
                activeField === "checkOut" ? "text-ink-primary" : "text-ink-label"
              }`}
            >
              Check-out
            </label>
            <div
              className={`relative flex h-[48px] items-center gap-space-12 px-space-16 py-space-12 transition-colors ${
                activeField === "checkOut"
                  ? "bg-surface-page border-b-2 border-stroke-action-primary"
                  : "bg-surface-input border-b-2 border-transparent"
              }`}
            >
              <CalendarIcon
                className={`shrink-0 ${checkOut ? "text-icon-strong" : "text-icon-default"}`}
              />
              <input
                id="booking-checkout"
                type={checkOut || activeField === "checkOut" ? "date" : "text"}
                value={checkOut}
                placeholder="Add date"
                min={checkIn || undefined}
                onFocus={() => setActiveField("checkOut")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setCheckOut(e.target.value)}
                className={`w-full bg-transparent font-secondary font-normal text-input focus:outline-none ${
                  checkOut
                    ? "text-ink-primary"
                    : "text-ink-placeholder placeholder:text-ink-placeholder"
                }`}
              />
            </div>
          </div>

          {/* Guests (full-width on mobile 2-col grid per 647:9883) */}
          <div className="col-span-2 flex flex-1 flex-col gap-space-8 min-w-0">
            <label
              htmlFor="booking-guests"
              className={`font-secondary font-semibold text-field uppercase transition-colors ${
                activeField === "guests" ? "text-ink-primary" : "text-ink-label"
              }`}
            >
              Guests
            </label>
            <div
              className={`relative flex h-[48px] items-center gap-space-12 px-space-16 py-space-12 transition-colors ${
                activeField === "guests"
                  ? "bg-surface-page border-b-2 border-stroke-action-primary"
                  : "bg-surface-input border-b-2 border-transparent"
              }`}
            >
              <UsersIcon className="shrink-0 text-icon-default" />
              <select
                id="booking-guests"
                value={guests}
                onFocus={() => setActiveField("guests")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full appearance-none bg-transparent font-secondary font-normal text-input text-ink-placeholder focus:text-ink-primary focus:outline-none cursor-pointer pr-space-20"
              >
                {guestOptions.map((opt) => (
                  <option key={opt} value={opt} className="text-ink-primary">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDownIcon
                size={16}
                className="pointer-events-none absolute right-space-16 text-icon-default"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="col-span-2 w-full lg:w-[120px] shrink-0"
          >
            {hero.bookingSearch.submitLabel}
          </Button>
        </form>

        {searchFeedback && (
          <div
            role="status"
            aria-live="polite"
            className="mt-space-12 flex items-center justify-between bg-surface-page-warm border border-stroke-subtle px-space-20 py-space-12 font-secondary text-body-sm text-ink-primary"
          >
            <span>{searchFeedback}</span>
            <button
              type="button"
              onClick={() => setSearchFeedback(null)}
              className="ml-space-16 font-semibold text-ink-accent hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
