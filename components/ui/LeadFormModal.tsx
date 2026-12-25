"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChevronDownIcon, CloseIcon } from "@/components/icons";
import type { LeadModalContent } from "@/types/content";

interface LeadFormModalProps {
  open: boolean;
  onClose: () => void;
  content?: LeadModalContent;
  fallbackImage?: string;
}

const DEFAULT_GUEST_OPTIONS = [
  "1 Guest",
  "2 Guests",
  "3 Guests",
  "4 Guests",
  "5 Guests",
  "6+ Guests",
];

type FormErrors = {
  name?: string;
  phone?: string;
  city?: string;
  guests?: string;
  submit?: string;
};

export function LeadFormModal({
  open,
  onClose,
  content,
  fallbackImage = "/assets/cta/your-next-miros.jpg",
}: LeadFormModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [guests, setGuests] = useState("");
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const guestsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (guestsOpen) {
          setGuestsOpen(false);
        } else {
          onClose();
        }
      }
    }
    function handleOutside(e: MouseEvent) {
      if (guestsRef.current && !guestsRef.current.contains(e.target as Node)) {
        setGuestsOpen(false);
      }
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleOutside);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [open, guestsOpen, onClose]);

  if (!open) return null;

  const eyebrow = content?.eyebrow || "EXCLUSIVE OFFERS";
  const heading =
    content?.heading || "Elevate your Goa getaway with exclusive offers at Miros Goa.";
  const description =
    content?.description ||
    "Fill in the details to unlock exclusive offers, a discount of up to 35% and indulgent experiences.";
  const submitLabel = content?.submitLabel || "Submit";
  const disclaimer =
    content?.disclaimer ||
    "By submitting, you agree to be contacted by MIROS Hospitality about your enquiry.";
  const guestOptions =
    content?.guestOptions && content.guestOptions.length > 0
      ? content.guestOptions
      : DEFAULT_GUEST_OPTIONS;
  const imageSrc = content?.image?.src || fallbackImage;
  const imageAlt = content?.image?.alt || "MIROS Hospitality getaway";
  const nameLabel = content?.nameLabel || "Name *";
  const namePlaceholder = content?.namePlaceholder || "Enter your full name";
  const phoneLabel = content?.phoneLabel || "Phone *";
  const phonePlaceholder = content?.phonePlaceholder || "Enter phone number";
  const cityLabel = content?.cityLabel || "City *";
  const cityPlaceholder = content?.cityPlaceholder || "Enter your city";
  const guestsLabel = content?.guestsLabel || "No. of Guests *";
  const guestsPlaceholder = content?.guestsPlaceholder || "Select number of guests";

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = "Please enter your name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (!phone.trim()) {
      next.phone = "Please enter your phone number.";
    } else if (digits.length !== 10) {
      next.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!city.trim()) {
      next.city = "Please enter your city.";
    }
    if (!guests.trim()) {
      next.guests = "Please select number of guests.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const trimmedName = name.trim();
      const trimmedPhone = phone.trim();
      const trimmedCity = city.trim();
      const message = `City: ${trimmedCity} | Guests: ${guests}`;

      // 1) Save to Strapi CMS (Contact Inquiry)
      const apiBase = process.env.NEXT_PUBLIC_CMS_API_URL?.replace(/\/$/, "");
      if (apiBase) {
        const res = await fetch(`${apiBase}/contact-inquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: trimmedName,
            email: "lead-modal@miroshospitality.com",
            phone: trimmedPhone,
            subject: "Home CTA Lead Enquiry",
            message,
          }),
        });
        if (!res.ok) {
          throw new Error("Failed to submit enquiry");
        }
      }

      // 2) Save to Google Sheet (same endpoint used by Contact / Circle forms)
      fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "home-lead-modal",
          name: trimmedName,
          phone: trimmedPhone,
          city: trimmedCity,
          guests,
          subject: "Home CTA Lead Enquiry",
          message,
        }),
      }).catch(() => {});

      setSubmitted(true);
      setName("");
      setPhone("");
      setCity("");
      setGuests("");
    } catch {
      setErrors({ submit: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = (hasError: boolean) =>
    `h-[44px] w-full bg-surface-page px-3.5 font-secondary text-[14px] text-ink-primary placeholder:text-ink-placeholder transition-colors focus:outline-none ${
      hasError
        ? "border border-[#e5322d] focus:border-[#e5322d]"
        : "border border-transparent focus:border-stroke-action-primary"
    }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={heading}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-[920px] grid-cols-1 md:grid-cols-[380px_1fr] overflow-hidden bg-surface-brand-subtle shadow-2xl max-h-[92vh]"
      >
        {/* Left image */}
        <div className="relative hidden md:block min-h-[540px] w-full bg-surface-inverse">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="380px"
            className="object-cover"
          />
        </div>

        {/* Right form panel */}
        <div className="relative flex flex-col justify-center overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center text-ink-primary hover:opacity-70 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
          >
            <CloseIcon size={20} />
          </button>

          <div className="flex flex-col gap-3 pr-6">
            <p className="font-secondary font-semibold text-[11px] leading-[16px] tracking-[1.8px] uppercase text-ink-accent">
              {eyebrow}
            </p>
            <h2 className="font-primary font-light text-[28px] leading-[1.15] sm:text-[34px] text-ink-primary">
              {heading}
            </h2>
            <p className="font-secondary font-normal text-[14px] leading-[1.55] text-ink-secondary">
              {description}
            </p>
          </div>

          {submitted ? (
            <div className="mt-8 bg-surface-page px-6 py-6 text-center">
              <p className="font-primary text-[22px] text-ink-primary">
                Thank you for your enquiry!
              </p>
              <p className="mt-2 font-secondary text-[14px] text-ink-secondary">
                Our team will get in touch with you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="mt-5 inline-flex h-[44px] items-center justify-center bg-surface-action-primary px-8 font-secondary font-medium text-[14px] text-ink-on-primary transition-colors hover:bg-surface-action-primary-hover cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="lead-name"
                    className="font-secondary font-semibold text-[10px] tracking-[1.4px] uppercase text-ink-label"
                  >
                    {nameLabel}
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value.replace(/[^a-zA-Z\s]/g, ""));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={namePlaceholder}
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p role="alert" className="font-secondary text-[12px] text-[#e5322d]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="lead-phone"
                    className="font-secondary font-semibold text-[10px] tracking-[1.4px] uppercase text-ink-label"
                  >
                    {phoneLabel}
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder={phonePlaceholder}
                    className={inputClass(Boolean(errors.phone))}
                  />
                  {errors.phone && (
                    <p role="alert" className="font-secondary text-[12px] text-[#e5322d]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* City */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="lead-city"
                    className="font-secondary font-semibold text-[10px] tracking-[1.4px] uppercase text-ink-label"
                  >
                    {cityLabel}
                  </label>
                  <input
                    id="lead-city"
                    type="text"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value.replace(/[^a-zA-Z]/g, ""));
                      if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                    }}
                    placeholder={cityPlaceholder}
                    className={inputClass(Boolean(errors.city))}
                  />
                  {errors.city && (
                    <p role="alert" className="font-secondary text-[12px] text-[#e5322d]">
                      {errors.city}
                    </p>
                  )}
                </div>

                {/* Custom Styled Guests Dropdown */}
                <div ref={guestsRef} className="relative flex flex-col gap-1.5">
                  <label
                    htmlFor="lead-guests"
                    className="font-secondary font-semibold text-[10px] tracking-[1.4px] uppercase text-ink-label"
                  >
                    {guestsLabel}
                  </label>
                  <button
                    id="lead-guests"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={guestsOpen}
                    onClick={() => setGuestsOpen((prev) => !prev)}
                    className={`flex h-[44px] w-full items-center justify-between bg-surface-page px-3.5 text-left font-secondary text-[14px] transition-colors cursor-pointer focus:outline-none ${
                      errors.guests
                        ? "border border-[#e5322d]"
                        : guestsOpen
                        ? "border border-stroke-action-primary"
                        : "border border-transparent"
                    }`}
                  >
                    <span className={guests ? "text-ink-primary" : "text-ink-placeholder"}>
                      {guests || guestsPlaceholder}
                    </span>
                    <ChevronDownIcon
                      size={16}
                      className={`shrink-0 text-icon-default transition-transform duration-200 ${
                        guestsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {guestsOpen && (
                    <ul
                      role="listbox"
                      aria-label="No. of Guests"
                      className="absolute left-0 right-0 top-[calc(100%+4px)] z-50 max-h-[190px] overflow-y-auto border border-stroke-subtle bg-surface-page py-1 shadow-lg"
                    >
                      {guestOptions.map((opt) => {
                        const isSelected = guests === opt;
                        return (
                          <li key={opt} role="option" aria-selected={isSelected}>
                            <button
                              type="button"
                              onClick={() => {
                                setGuests(opt);
                                setGuestsOpen(false);
                                if (errors.guests) {
                                  setErrors((prev) => ({ ...prev, guests: undefined }));
                                }
                              }}
                              className={`flex w-full items-center px-3.5 py-2 text-left font-secondary text-[14px] transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-surface-brand-subtle font-medium text-ink-primary"
                                  : "text-ink-secondary hover:bg-surface-input hover:text-ink-primary"
                              }`}
                            >
                              {opt}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {errors.guests && (
                    <p role="alert" className="font-secondary text-[12px] text-[#e5322d]">
                      {errors.guests}
                    </p>
                  )}
                </div>
              </div>

              {errors.submit && (
                <p role="alert" className="font-secondary text-[13px] text-[#e5322d]">
                  {errors.submit}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex h-[46px] w-full items-center justify-center bg-surface-action-primary font-secondary font-medium text-[15px] text-ink-on-primary transition-colors hover:bg-surface-action-primary-hover disabled:opacity-60 cursor-pointer"
              >
                {submitting ? "Submitting..." : submitLabel}
              </button>

              <p className="text-center font-secondary text-[11px] leading-[16px] text-ink-secondary">
                {disclaimer}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
