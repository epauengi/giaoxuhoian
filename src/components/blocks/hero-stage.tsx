"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Cross, MapPin } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { GioLe } from "@/lib/data/gio-le";
import { NextMassBadge } from "./next-mass-badge";

interface HeroStageProps {
  locale: Locale;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  directionsLabel: string;
  directionsHref: string;
  emergencyLabel: string;
  emergencyHref: string;
  updatedLabel: string;
  fallbackDate: string;
  masses: GioLe[];
  imageAlt: string;
}

export function HeroStage({
  locale,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  directionsLabel,
  directionsHref,
  emergencyLabel,
  emergencyHref,
  updatedLabel,
  fallbackDate,
  masses,
  imageAlt,
}: HeroStageProps) {
  const isEn = locale === "en";
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  // Default to today's schedule tab (0 = weekday, 1 = Saturday, 2 = Sunday)
  const initialIndex = (() => {
    const hoiAnDay = new Date(new Date(fallbackDate).getTime() + 7 * 3600_000).getUTCDay();
    if (hoiAnDay === 0) return Math.min(2, masses.length - 1);
    if (hoiAnDay === 6) return Math.min(1, masses.length - 1);
    return 0;
  })();

  const [selectedDay, setSelectedDay] = useState(initialIndex);
  const activeEntry = masses[selectedDay] ?? masses[0];

  const shortTabLabels = isEn
    ? ["Weekdays", "Saturday", "Sunday"]
    : ["Ngày thường", "Thứ Bảy", "Chúa nhật"];

  return (
    <section
      ref={heroRef}
      aria-labelledby="home-title"
      className="hero-stage relative isolate overflow-hidden bg-ink text-paper"
    >
      {/* Full-bleed twilight architectural photograph with scroll-linked depth */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        aria-hidden="true"
        className="hero-media pointer-events-none absolute inset-0 -z-20 will-change-transform"
      >
        <Image
          src="/nha-tho-hoi-an.webp"
          alt={imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="hero-photo object-cover"
        />
      </motion.div>

      {/* Directional dusk scrims leaving the white bell tower & doors clear */}
      <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 -z-10" />

      <div className="parish-shell hero-inner relative flex flex-col justify-end">
        <div className="hero-grid">
          {/* Monumental headline anchored at lower-left horizon */}
          <motion.div
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="hero-copy"
          >
            <h1 id="home-title" className="hero-title">
              {title}
            </h1>
            <p className="hero-subtitle">{subtitle}</p>
            <div className="mt-6">
              <Link
                href={ctaHref}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent-on-ink px-6 font-sans text-sm font-semibold text-ink transition-[color,background-color,transform] duration-200 hover:bg-paper active:translate-y-px"
              >
                <span>{ctaLabel}</span>
                <ArrowRight aria-hidden size={17} strokeWidth={2} />
              </Link>
            </div>
          </motion.div>

          {/* Horizon-anchored live Mass Sanctuary Dock */}
          <motion.aside
            id="gio-le"
            tabIndex={-1}
            aria-label={isEn ? "Mass schedule" : "Giờ Thánh lễ"}
            initial={{ y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.72, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="hero-mass-dock"
          >
            <NextMassBadge fallbackDate={fallbackDate} locale={locale} variant="dark" />

            {/* Connected segmented control for day schedule */}
            <div
              role="tablist"
              aria-label={isEn ? "Filter Mass times by day" : "Xem giờ lễ theo ngày"}
              className="mt-5 grid grid-cols-3 rounded-full border border-paper/15 bg-ink/55 p-1"
            >
              {masses.map((entry, idx) => {
                const isSelected = idx === selectedDay;
                return (
                  <button
                    key={entry.ngay}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`mass-panel-${idx}`}
                    id={`mass-tab-${idx}`}
                    onClick={() => setSelectedDay(idx)}
                    className={`relative min-h-9 cursor-pointer rounded-full px-2 font-sans text-xs font-semibold transition-colors duration-200 sm:text-[0.8125rem] ${
                      isSelected ? "text-ink" : "text-paper/80 hover:text-paper"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hero-mass-day-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-accent-on-ink"
                      />
                    )}
                    <span className="relative z-10">{shortTabLabels[idx] ?? entry.ngay}</span>
                  </button>
                );
              })}
            </div>

            {/* Crossfading schedule times */}
            <div className="mt-4 min-h-[4.75rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDay}
                  id={`mass-panel-${selectedDay}`}
                  role="tabpanel"
                  aria-labelledby={`mass-tab-${selectedDay}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap gap-2">
                    {activeEntry.gio.map((hour) => {
                      const isEnglishSlot = selectedDay === 2 && hour === "16:00";
                      return (
                        <span
                          key={hour}
                          className={`inline-flex items-baseline gap-1.5 rounded-lg px-3 py-1.5 font-sans tabular-nums ${
                            isEnglishSlot
                              ? "border border-accent-on-ink/50 bg-accent-on-ink/15 text-accent-on-ink"
                              : "bg-paper/10 text-paper"
                          }`}
                        >
                          <time dateTime={hour} className="text-base font-semibold">
                            {hour}
                          </time>
                          {isEnglishSlot && (
                            <span className="text-xs font-medium text-accent-on-ink">
                              EN
                            </span>
                          )}
                        </span>
                      );
                    })}
                  </div>
                  {activeEntry.ghiChu && (
                    <p className="mt-2.5 font-sans text-sm leading-relaxed text-paper/75">
                      {activeEntry.ghiChu}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Honest reference disclaimer + essential quick links */}
            <div className="mt-4 border-t border-paper/15 pt-3.5">
              <p className="font-sans text-xs leading-relaxed text-paper/70">{updatedLabel}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1">
                <Link
                  href={directionsHref}
                  className="inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-semibold text-paper transition-colors hover:text-accent-on-ink"
                >
                  <MapPin aria-hidden size={15} className="text-accent-on-ink" />
                  <span>{directionsLabel}</span>
                </Link>
                <Link
                  href={emergencyHref}
                  className="inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-semibold text-paper transition-colors hover:text-accent-on-ink"
                >
                  <Cross aria-hidden size={15} className="text-accent-on-ink" />
                  <span>{emergencyLabel}</span>
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
