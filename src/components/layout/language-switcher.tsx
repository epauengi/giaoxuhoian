"use client";

import { LOCALE_COOKIE, type Locale } from "@/lib/i18n/config";

interface LanguageSwitcherProps {
  currentLocale?: Locale;
  className?: string;
  overDark?: boolean;
  scrolled?: boolean;
}

export function LanguageSwitcher({
  currentLocale = "vi",
  className = "",
  overDark = false,
  scrolled = true,
}: LanguageSwitcherProps) {
  function selectLocale(locale: Locale) {
    if (locale === currentLocale) return;
    // eslint-disable-next-line react-hooks/immutability -- Intentional browser cookie update in click handler.
    document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${
      typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : ""
    }`;
    if (typeof location !== "undefined") {
      location.reload();
    }
  }

  const options: ReadonlyArray<readonly [Locale, string]> = [
    ["vi", "Tiếng Việt"],
    ["en", "English"],
  ];

  const isLight = !overDark || scrolled;

  return (
    <div
      role="group"
      aria-label={currentLocale === "en" ? "Language options" : "Tùy chọn ngôn ngữ"}
      className={`inline-flex shrink-0 items-center rounded-full border p-0.5 font-sans text-xs transition-[color,background-color,border-color] duration-200 ${
        isLight
          ? "border-muted bg-parish-stone/80"
          : "border-paper/25 bg-ink/35 backdrop-blur-sm"
      } ${className}`.trim()}
    >
      {options.map(([locale, label]) => {
        const isActive = currentLocale === locale;
        return (
          <button
            key={locale}
            type="button"
            lang={locale}
            aria-label={label}
            aria-pressed={isActive}
            onClick={() => selectLocale(locale)}
            className={`min-h-9 min-w-9 cursor-pointer rounded-full px-2.5 text-center font-semibold transition-[color,background-color] duration-200 ${
              isActive
                ? isLight
                  ? "bg-ink text-accent-on-ink"
                  : "bg-accent-on-ink text-ink"
                : isLight
                  ? "text-ink hover:bg-muted/60"
                  : "text-paper/85 hover:text-paper"
            }`}
          >
            {locale.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
