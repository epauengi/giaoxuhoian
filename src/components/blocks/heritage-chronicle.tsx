"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

export interface TimelineEntry {
  nam: string;
  suKien: string;
}

interface HeritageChronicleProps {
  locale: Locale;
  title: string;
  lead: string;
  entries: TimelineEntry[];
  historyHref?: string;
  historyLabel?: string;
  sourceNote: string;
  layoutId?: string;
}

export function HeritageChronicle({
  locale,
  title,
  lead,
  entries,
  historyHref,
  historyLabel,
  sourceNote,
  layoutId = "heritage-active-rail",
}: HeritageChronicleProps) {
  const isEn = locale === "en";
  const [activeIndex, setActiveIndex] = useState(0);
  const active = entries[activeIndex] ?? entries[0];

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + entries.length) % entries.length);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % entries.length);
  }

  return (
    <section
      aria-labelledby="heritage-chronicle-heading"
      className="relative isolate overflow-hidden bg-ink py-16 text-paper sm:py-24"
    >
      {/* Subtle twilight glow behind monumental year */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[32rem] rounded-full bg-accent/35 blur-3xl"
      />

      <div className="parish-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              id="heritage-chronicle-heading"
              className="font-serif text-[length:var(--text-section)] font-medium leading-[1.15] tracking-[-0.025em] text-paper"
            >
              {title}
            </h2>
            <p className="mt-3 font-body text-[length:var(--text-body)] leading-relaxed text-paper/80">
              {lead}
            </p>
          </div>
          {historyHref && historyLabel && (
            <Link
              href={historyHref}
              className="inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-accent-on-ink underline-offset-4 transition-colors hover:text-paper hover:underline"
            >
              <span>{historyLabel}</span>
              <ArrowRight aria-hidden size={16} />
            </Link>
          )}
        </div>

        {/* Interactive horizontal year rail */}
        <div
          role="tablist"
          aria-label={isEn ? "Historical milestones" : "Các mốc lịch sử"}
          className="mt-10 flex items-center gap-1 overflow-x-auto border-b border-paper/15 pb-px"
        >
          {entries.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.nam}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`chronicle-panel-${idx}`}
                id={`chronicle-tab-${idx}`}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    goNext();
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    goPrev();
                  }
                }}
                className={`relative shrink-0 cursor-pointer px-4 py-3.5 font-serif text-lg tabular-nums transition-colors duration-200 sm:px-5 sm:text-xl ${
                  isSelected
                    ? "font-semibold text-accent-on-ink"
                    : "text-paper/65 hover:text-paper"
                }`}
              >
                {item.nam}
                {isSelected && (
                  <motion.span
                    layoutId={layoutId}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-2 bottom-0 h-[3px] rounded-full bg-accent-on-ink"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active milestone display */}
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)_auto] lg:gap-12">
          <div className="min-h-[5.5rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={`year-${active.nam}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[clamp(3rem,6.5vw,5.25rem)] font-medium leading-none tracking-[-0.03em] text-accent-on-ink tabular-nums"
              >
                {active.nam}
              </motion.p>
            </AnimatePresence>
          </div>

          <div
            id={`chronicle-panel-${activeIndex}`}
            role="tabpanel"
            aria-labelledby={`chronicle-tab-${activeIndex}`}
            className="min-h-[5.5rem]"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={`event-${active.nam}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[58ch] font-body text-[length:var(--text-body)] leading-relaxed text-paper/90"
              >
                {active.suKien}
              </motion.p>
            </AnimatePresence>
            <p className="mt-4 font-sans text-xs text-neutral-400">{sourceNote}</p>
          </div>

          <div className="flex items-center gap-2 lg:flex-col">
            <button
              type="button"
              onClick={goPrev}
              aria-label={isEn ? "Previous milestone" : "Mốc trước"}
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-paper/20 text-paper transition-colors hover:border-accent-on-ink hover:text-accent-on-ink"
            >
              <ArrowLeft aria-hidden size={18} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={isEn ? "Next milestone" : "Mốc kế tiếp"}
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-paper/20 text-paper transition-colors hover:border-accent-on-ink hover:text-accent-on-ink"
            >
              <ArrowRight aria-hidden size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
