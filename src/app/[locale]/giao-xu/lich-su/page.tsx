import type { Locale } from "@/lib/i18n/config";
import { ParishPhoto } from "@/components/ui/parish-photo";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { HeritageChronicle } from "@/components/blocks/heritage-chronicle";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Ornament } from "@/components/ui/ornament";
import { EditorialPlate } from "@/components/ui/editorial-plate";
import { DONG_THOI_GIAN } from "@/lib/data/giao-xu";
import { localePath } from "@/lib/i18n/routing";
import { localizedPageMetadata } from "@/lib/seo";
import { localize } from "@/lib/i18n/content";
import bulletin from "../../bulletin.module.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  return localizedPageMetadata(
    locale,
    isEn ? "Parish History" : "Lịch sử giáo xứ",
    isEn
      ? "Timeline of Hoi An Parish, from first 17th-century missionaries to the faith community in the ancient town today."
      : "Dòng lịch sử Giáo xứ Hội An từ những thừa sai đầu tiên thế kỷ XVII đến cộng đoàn đức tin giữa phố cổ hôm nay.",
    "/giao-xu/lich-su",
  );
}

export default async function LichSuPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const p = getDictionary(locale).page.history;
  const timeline = localize(locale, DONG_THOI_GIAN);
  const path = (href: string) => localePath(locale, href);

  const photoSource = "https://commons.wikimedia.org/wiki/File:Hoi_An_Catholic_Church_1.jpg";

  return (
    <div className={bulletin.page}>
      <ReadingProgress />

      <section className={`${bulletin.routeHeader} ${bulletin.routeHeaderNoArch}`}>
        <div className="parish-shell">
          <div className="mb-4">
            <Link
              href={path("/giao-xu")}
              className="inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-medium text-accent-on-ink underline-offset-4 hover:text-paper hover:underline"
            >
              <ArrowLeft aria-hidden className="size-4" />
              {isEn ? "Back to Parish Overview" : "Trở về trang Giáo xứ"}
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeader label={p.label} title={p.title} as="h1" invert />
              <p className="font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
                {isEn
                  ? "According to the historical summary published by the Diocese of Da Nang, on January 18, 1615, a Jesuit mission led by Father Francesco Buzomi arrived in Cua Han and then Hoi An. The faith community here grew through many centuries amidst periods of ups and downs and persecutions."
                  : "Theo lược sử do Giáo phận Đà Nẵng công bố, ngày 18 tháng 1 năm 1615, phái đoàn Dòng Tên do cha Francesco Buzomi dẫn đầu đến Cửa Hàn rồi đến Hội An. Cộng đoàn đức tin tại đây phát triển qua nhiều thế kỷ, giữa những giai đoạn thăng trầm và bách hại."}
              </p>
              <p className="mt-4 font-body text-[length:var(--text-body)] leading-relaxed text-paper/80">
                {isEn
                  ? "Father Francisco de Pina arrived in Dang Trong in 1617; in 1672, Bishop Lambert de la Motte convened a Synod in Hoi An. Historical records preserve the emergence of the Quoc Ngu romanized script and early missionary stations."
                  : "Cha Francisco de Pina đến Đàng Trong năm 1617; năm 1672, Đức cha Lambert de la Motte tổ chức Công nghị tại Hội An. Các tư liệu lịch sử lưu lại dấu ấn của chữ Quốc ngữ và những trạm truyền giáo sơ khai."}
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure>
                <div className={`${bulletin.archedPhoto} relative aspect-[4/3] overflow-hidden border border-paper/15 bg-sanctuary-mid`}>
                  <ParishPhoto
                    isEn={isEn}
                    alt={isEn ? "Facade of Hoi An Catholic Church" : "Mặt tiền Nhà thờ Hội An"}
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 font-sans text-xs text-paper/75">
                  <span>
                    {isEn
                      ? "Hoi An Catholic Church (est. 1935, rebuilt 1965)"
                      : "Nhà thờ Hội An (xây 1935, tái thiết 1965)"}
                  </span>
                  <span>
                    <a href={photoSource} className="underline underline-offset-2 hover:text-accent-on-ink">
                      Christophe95
                    </a>
                    {" · "}
                    <a
                      href="https://creativecommons.org/licenses/by-sa/4.0/"
                      className="underline underline-offset-2 hover:text-accent-on-ink"
                    >
                      CC BY-SA 4.0
                    </a>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 400-year heritage chronicle */}
      <HeritageChronicle
        locale={locale}
        title={p.milestones}
        lead={
          isEn
            ? "Select any year to follow more than 400 years of Christian presence in Hoi An."
            : "Chọn từng mốc năm để theo dõi hơn 400 năm Tin Mừng hiện diện tại Hội An."
        }
        entries={timeline}
        sourceNote={
          isEn
            ? "Source: Hoi An Parish Summary, Diocese of Da Nang (2023)."
            : "Nguồn: Lược sử Giáo xứ Hội An, Giáo phận Đà Nẵng (2023)."
        }
        layoutId="history-page-rail"
      />

      {/* Full readable list for reference & printing */}
      <section aria-labelledby="heritage-heading" className="bg-paper">
        <div className="parish-shell py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h2
                id="heritage-heading"
                className="font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink"
              >
                {p.heritageTitle}
              </h2>
              <p className="mt-4 max-w-[65ch] font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                {isEn
                  ? "In 2015, Hoi An Parish celebrated the 400th anniversary of the arrival of the Gospel. Diocesan history records that a brick and stone church was erected in 1935, and the present church structure was rebuilt in 1965 on the existing foundation, maintaining its quiet harmony with the ancient town."
                  : "Năm 2015, Giáo xứ Hội An mừng 400 năm Tin Mừng đến Hội An. Lược sử Giáo phận Đà Nẵng ghi nhận nhà thờ bằng gạch đá được xây dựng năm 1935; nhà thờ hiện nay được xây lại năm 1965 trên nền cũ, giữ nét thanh tịnh hòa quyện cùng phố cổ."}
              </p>
              <ol className="mt-7 divide-y divide-muted border-y border-muted">
                {timeline.map((m) => (
                  <li key={m.nam} className="grid gap-1.5 py-4 sm:grid-cols-[7.5rem_1fr] sm:items-baseline">
                    <span className="font-serif text-xl font-medium tabular-nums text-accent">
                      {m.nam}
                    </span>
                    <p className="font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                      {m.suKien}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <EditorialPlate
                title={p.heritageTitle}
                label={p.heritage}
                marker="1965"
                caption={
                  isEn
                    ? "Diocese of Da Nang Historical Summary (2023)"
                    : "Tư liệu: Lược sử Giáo phận Đà Nẵng (2023)"
                }
                className="min-h-56 rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <Ornament />
    </div>
  );
}
