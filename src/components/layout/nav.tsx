"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale } from "@/lib/i18n/config";
import { isNavItemActive, stripLocale } from "@/lib/i18n/routing";
import { LanguageSwitcher } from "./language-switcher";
import { QuickFinder } from "@/components/blocks/quick-finder";

interface MastheadStrings {
  parish: string;
  diocese: string;
  demo: string;
  homeLabel: string;
  navLabel: string;
  open: string;
  close: string;
  items: ReadonlyArray<readonly [href: string, label: string]>;
}

export function Nav({
  locale,
  strings,
}: {
  locale: Locale;
  strings: MastheadStrings;
}) {
  const pathname = usePathname() || "/";
  const cleanPath = stripLocale(pathname);
  const overDark = !cleanPath.startsWith("/ui-preview");

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const useLightAssets = !overDark || (scrolled && !open);

  return (
    <header
      data-over-dark={overDark}
      data-scrolled={scrolled}
      data-menu-open={open}
      className="parish-masthead"
    >
      <div className="parish-shell parish-masthead-row flex items-center justify-between gap-2 sm:gap-3">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label={strings.homeLabel}
          className="parish-masthead-brand flex shrink-0 items-center gap-2 py-2 sm:gap-3"
        >
          <Image
            src={useLightAssets ? "/brand/nep-hien.svg" : "/brand/nep-hien-reversed.svg"}
            alt=""
            width={38}
            height={38}
            loading="eager"
            className="parish-brand-mark size-7 shrink-0 sm:size-9"
          />
          <span className="parish-brand-name whitespace-nowrap font-serif text-[1.08rem] font-semibold tracking-[-0.02em] sm:text-[1.35rem]">
            {strings.parish}
          </span>
        </Link>

        <nav aria-label={strings.navLabel} className="hidden lg:flex lg:items-center lg:gap-1">
          {strings.items.map(([href, label]) => {
            const active = isNavItemActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? (cleanPath === href ? "page" : "location") : undefined}
                className={`relative whitespace-nowrap px-3 py-2 font-sans text-sm font-medium transition-colors duration-200 ${
                  active
                    ? useLightAssets
                      ? "font-semibold text-accent"
                      : "font-semibold text-accent-on-ink"
                    : useLightAssets
                      ? "text-ink/85 hover:text-accent"
                      : "text-paper/88 hover:text-paper"
                }`}
              >
                {label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className={`absolute inset-x-3 bottom-0.5 h-[2px] rounded-full ${
                      useLightAssets ? "bg-accent" : "bg-accent-on-ink"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <QuickFinder locale={locale} overDark={overDark && !open} scrolled={scrolled && !open} />
          <LanguageSwitcher
            currentLocale={locale}
            overDark={overDark && !open}
            scrolled={scrolled && !open}
          />
          <button
            ref={menuButton}
            type="button"
            aria-controls="parish-mobile-navigation"
            aria-expanded={open}
            aria-label={open ? strings.close : strings.open}
            onClick={() => setOpen((v) => !v)}
            className={`grid size-10 cursor-pointer place-items-center rounded-full border transition-[color,background-color,border-color] duration-200 lg:hidden ${
              useLightAssets
                ? "border-muted bg-parish-stone/80 text-ink hover:border-accent"
                : "border-paper/25 bg-ink/35 text-paper hover:border-accent-on-ink"
            }`}
          >
            {open ? <X aria-hidden size={19} /> : <Menu aria-hidden size={19} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="parish-mobile-navigation"
            aria-label={strings.navLabel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="parish-masthead-drawer border-t border-paper/12 bg-ink text-paper lg:hidden"
          >
            <div className="parish-shell py-5">
              <ul className="divide-y divide-paper/12">
                {strings.items.map(([href, label], index) => {
                  const active = isNavItemActive(pathname, href);
                  return (
                    <motion.li
                      key={href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.03 }}
                    >
                      <Link
                        ref={index === 0 ? firstLink : undefined}
                        href={href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? (cleanPath === href ? "page" : "location") : undefined}
                        className={`flex min-h-12 items-center justify-between py-2.5 font-serif text-xl transition-colors ${
                          active ? "font-semibold text-accent-on-ink" : "text-paper hover:text-accent-on-ink"
                        }`}
                      >
                        {label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <p className="mt-5 border-t border-paper/12 pt-4 font-sans text-sm text-neutral-400">
                {strings.diocese} ({strings.demo})
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
