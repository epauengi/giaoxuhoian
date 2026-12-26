import type { Locale } from "@/lib/i18n/config";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Ornament } from "@/components/ui/ornament";
import { PrayerDirectory } from "@/components/blocks/prayer-directory";
import { getPublishedArticles } from "@/lib/articles";
import { formatDate, type BaiViet } from "@/lib/article-types";
import { phungVuHomNay } from "@/lib/data/phung-vu";
import { formatDateLocale } from "@/lib/utils";
import { localePath } from "@/lib/i18n/routing";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localize } from "@/lib/i18n/content";
import { localizedPageMetadata } from "@/lib/seo";
import bulletin from "../bulletin.module.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return localizedPageMetadata(
    locale,
    locale === "en" ? "Word of God & Reflections" : "Lời Chúa & Suy niệm",
    locale === "en"
      ? "Daily Word of God, Sunday and daily reflections, and Catholic prayers of Hoi An Parish."
      : "Lời Chúa hằng ngày, suy niệm Chúa nhật và hằng ngày, kinh nguyện Công giáo của Giáo xứ Hội An.",
    "/loi-chua",
  );
}

function ReflectionList({
  items,
  locale,
  emptyMessage,
}: {
  items: BaiViet[];
  locale: Locale;
  emptyMessage: string;
}) {
  if (items.length === 0) {
    return (
      <p className={`${bulletin.emptyNotice} p-5 font-body text-[length:var(--text-body)] italic leading-relaxed text-neutral-700`}>
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className={bulletin.reflectionList}>
      {items.map((bai) => (
        <Link
          key={bai.slug}
          href={localePath(locale, `/loi-chua/${bai.slug}`)}
          className={`${bulletin.ledgerCellInteractive} group block p-5 sm:p-6`}
        >
          <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <time dateTime={bai.date} className="font-sans text-sm font-semibold tabular-nums text-accent">
              {formatDate(bai.date, locale)}
            </time>
            <span className="font-sans text-sm text-neutral-600">{bai.author}</span>
          </div>
          <h3 className="font-serif text-xl font-medium leading-snug text-ink transition-colors group-hover:text-accent sm:text-2xl">
            {bai.title}
          </h3>
          <p className="mt-1.5 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
            {bai.summary}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-accent">
            <ArrowRight
              aria-hidden
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
        </Link>
      ))}
    </div>
  );
}

const KINH_NGUYEN = [
  { ten: "Kinh Lạy Cha", loai: "Kinh thông dụng" },
  { ten: "Kinh Kính Mừng", loai: "Kinh thông dụng" },
  { ten: "Kinh Sáng Danh", loai: "Kinh thông dụng" },
  { ten: "Kinh Tin Kính", loai: "Kinh thông dụng" },
  { ten: "Kinh Ăn Năn Tội", loai: "Chuẩn bị xưng tội" },
  { ten: "Kinh Vực Sâu", loai: "Cầu cho các linh hồn" },
  { ten: "Kinh Mân Côi (Năm sự Vui)", loai: "Theo mùa" },
  { ten: "Kinh Mân Côi (Năm sự Sáng)", loai: "Theo mùa" },
  { ten: "Kinh Mân Côi (Năm sự Thương)", loai: "Theo mùa" },
  { ten: "Kinh Mân Côi (Năm sự Mừng)", loai: "Theo mùa" },
  { ten: "Kinh Tối Gia Đình", loai: "Cầu nguyện gia đình" },
  { ten: "Kinh Sáng Gia Đình", loai: "Cầu nguyện gia đình" },
];

export default async function LoiChuaPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const p = getDictionary(locale).page.word;
  const homNay = new Date();
  const phungVu = localize(locale, phungVuHomNay(homNay));
  const kinhNguyen = localize(locale, KINH_NGUYEN);
  const suyNiem = await getPublishedArticles(locale, "suy-niem");
  const cn = suyNiem.filter((s) => s.category === "suy-niem-chua-nhat");
  const hn = suyNiem.filter((s) => s.category === "suy-niem-hang-ngay");

  return (
    <div className={bulletin.page}>
      {/* Today's liturgy with silk stole ribbon */}
      <section className={bulletin.routeHeader}>
        <div className="parish-shell">
          <div className="flex items-stretch gap-5">
            <span
              aria-hidden="true"
              className="w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: phungVu.mauHex }}
            />
            <div>
              <h1 className="max-w-4xl font-serif text-[clamp(2.15rem,4.8vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.025em] text-paper">
                {phungVu.tenLe}
              </h1>
              <p className="mt-3 font-sans text-sm font-medium text-accent-on-ink">
                {p.liturgy} ({formatDateLocale(homNay, locale)})
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-sm text-paper/85">
                <span>
                  {p.color}: <strong className="font-semibold text-paper">{phungVu.mauPhungVu}</strong>
                </span>
                <span>
                  {p.gospel}:{" "}
                  <strong className="font-semibold text-accent-on-ink">{phungVu.tinMung}</strong>
                </span>
              </div>
              <p className="mt-4 max-w-2xl font-body text-[length:var(--text-body)] italic leading-relaxed text-paper/80">
                {p.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reflections */}
      <section className="border-b border-muted">
        <div className="parish-shell grid grid-cols-1 gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeader label={p.daily} title={p.dailyTitle} />
            <ReflectionList
              items={hn}
              locale={locale}
              emptyMessage={
                isEn
                  ? "No daily reflections have been published yet."
                  : "Chưa có bài suy niệm hằng ngày được đăng."
              }
            />
          </div>
          <div className="lg:col-span-6">
            <SectionHeader label={p.sunday} title={p.sundayTitle} />
            <ReflectionList
              items={cn}
              locale={locale}
              emptyMessage={
                isEn
                  ? "No Sunday reflections have been published yet."
                  : "Chưa có bài suy niệm Chúa nhật được đăng."
              }
            />
          </div>
        </div>
      </section>

      {/* Interactive Prayer Directory */}
      <section className="border-b border-muted bg-parish-stone/60">
        <div className="parish-shell py-12 sm:py-16">
          <SectionHeader label={p.prayers} title={p.prayersTitle} />
          <p className="mb-7 max-w-2xl font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
            {p.prayersDescription}
          </p>
          <PrayerDirectory
            items={kinhNguyen}
            allLabel={isEn ? "All" : "Tất cả"}
            filterAriaLabel={isEn ? "Filter prayers by category" : "Lọc kinh nguyện theo nhóm"}
          />
        </div>
      </section>

      <Ornament />
    </div>
  );
}
