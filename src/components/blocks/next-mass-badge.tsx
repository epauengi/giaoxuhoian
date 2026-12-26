"use client";

import { useEffect, useState } from "react";
import { getNextMass, type NextMassResult } from "@/lib/data/gio-le";
import { translate } from "@/lib/i18n/content";
import type { Locale } from "@/lib/i18n/config";

export function NextMassBadge({
  fallbackDate,
  locale = "vi",
  className,
  showReference = false,
  variant = "light",
}: {
  fallbackDate: string;
  locale?: Locale;
  className?: string;
  showReference?: boolean;
  variant?: "dark" | "light";
}) {
  const [nextMass, setNextMass] = useState<NextMassResult | null>(null);

  useEffect(() => {
    const update = () => setNextMass(getNextMass(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  const current = nextMass ?? getNextMass(new Date(fallbackDate));
  const isEn = locale === "en";
  const hours = Math.floor(current.diffMinutes / 60);
  const minutes = current.diffMinutes % 60;
  const countdown = isEn
    ? `in ${hours ? `${hours} hr` : ""}${hours && minutes ? " " : ""}${minutes ? `${minutes} min` : ""}`
    : `${hours ? `${hours} giờ` : ""}${hours && minutes ? " " : ""}${minutes ? `${minutes} phút` : ""} nữa`;

  const isDark = variant === "dark";

  return (
    <div
      className={
        className ??
        (isDark
          ? "text-paper"
          : "rounded-2xl border border-muted bg-white p-5 text-ink")
      }
    >
      <p
        className={`next-mass-label flex items-center gap-2 font-sans text-sm font-medium ${
          isDark ? "text-paper/80" : "text-neutral-600"
        }`}
      >
        <span
          aria-hidden="true"
          className={`size-2 shrink-0 rounded-full ${isDark ? "bg-seal" : "bg-accent"}`}
        />
        <span>{isEn ? "Next scheduled Mass" : "Lễ kế tiếp theo lịch"}</span>
      </p>

      <div className="next-mass-line mt-1.5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
        <time
          dateTime={current.time}
          className={`next-mass-time font-serif font-medium leading-none tracking-[-0.03em] tabular-nums ${
            isDark
              ? "text-[clamp(2.65rem,4vw,3.35rem)] text-accent-on-ink"
              : "text-4xl text-accent"
          }`}
        >
          {current.time}
        </time>
        <div className="space-y-0.5 font-sans text-sm">
          <p className={isDark ? "font-semibold text-paper" : "font-semibold text-ink"}>
            {translate(locale, current.dayLabel)} ({countdown})
          </p>
          <p className={isDark ? "text-paper/75" : "text-neutral-600"}>
            {current.note
              ? `${translate(locale, current.note)}, ${isEn ? "Hoi An time" : "giờ Hội An"}`
              : isEn
                ? "Hoi An time"
                : "Giờ Hội An"}
          </p>
        </div>
      </div>

      {showReference && (
        <p
          className={`mt-3 font-sans text-xs ${
            isDark ? "text-paper/70" : "text-neutral-600"
          }`}
        >
          {isEn ? "Reference schedule" : "Lịch tham khảo"}
        </p>
      )}
    </div>
  );
}
