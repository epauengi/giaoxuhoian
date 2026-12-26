import type { Locale } from "@/lib/i18n/config";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { ArticleCard } from "@/components/blocks/article-card";
import { getPublishedArticles } from "@/lib/articles";
import { cn } from "@/lib/utils";
import { localePath } from "@/lib/i18n/routing";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPageMetadata } from "@/lib/seo";
import bulletin from "../bulletin.module.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return localizedPageMetadata(
    locale,
    locale === "en" ? "News & Events" : "Tin tức & Sự kiện",
    locale === "en"
      ? "Pastoral announcements, parish activities, obituaries and marriage banns from Hoi An Parish."
      : "Thông báo mục vụ, tin sinh hoạt, cáo phó và rao hôn phối của Giáo xứ Hội An.",
    "/tin-tuc",
  );
}

const FILTERS = ["thong-bao", "sinh-hoat", "cao-pho", "rao-hon-phoi"];

export default async function TinTucPage({
  searchParams,
  params,
}: {
  searchParams: Promise<{ loai?: string }>;
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const { loai } = await searchParams;
  const active = loai && FILTERS.includes(loai) ? loai : null;
  const filtered = await getPublishedArticles(locale, "bai-viet", active ?? undefined);

  const d = getDictionary(locale);
  const page = d.page.news;
  const path = (href: string) => localePath(locale, href);
  const [featured, ...rest] = filtered;

  return (
    <div className={bulletin.page}>
      <section className={bulletin.routeHeader}>
        <div className="parish-shell">
          <SectionHeader label={page.label} title={page.title} as="h1" invert />
          <p className="max-w-2xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
            {page.description}{" "}
            {isEn ? "Read Scripture reflections on the" : "Suy niệm Lời Chúa tại"}{" "}
            <Link
              href={path("/loi-chua")}
              className="font-semibold text-accent-on-ink underline decoration-accent-on-ink/70 underline-offset-4 hover:text-paper"
            >
              {page.wordLink}
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <nav aria-label={page.filterLabel} className="mb-9 flex flex-wrap gap-2">
            <Link
              href={path("/tin-tuc")}
              aria-current={!active ? "true" : undefined}
              className={cn(bulletin.filterTab, !active && bulletin.filterTabActive)}
            >
              {page.all}
            </Link>
            {FILTERS.map((f) => (
              <Link
                key={f}
                href={path(`/tin-tuc?loai=${f}`)}
                aria-current={active === f ? "true" : undefined}
                className={cn(bulletin.filterTab, active === f && bulletin.filterTabActive)}
              >
                {d.category[f as keyof typeof d.category]}
              </Link>
            ))}
          </nav>

          {filtered.length === 0 ? (
            <div className={`${bulletin.emptyNotice} flex flex-wrap items-center justify-between gap-4 p-6 sm:p-8`}>
              <div>
                <p className="font-serif text-xl font-medium text-ink">{page.empty}</p>
                <p className="mt-1.5 font-body text-[length:var(--text-body)] text-neutral-700">
                  {active
                    ? isEn
                      ? "Try viewing all categories or check back after the next Sunday bulletin update."
                      : "Bạn có thể xem tất cả chuyên mục hoặc quay lại khi bản tin mới được đăng."
                    : isEn
                      ? "New parish announcements will appear here once published by the parish office."
                      : "Các thông báo và tin sinh hoạt mới sẽ hiển thị tại đây khi văn phòng giáo xứ đăng tải."}
                </p>
              </div>
              {active ? (
                <Link
                  href={path("/tin-tuc")}
                  className="inline-flex min-h-11 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {page.all}
                  <ArrowRight aria-hidden size={16} />
                </Link>
              ) : (
                <Link
                  href={path("/loi-chua")}
                  className="inline-flex min-h-11 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {d.article.word}
                  <ArrowRight aria-hidden size={16} />
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              {featured && (
                <ArticleCard
                  locale={locale}
                  bai={featured}
                  href={path(`/tin-tuc/${featured.slug}`)}
                  featured
                />
              )}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((bai) => (
                    <ArticleCard
                      key={bai.slug}
                      locale={locale}
                      bai={bai}
                      href={path(`/tin-tuc/${bai.slug}`)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
