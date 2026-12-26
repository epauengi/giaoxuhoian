"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

interface PrayerItem {
  ten: string;
  loai: string;
}

export function PrayerDirectory({
  items,
  allLabel,
  filterAriaLabel,
}: {
  items: PrayerItem[];
  allLabel: string;
  filterAriaLabel: string;
}) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.loai)));
    return [allLabel, ...unique];
  }, [items, allLabel]);

  const [selected, setSelected] = useState(allLabel);

  const visible = useMemo(() => {
    if (selected === allLabel) return items;
    return items.filter((item) => item.loai === selected);
  }, [items, selected, allLabel]);

  return (
    <div>
      <div
        role="tablist"
        aria-label={filterAriaLabel}
        className="mb-7 flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const isActive = cat === selected;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(cat)}
              className={`relative min-h-10 cursor-pointer rounded-full border px-4 font-sans text-sm font-semibold transition-[color,background-color,border-color] duration-200 ${
                isActive
                  ? "border-ink text-accent-on-ink"
                  : "border-muted bg-white text-ink hover:border-accent hover:text-accent"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="prayer-filter-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-ink"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((k) => (
          <div
            key={k.ten}
            className="rounded-2xl border border-muted bg-white p-5 transition-colors hover:border-accent/60"
          >
            <p className="font-serif text-lg font-medium text-ink">{k.ten}</p>
            <p className="mt-1.5 font-sans text-sm text-accent">{k.loai}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
