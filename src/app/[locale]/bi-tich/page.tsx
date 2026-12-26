import type { Locale } from "@/lib/i18n/config";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Ornament } from "@/components/ui/ornament";
import { BI_TICH } from "@/lib/data/bi-tich";
import { localePath } from "@/lib/i18n/routing";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPageMetadata } from "@/lib/seo";
import { localize } from "@/lib/i18n/content";
import bulletin from "../bulletin.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return localizedPageMetadata(
    locale,
    locale === "en" ? "Sacraments" : "Bí tích",
    locale === "en"
      ? "Overview and detailed guidelines for the seven Sacraments at Hoi An Parish: conditions, documents, procedure, and contact point."
      : "Tổng quan và hướng dẫn chi tiết bảy Bí tích tại Giáo xứ Hội An: điều kiện, hồ sơ, quy trình và đầu mối liên hệ.",
    "/bi-tich",
  );
}

export default async function BiTichPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const path = (href: string) => localePath(locale, href);
  const p = getDictionary(locale).page.sacraments;
  const biTichList = localize(locale, BI_TICH);

  return (
    <div className={bulletin.page}>
      <section className={bulletin.routeHeader}>
        <div className="parish-shell">
          <SectionHeader label={p.label} title={p.title} as="h1" invert />
          <p className="max-w-3xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
            {isEn
              ? "The Seven Sacraments are efficacious signs of grace, instituted by Christ and entrusted to the Church. Select a Sacrament below to view requirements, documents, and parish office procedures."
              : "Bảy Bí tích là những dấu chỉ hữu hiệu của ân sủng do Chúa Kitô thiết lập và trao cho Hội Thánh. Chọn Bí tích bạn quan tâm để xem điều kiện, hồ sơ và quy trình tại văn phòng giáo xứ."}
          </p>
        </div>
      </section>

      <section className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {biTichList.map((bt) => (
              <Link
                key={bt.slug}
                href={path(`/bi-tich/${bt.slug}`)}
                className={`${bulletin.card} ${bulletin.cardLink} group flex flex-col justify-between`}
              >
                <div>
                  <h2 className="font-serif text-2xl font-medium text-ink transition-colors group-hover:text-accent">
                    {bt.ten}
                  </h2>
                  {bt.tenLatinh && (
                    <p className="mt-1 font-serif text-base italic text-accent">{bt.tenLatinh}</p>
                  )}
                  <p className="mt-3 max-w-[58ch] font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                    {bt.tomTat}
                  </p>
                </div>
                <p className="mt-6 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-accent">
                  <span>{p.guide}</span>
                  <ArrowRight
                    aria-hidden
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="chung-nhan" className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <SectionHeader label={p.procedure} title={p.certificate} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="max-w-[65ch] font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                {isEn
                  ? "The parish issues Baptism, Confirmation, Marriage, and other certificates for individuals who received Sacraments at the parish. Records are commonly used for marriage preparation supplements, study abroad, or parish transfers."
                  : "Giáo xứ cấp chứng thư Rửa tội, Thêm sức, Hôn phối và các giấy chứng nhận khác cho người đã lãnh nhận Bí tích tại giáo xứ. Hồ sơ thường dùng để bổ túc hôn phối, du học hoặc chuyển xứ."}
              </p>
              <ol className="mt-6 divide-y divide-muted border-y border-muted font-body text-[length:var(--text-body)] text-ink">
                <li className="py-3.5">
                  {isEn
                    ? "1. Fill out the certificate request form at the parish office (or send beforehand via email)."
                    : "1. Điền đơn xin chứng nhận tại văn phòng (hoặc gửi trước qua email)."}
                </li>
                <li className="py-3.5">
                  {isEn
                    ? "2. Provide full name, date of birth, and date of receiving the Sacrament (if remembered)."
                    : "2. Cung cấp thông tin: họ tên, ngày sinh, ngày lãnh nhận Bí tích (nếu nhớ)."}
                </li>
                <li className="py-3.5">
                  {isEn
                    ? "3. Receive the certificate after 3 to 5 working days."
                    : "3. Nhận chứng thư sau 3 đến 5 ngày làm việc."}
                </li>
              </ol>
            </div>
            <div className={`${bulletin.bulletinSill} p-6 lg:col-span-5`}>
              <p className="font-sans text-sm font-semibold text-accent">{p.contact}</p>
              <p className="mt-3 font-body text-[length:var(--text-body)] leading-relaxed text-ink">
                {p.officeHours}
                <br />
                Email:{" "}
                <a
                  href="mailto:giaoxuhoian0706@gmail.com"
                  className="font-sans font-semibold text-accent underline-offset-4 hover:underline"
                >
                  giaoxuhoian0706@gmail.com
                </a>
              </p>
              <p className="mt-4 border-t border-muted pt-3 font-sans text-xs text-neutral-600">
                {p.template}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Ornament />
    </div>
  );
}
