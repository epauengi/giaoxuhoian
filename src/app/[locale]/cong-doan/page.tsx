import type { Locale } from "@/lib/i18n/config";
import { SectionHeader } from "@/components/ui/section-header";
import { Ornament } from "@/components/ui/ornament";
import { ButtonLink } from "@/components/ui/button";
import { DOAN_THE, KHOA_GIAO_LY } from "@/lib/data/doan-the";
import { localePath } from "@/lib/i18n/routing";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPageMetadata } from "@/lib/seo";
import { localize } from "@/lib/i18n/content";
import bulletin from "../bulletin.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return localizedPageMetadata(
    locale,
    locale === "en" ? "Community & Catechism" : "Cộng đoàn & Giáo lý",
    locale === "en"
      ? "Parish associations and catechism courses of Hoi An Parish: Eucharistic Youth Movement, Youth Ministry, Choir, Caritas, and catechism classes."
      : "Các đoàn thể và khóa giáo lý của Giáo xứ Hội An: Thiếu nhi Thánh Thể, Giới trẻ, Ca đoàn, Caritas và các lớp giáo lý.",
    "/cong-doan",
  );
}

export default async function CongDoanPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const p = getDictionary(locale).page.community;
  const path = (href: string) => localePath(locale, href);
  const doanThe = localize(locale, DOAN_THE);
  const khoaGiaoLy = localize(locale, KHOA_GIAO_LY);

  return (
    <div className={bulletin.page}>
      <section className={bulletin.routeHeader}>
        <div className="parish-shell">
          <SectionHeader label={p.label} title={p.title} as="h1" invert />
          <p className="max-w-2xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
            {isEn
              ? "Parish life is nurtured by associations and catechism programs. Each group has its own activity schedule and coordinator; contact the parish office to join."
              : "Đời sống giáo xứ được nuôi dưỡng bởi các đoàn thể và chương trình giáo lý. Mỗi nhóm có lịch sinh hoạt và người phụ trách riêng; liên hệ văn phòng để tham gia."}
          </p>
        </div>
      </section>

      <section className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <h2 className="mb-6 font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink">
            {p.organizations}
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {doanThe.map((dt) => (
              <div key={dt.slug} className={`${bulletin.card} flex flex-col justify-between`}>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-ink">{dt.ten}</h3>
                  {dt.boNang && (
                    <p className="mt-1 font-sans text-sm font-medium text-accent">
                      {p.patron}: {dt.boNang}
                    </p>
                  )}
                  <p className="mt-3 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                    {dt.moTa}
                  </p>
                </div>
                <dl className="mt-5 space-y-2 border-t border-muted pt-3.5 text-sm">
                  <div>
                    <dt className="font-sans font-semibold text-neutral-600">{p.activities}</dt>
                    <dd className="font-body text-ink">{dt.lichSinhHoat}</dd>
                  </div>
                  <div>
                    <dt className="font-sans font-semibold text-neutral-600">{p.leader}</dt>
                    <dd className="font-body text-ink">{dt.phuTrach}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={bulletin.inkBand}>
        <div className="parish-shell py-14 sm:py-18">
          <SectionHeader label={p.catechism} title={p.courses} invert />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {khoaGiaoLy.map((k) => (
              <div key={k.slug} className={`${bulletin.inkCard} flex flex-col justify-between p-6`}>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-paper">{k.ten}</h3>
                  <p className="mt-1 font-sans text-sm font-medium text-accent-on-ink">
                    {k.trangThai}
                  </p>
                </div>
                <dl className={`mt-5 space-y-3 border-t border-paper/15 pt-4 font-body text-sm ${bulletin.inkTextMuted}`}>
                  <div>
                    <dt className="font-sans font-semibold text-accent-on-ink">{p.audience}</dt>
                    <dd className="mt-0.5 text-paper">{k.doiTuong}</dd>
                  </div>
                  <div>
                    <dt className="font-sans font-semibold text-accent-on-ink">{p.schedule}</dt>
                    <dd className="mt-0.5 text-paper">{k.lichHoc}</dd>
                  </div>
                  <div>
                    <dt className="font-sans font-semibold text-accent-on-ink">{p.registration}</dt>
                    <dd className="mt-0.5 text-paper">{k.thoiGianDangKy}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <ButtonLink
              href={path("/lien-he?chu-de=giao-ly")}
              className="bg-accent-on-ink text-ink hover:bg-paper hover:text-ink"
            >
              {p.ask}
            </ButtonLink>
          </div>
        </div>
      </section>

      <Ornament />
    </div>
  );
}
