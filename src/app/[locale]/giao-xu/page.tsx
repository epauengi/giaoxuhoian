import type { Locale } from "@/lib/i18n/config";
import Image from "next/image";
import { ParishPhoto } from "@/components/ui/parish-photo";
import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Ornament } from "@/components/ui/ornament";
import { ButtonLink } from "@/components/ui/button";
import { GIAO_XU, CHA_XU, HOI_DONG_MUC_VU, GIAO_KHU } from "@/lib/data/giao-xu";
import { localePath } from "@/lib/i18n/routing";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPageMetadata } from "@/lib/seo";
import { localize } from "@/lib/i18n/content";
import bulletin from "../bulletin.module.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  return localizedPageMetadata(
    locale,
    isEn ? "Parish Overview" : "Giáo xứ",
    isEn
      ? "Overview of Hoi An Parish: church architecture, patron saint, clergy, Pastoral Council, wards, and parish office."
      : "Tổng quan Giáo xứ Hội An: kiến trúc nhà thờ, bổn mạng, linh mục, Hội đồng Mục vụ, giáo khu và văn phòng giáo xứ.",
    "/giao-xu",
  );
}

export default async function GiaoXuPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const d = getDictionary(locale);
  const p = d.page.parish;
  const path = (href: string) => localePath(locale, href);

  const parish = localize(locale, GIAO_XU);
  const clergy = localize(locale, CHA_XU);
  const council = localize(locale, HOI_DONG_MUC_VU);
  const wards = localize(locale, GIAO_KHU);

  const photoSource = "https://commons.wikimedia.org/wiki/File:Hoi_An_Catholic_Church_1.jpg";

  return (
    <div className={bulletin.page}>
      <section className={`${bulletin.routeHeader} ${bulletin.routeHeaderNoArch}`}>
        <div className="parish-shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeader label={p.label} title={p.title} as="h1" invert />
              <p className="max-w-2xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
                {parish.gioiThieu}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <ButtonLink
                  href={path("/giao-xu/lich-su")}
                  className="bg-accent-on-ink text-ink hover:bg-paper hover:text-ink"
                >
                  {p.history}
                </ButtonLink>
                <Link
                  href={path("/phung-vu")}
                  className="inline-flex min-h-11 items-center gap-1.5 font-sans text-sm font-semibold text-accent-on-ink underline-offset-4 hover:text-paper hover:underline"
                >
                  {isEn ? "Mass schedule" : "Xem giờ lễ"}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-5">
              <div className={`${bulletin.archedPhoto} relative aspect-[4/3] overflow-hidden border border-paper/15 bg-sanctuary-mid`}>
                <ParishPhoto
                  isEn={isEn}
                  alt={
                    isEn
                      ? "White facade and three wooden doors of Hoi An Catholic Church"
                      : "Mặt tiền và ba cánh cửa gỗ nhà thờ Giáo xứ Hội An"
                  }
                />
              </div>
              <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 font-sans text-xs text-paper/75">
                <span>{isEn ? "Hoi An Catholic Church, 2018" : "Nhà thờ Giáo xứ Hội An, 2018"}</span>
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
      </section>

      {/* Parish Profile Summary */}
      <section aria-labelledby="parish-profile-heading" className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="parish-profile-heading"
                className="font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink"
              >
                {p.profile}
              </h2>
              <p className="mt-2 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-600">
                {isEn
                  ? "Administrative overview and canonical structure."
                  : "Thông tin hành chính và cơ cấu giáo phận."}
              </p>
            </div>

            <div className="lg:col-span-8">
              <dl className={`${bulletin.card} grid gap-x-8 sm:grid-cols-2`}>
                {[
                  [p.patron, parish.boNang],
                  [p.deanery, parish.giaoHat],
                  [p.diocese, parish.giaoPhan],
                  [p.address, parish.diaChi],
                  ...(parish.dienThoai ? [[p.phone, parish.dienThoai]] : []),
                  ...(parish.email ? [[p.email, parish.email]] : []),
                ].map(([k, v]) => (
                  <div key={k} className="border-b border-muted py-3.5 last:border-b-0">
                    <dt className="font-sans text-sm font-medium text-accent">{k}</dt>
                    <dd className="mt-1 font-serif text-lg font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-sans text-xs text-neutral-600">{p.template}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clergy */}
      <section aria-labelledby="clergy-heading" className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <h2
            id="clergy-heading"
            className="font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink"
          >
            {p.clergy}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {clergy.map((cha) => (
              <div key={cha.hoTen} className={`${bulletin.card} flex gap-4`}>
                <div
                  aria-hidden
                  className="flex size-12 shrink-0 items-center justify-center rounded-t-[50%] rounded-b-lg bg-ink font-serif text-2xl font-medium text-accent-on-ink sm:size-14"
                >
                  {cha.hoTen.split(" ").at(-1)?.[0]}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-ink">{cha.hoTen}</h3>
                  <p className="mt-0.5 font-sans text-sm font-semibold text-accent">
                    {cha.vaiTro}
                  </p>
                  <p className="mt-1.5 font-sans text-sm text-neutral-600">
                    {p.term}: {cha.nhiemKy}
                  </p>
                  {cha.ghiChu && (
                    <p className="mt-1.5 font-body text-sm italic text-neutral-700">{cha.ghiChu}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pastoral Council & Wards */}
      <section aria-labelledby="council-heading" className="border-b border-muted">
        <div className="parish-shell grid gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="council-heading"
                className="font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink"
              >
                {p.council}
              </h2>
              <span className="font-sans text-sm text-neutral-600">{p.currentTerm}</span>
            </div>

            {council.length > 0 ? (
              <div className={`${bulletin.schedule} divide-y divide-muted`}>
                {council.map((tv) => (
                  <div key={tv.hoTen} className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                    <span className="font-serif text-base font-medium text-ink sm:text-lg">{tv.hoTen}</span>
                    <span className="font-sans text-sm font-semibold text-accent">{tv.vaiTro}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className={`${bulletin.emptyNotice} p-5 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700`}>
                {isEn
                  ? "The current Pastoral Council directory is awaiting confirmation from the parish office."
                  : "Danh sách Hội đồng Mục vụ nhiệm kỳ hiện tại đang chờ văn phòng giáo xứ xác nhận."}
              </p>
            )}
          </div>

          <div>
            <h2
              id="wards-heading"
              className="mb-5 font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink"
            >
              {p.wards}
            </h2>
            {wards.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {wards.map((gk) => (
                  <div key={gk.ten} className={`${bulletin.card} flex flex-col justify-between`}>
                    <div>
                      <h3 className="font-serif text-lg font-medium text-ink">{gk.ten}</h3>
                      <p className="mt-2 font-body text-sm leading-relaxed text-neutral-700">{gk.khuVuc}</p>
                    </div>
                    <p className="mt-4 border-t border-muted pt-2.5 font-sans text-sm text-accent">
                      <span className="font-medium text-neutral-600">{p.patronOf}:</span> {gk.boNang}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className={`${bulletin.emptyNotice} p-5 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700`}>
                {isEn
                  ? "Sub-parish and ward details will be published once confirmed by the parish office."
                  : "Thông tin các giáo họ và giáo khu sẽ được đăng khi văn phòng giáo xứ xác nhận."}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Parish Office */}
      <section aria-labelledby="office-heading" className={bulletin.softBand}>
        <div className="parish-shell py-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h2
                id="office-heading"
                className="font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink"
              >
                {p.officeHours}
              </h2>
              <p className="mt-2 font-sans text-sm font-medium text-accent">{p.office}</p>
              {parish.gioVanPhong.length > 0 ? (
                <dl className="mt-5 divide-y divide-muted border-y border-muted">
                  {parish.gioVanPhong.map((g) => (
                    <div key={g.buoi} className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="font-sans text-sm font-semibold text-ink">{g.buoi}</dt>
                      <dd className="font-sans text-sm font-semibold tabular-nums text-accent">
                        {g.thoiGian}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-4 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                  {isEn
                    ? "Official office hours are not yet publicly confirmed. Please reach out by email first."
                    : "Giờ làm việc chính thức của văn phòng chưa được xác nhận công khai. Vui lòng liên hệ qua email trước."}
                </p>
              )}
              <p className="mt-4 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                {p.officeSupport}
              </p>
            </div>

            <div className={`${bulletin.paperSill} p-6 sm:p-7 lg:col-span-6`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-sans text-sm font-semibold text-accent">
                    {isEn ? "Parish Office" : "Liên hệ trực tiếp"}
                  </p>
                  <p className="mt-1.5 font-serif text-2xl font-medium text-ink">
                    {d.masthead.parish}
                  </p>
                </div>
                <Image
                  src="/brand/nep-hien.svg"
                  alt=""
                  loading="eager"
                  width={48}
                  height={48}
                  className="size-11 shrink-0 object-contain"
                />
              </div>
              <div className="mt-5 space-y-2.5 border-t border-muted pt-4 font-sans text-sm text-ink">
                <p className="flex items-start gap-2">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{parish.diaChi}</span>
                </p>
                {parish.email && (
                  <p className="flex items-center gap-2">
                    <Mail aria-hidden className="size-4 shrink-0 text-accent" />
                    <a
                      href={`mailto:${parish.email}`}
                      className="break-all font-semibold text-accent underline-offset-4 hover:underline"
                    >
                      {parish.email}
                    </a>
                  </p>
                )}
              </div>
              <div className="mt-5">
                <Link
                  href={path("/lien-he")}
                  className="inline-flex min-h-11 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {isEn ? "Directions & contact form" : "Chỉ đường và gửi biểu mẫu"}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Ornament />
    </div>
  );
}
