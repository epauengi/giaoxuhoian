import type { Locale } from "@/lib/i18n/config";
import { SectionHeader } from "@/components/ui/section-header";
import { Ornament } from "@/components/ui/ornament";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  CHUONG_TRINH_DONG_GOP,
  HINH_THUC_DONG_GOP,
  BAO_CAO_THU_CHI,
  CANH_BAO_GIA_MAO,
} from "@/lib/data/dong-gop";
import { localizedPageMetadata } from "@/lib/seo";
import { localize } from "@/lib/i18n/content";
import bulletin from "../bulletin.module.css";

function parseAmount(value: string): number {
  const num = Number(value.replace(/[^\d]/g, ""));
  return Number.isFinite(num) && num > 0 ? num : 0;
}

function formatCurrency(value: string, locale: Locale): string {
  const num = parseAmount(value);
  if (num > 0) {
    return new Intl.NumberFormat(locale === "en" ? "en-US" : "vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(num);
  }
  return value;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return localizedPageMetadata(
    locale,
    locale === "en" ? "Support & Offerings" : "Đồng hành & Đóng góp",
    locale === "en"
      ? "Fundraising campaigns, contribution methods, and transparent financial reports of Hoi An Parish."
      : "Các chương trình quyên góp, hình thức đóng góp và báo cáo thu–chi minh bạch của Giáo xứ Hội An.",
    "/dong-hanh",
  );
}

export default async function DongHanhPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const p = getDictionary(locale).page.support;
  const chuongTrinh = localize(locale, CHUONG_TRINH_DONG_GOP);
  const hinhThuc = localize(locale, HINH_THUC_DONG_GOP);
  const baoCao = localize(locale, BAO_CAO_THU_CHI);

  return (
    <div className={bulletin.page}>
      <section className={bulletin.routeHeader}>
        <div className="parish-shell">
          <SectionHeader label={p.label} title={p.title} as="h1" invert />
          <p className="max-w-2xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
            {p.description}
          </p>
          <div className="mt-7 max-w-2xl rounded-2xl border border-accent-on-ink/35 bg-sanctuary-mid p-5">
            <p className="font-sans text-sm font-semibold text-accent-on-ink">{p.warning}</p>
            <p className="mt-1.5 font-body text-sm leading-relaxed text-paper/90">
              {locale === "en"
                ? "The parish only uses official accounts published by the parish office. Please verify with the office before making large financial contributions."
                : CANH_BAO_GIA_MAO}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <h2 className="mb-6 font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink">
            {p.campaigns}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {chuongTrinh.map((cd) => {
              const reached = parseAmount(cd.daDat);
              const target = parseAmount(cd.mucTieu);
              const pct = target > 0 ? Math.min(100, Math.round((reached / target) * 100)) : 0;

              return (
                <div key={cd.ten} className={`${bulletin.paperSill} p-6 sm:p-7`}>
                  <h3 className="font-serif text-2xl font-medium text-ink">{cd.ten}</h3>
                  <p className="mt-2 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                    {cd.moTa}
                  </p>

                  {target > 0 && (
                    <div className="mt-5">
                      <div className="mb-2 flex items-baseline justify-between font-sans text-xs font-semibold tabular-nums text-neutral-600">
                        <span>{pct}%</span>
                        <span>{p.deadline}: {cd.thoiHan}</span>
                      </div>
                      <div
                        role="progressbar"
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={cd.ten}
                        className="h-2 overflow-hidden rounded-full bg-parish-stone"
                      >
                        <div
                          className="h-full rounded-full bg-accent transition-[width] duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <dl className="mt-5 grid gap-4 border-t border-muted pt-4 sm:grid-cols-2">
                    <div>
                      <dt className="font-sans text-sm text-neutral-600">{p.reached}</dt>
                      <dd className="mt-1 font-sans text-xl font-semibold tabular-nums text-accent">
                        {formatCurrency(cd.daDat, locale)}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans text-sm text-neutral-600">{p.target}</dt>
                      <dd className="mt-1 font-sans text-xl font-semibold tabular-nums text-ink">
                        {formatCurrency(cd.mucTieu, locale)}
                      </dd>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={bulletin.inkBand}>
        <div className="parish-shell py-14 sm:py-18">
          <SectionHeader label={p.methodsLabel} title={p.methods} invert />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {hinhThuc.map((h) => (
              <div key={h.hinhThuc} className={`${bulletin.inkCard} p-6`}>
                <h3 className="font-serif text-2xl font-medium text-paper">{h.hinhThuc}</h3>
                <ul className="mt-4 space-y-2 border-t border-paper/15 pt-4">
                  {h.chiTiet.map((c) => (
                    <li
                      key={c}
                      className={`font-body text-[length:var(--text-body)] leading-relaxed ${bulletin.inkTextMuted}`}
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-5 font-sans text-xs text-accent-on-ink">{p.accountTemplate}</p>
        </div>
      </section>

      <section className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <h2 className="mb-6 font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink">
            {p.reports}
          </h2>
          <div className={bulletin.archiveTable}>
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-muted bg-ink text-paper">
                  <th className="px-4 py-3 font-sans text-sm font-semibold">{p.period}</th>
                  <th className="px-4 py-3 font-sans text-sm font-semibold">{p.income}</th>
                  <th className="px-4 py-3 font-sans text-sm font-semibold">{p.expense}</th>
                  <th className="px-4 py-3 font-sans text-sm font-semibold">{p.mainContent}</th>
                </tr>
              </thead>
              <tbody>
                {baoCao.map((bc) => (
                  <tr
                    key={bc.ky}
                    className="border-b border-muted transition-colors last:border-b-0 hover:bg-parish-stone"
                  >
                    <td className="px-4 py-3.5 font-sans text-sm font-semibold text-ink">{bc.ky}</td>
                    <td className="px-4 py-3.5 font-sans text-sm font-medium tabular-nums text-ink">
                      {formatCurrency(bc.thu, locale)}
                    </td>
                    <td className="px-4 py-3.5 font-sans text-sm font-medium tabular-nums text-ink">
                      {formatCurrency(bc.chi, locale)}
                    </td>
                    <td className="px-4 py-3.5 font-body text-[length:var(--text-body)] text-neutral-700">
                      {bc.noiDung}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 font-sans text-xs text-neutral-600">{p.reportTemplate}</p>
        </div>
      </section>

      <Ornament />
    </div>
  );
}
