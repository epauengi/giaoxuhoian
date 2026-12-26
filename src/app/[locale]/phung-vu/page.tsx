import type { Locale } from "@/lib/i18n/config";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Ornament } from "@/components/ui/ornament";
import { NextMassBadge } from "@/components/blocks/next-mass-badge";
import { localePath } from "@/lib/i18n/routing";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPageMetadata } from "@/lib/seo";
import {
  GIO_LE_THUONG_KY,
  GIO_LE_DAC_BIET,
  GIAI_TOI_CHAU_THANH,
  NGAY_CAP_NHAT_GIO_LE,
} from "@/lib/data/gio-le";
import { localize } from "@/lib/i18n/content";
import bulletin from "../bulletin.module.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  return localizedPageMetadata(
    locale,
    isEn ? "Liturgy & Sacraments" : "Phụng vụ & Bí tích",
    isEn
      ? "Regular mass schedule, special feast days, confession times, Eucharistic adoration, and sacramental guidelines at Hoi An Parish."
      : "Giờ lễ thường kỳ, lịch lễ đặc biệt, giờ giải tội, chầu Thánh Thể và hướng dẫn các Bí tích của Giáo xứ Hội An.",
    "/phung-vu",
  );
}

export default async function PhungVuPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const dict = getDictionary(locale);
  const p = dict.page.liturgy;
  const path = (href: string) => localePath(locale, href);

  const regularMasses = localize(locale, GIO_LE_THUONG_KY);
  const specialMasses = localize(locale, GIO_LE_DAC_BIET);
  const confessions = localize(locale, GIAI_TOI_CHAU_THANH);
  const now = new Date();
  const hoiAnDay = new Date(now.getTime() + 7 * 3600_000).getUTCDay();
  const todayRowIndex = hoiAnDay === 0 ? 2 : hoiAnDay === 6 ? 1 : 0;

  const sacramentsList = [
    [isEn ? "Baptism" : "Rửa tội", "rua-toi"],
    [isEn ? "Confirmation" : "Thêm sức", "them-suc"],
    [isEn ? "First Communion" : "Rước Lễ lần đầu", "ruoc-le-lan-dau"],
    [isEn ? "Reconciliation" : "Hòa giải", "hoa-giai"],
    [isEn ? "Matrimony" : "Hôn phối", "hon-phoi"],
    [isEn ? "Anointing of the Sick" : "Xức dầu bệnh nhân", "xuc-dau-benh-nhan"],
    [isEn ? "Funerals" : "An táng", "an-tang"],
    [isEn ? "Certificates" : "Chứng nhận", "chung-nhan"],
  ] as const;

  return (
    <div className={bulletin.page}>
      <section className={bulletin.routeHeader}>
        <div className="parish-shell">
          <SectionHeader label={p.label} title={p.title} as="h1" invert />
          <p className="max-w-2xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
            {p.description}
          </p>
        </div>
      </section>

      {/* Regular Mass Schedule */}
      <section aria-labelledby="regular-mass-title" className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2
                id="regular-mass-title"
                className="font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink"
              >
                {p.regular}
              </h2>
              <p className="mt-1.5 font-sans text-sm text-neutral-600">
                {isEn
                  ? "Diocese of Da Nang directory reference (UTC+7)"
                  : "Tham chiếu danh bạ Giáo phận Đà Nẵng (giờ Hội An)"}
                {", "}
                {dict.page.home.updated.toLowerCase()} {NGAY_CAP_NHAT_GIO_LE}
              </p>
            </div>
          </div>

          <div className="grid gap-7 lg:grid-cols-[19rem_1fr] lg:items-start">
            <NextMassBadge
              fallbackDate={now.toISOString()}
              locale={locale}
              showReference
              variant="light"
              className={`${bulletin.bulletinSill} p-6 text-ink`}
            />

            <div className={`${bulletin.schedule} divide-y divide-muted`}>
              {regularMasses.map((item, idx) => {
                const isTodayRow = idx === todayRowIndex;
                return (
                  <div
                    key={item.ngay}
                    className={`-mx-[clamp(1.25rem,2.5vw,2rem)] grid gap-3 px-[clamp(1.25rem,2.5vw,2rem)] py-5 xl:grid-cols-[10rem_1fr_13rem] xl:items-baseline xl:gap-5 xl:py-6 ${
                      isTodayRow ? "bg-parish-stone/65" : ""
                    }`}
                  >
                    <div>
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {item.ngay}
                      </h3>
                      {isTodayRow && (
                        <span className="mt-0.5 block font-sans text-xs font-semibold text-accent">
                          {isEn ? "Today's schedule" : "Lịch hôm nay"}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {item.gio.map((hour) => (
                        <time
                          key={hour}
                          dateTime={hour}
                          className={`${bulletin.massTime} inline-block px-3.5 py-1.5 font-sans text-lg font-semibold tabular-nums ${
                            isTodayRow ? "bg-ink text-accent-on-ink" : ""
                          }`}
                        >
                          {hour}
                        </time>
                      ))}
                    </div>

                    {item.ghiChu && (
                      <p className="font-body text-sm leading-relaxed text-neutral-700 xl:text-right">
                        {item.ghiChu}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Special Feasts & Confession / Adoration */}
      <section aria-labelledby="special-mass-title" className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2
                id="special-mass-title"
                className="font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink"
              >
                {p.feasts}
              </h2>
              <div className={`${bulletin.schedule} mt-5 divide-y divide-muted`}>
                {specialMasses.map((d) => (
                  <div key={d.dip} className="py-5">
                    <p className="font-serif text-lg font-medium text-ink">{d.dip}</p>
                    <ul className="mt-2 space-y-1.5 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                      {d.le.map((l) => (
                        <li key={l} className="flex items-start gap-2.5">
                          <span aria-hidden className="mt-2.5 block size-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{l}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink">
                {p.confession}
              </h2>
              <div className="mt-5 space-y-4">
                {confessions.map((m) => (
                  <div key={m.muc} className={`${bulletin.bulletinSill} p-5`}>
                    <p className="font-sans text-sm font-semibold text-accent">{m.muc}</p>
                    <p className="mt-1.5 font-serif text-lg font-medium text-ink">{m.thoiGian}</p>
                    <p className="mt-1 font-body text-[length:var(--text-body)] text-neutral-700">
                      {m.diaDiem}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sacramental guides */}
      <section aria-labelledby="sacraments-overview-title" className={bulletin.inkBand}>
        <div className="parish-shell py-12 sm:py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h2
                id="sacraments-overview-title"
                className="font-serif text-[length:var(--text-section)] font-medium tracking-tight text-paper"
              >
                {p.sacramentsTitle}
              </h2>
              <p className={`mt-2 max-w-xl font-body text-[length:var(--text-body)] leading-relaxed ${bulletin.inkTextMuted}`}>
                {p.sacramentsDescription}
              </p>
            </div>
            <Link
              href={path("/bi-tich")}
              className="inline-flex min-h-11 items-center gap-1.5 font-sans text-sm font-semibold text-accent-on-ink underline-offset-4 hover:underline"
            >
              {p.viewAll}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {sacramentsList.map(([ten, slug]) => (
              <Link
                key={slug}
                href={path(slug === "chung-nhan" ? "/bi-tich#chung-nhan" : `/bi-tich/${slug}`)}
                className={`${bulletin.inkCardInteractive} group flex min-h-[5rem] flex-col justify-between p-4`}
              >
                <span className="font-serif text-lg font-medium text-paper transition-colors group-hover:text-accent-on-ink">
                  {ten}
                </span>
                <span className={`mt-3 self-end transition-transform group-hover:translate-x-0.5 group-hover:text-accent-on-ink ${bulletin.inkTextMuted}`}>
                  <ArrowRight aria-hidden className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Ornament />
    </div>
  );
}
