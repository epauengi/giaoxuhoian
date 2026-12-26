import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BaiViet } from "@/lib/article-types";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { formatDate } from "@/lib/article-types";

export function ArticleCard({
  bai,
  href,
  featured = false,
  locale = "vi",
}: {
  bai: BaiViet;
  href: string;
  featured?: boolean;
  locale?: Locale;
}) {
  const category = getDictionary(locale).category;
  const catLabel = Object.hasOwn(category, bai.category)
    ? category[bai.category as keyof typeof category]
    : bai.category;
  const isNotice = bai.category === "thong-bao";

  return (
    <article className={featured ? "parish-story parish-story-featured" : "parish-story"}>
      <Link
        href={href}
        className={`group block transition-[background-color,border-color] duration-200 hover:bg-parish-stone/65 focus-visible:outline-offset-2 ${
          featured ? "p-6 sm:p-7" : "px-2 py-5 sm:px-3"
        }`}
      >
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span
            className={`font-sans text-sm font-semibold ${
              isNotice ? "text-seal" : "text-accent"
            }`}
          >
            {catLabel}
          </span>
          <time
            dateTime={bai.date}
            className="font-sans text-sm tabular-nums text-neutral-600"
          >
            {formatDate(bai.date, locale)}
          </time>
        </div>
        <h3
          className={`text-balance font-serif font-medium leading-snug tracking-tight text-ink transition-colors duration-200 group-hover:text-accent ${
            featured ? "text-[clamp(1.5rem,2.4vw,1.95rem)]" : "text-[1.3rem]"
          }`}
        >
          {bai.title}
        </h3>
        <p className="mt-2 max-w-[65ch] font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
          {bai.summary}
        </p>
        <div className="mt-3 flex items-center justify-between gap-4">
          <span className="font-sans text-sm text-neutral-600">{bai.author}</span>
          <ArrowRight
            aria-hidden
            size={16}
            className="shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </Link>
    </article>
  );
}
