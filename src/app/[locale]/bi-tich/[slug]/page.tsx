import type { Locale } from "@/lib/i18n/config";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { BI_TICH } from "@/lib/data/bi-tich";
import { localePath } from "@/lib/i18n/routing";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedMetadata } from "@/lib/seo";
import { localize, translate } from "@/lib/i18n/content";
import bulletin from "../../bulletin.module.css";

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className={bulletin.card}>
      <h2 className="mb-4 font-serif text-2xl font-medium text-ink">{title}</h2>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 font-body text-[length:var(--text-body)] leading-relaxed text-ink">
            <span aria-hidden className="mt-2.5 block size-1.5 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function generateStaticParams() {
  return BI_TICH.flatMap((bt) => [
    { locale: "vi", slug: bt.slug },
    { locale: "en", slug: bt.slug },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = (await params).locale as Locale;
  const rawBt = BI_TICH.find((b) => b.slug === slug);
  if (!rawBt) return {};
  const bt = localize(locale, rawBt);

  return localizedMetadata(
    locale,
    `${bt.ten} | ${locale === "en" ? "Sacraments" : "Bí tích"}`,
    bt.tomTat,
    `/bi-tich/${slug}`,
  );
}

export default async function BiTichDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const path = (href: string) => localePath(locale, href);
  const p = getDictionary(locale).page.sacraments;

  const rawBt = BI_TICH.find((b) => b.slug === slug);
  if (!rawBt) notFound();
  const bt = localize(locale, rawBt);
  const index = BI_TICH.indexOf(rawBt);

  const prevBt = BI_TICH[index - 1];
  const nextBt = BI_TICH[index + 1];

  return (
    <div className={bulletin.page}>
      <section className={bulletin.routeHeader}>
        <div className="parish-shell">
          <nav aria-label={isEn ? "Breadcrumb" : "Đường dẫn"} className="mb-4 font-sans text-sm text-paper/80">
            <Link
              href={path("/bi-tich")}
              className="font-medium text-accent-on-ink underline-offset-4 hover:underline"
            >
              {isEn ? "Sacraments" : "Bí tích"}
            </Link>
            <span aria-hidden className="mx-2 text-paper/45">
              /
            </span>
            <span className="text-paper">{bt.ten}</span>
          </nav>

          <h1 className="font-serif text-[clamp(2.25rem,4.6vw,3.65rem)] font-medium leading-[1.06] tracking-[-0.025em] text-paper">
            {bt.ten}
          </h1>
          {bt.tenLatinh && (
            <p className="mt-2 font-serif text-xl italic text-accent-on-ink">{bt.tenLatinh}</p>
          )}
          <p className="mt-4 max-w-2xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
            {bt.tomTat}
          </p>
        </div>
      </section>

      <section className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <DetailBlock title={p.requirements} items={bt.dieuKien} />
              <DetailBlock title={p.documents} items={bt.hoSo} />
              <div className={bulletin.card}>
                <h2 className="mb-4 font-serif text-2xl font-medium text-ink">{p.process}</h2>
                <ol className="space-y-3.5">
                  {bt.quyTrinh.map((step, i) => (
                    <li
                      key={step}
                      className="flex gap-3.5 font-body text-[length:var(--text-body)] leading-relaxed text-ink"
                    >
                      <span className="font-serif text-lg font-semibold tabular-nums text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              {bt.lich && (
                <div className="rounded-2xl bg-ink p-6 text-paper">
                  <p className="font-sans text-sm font-medium text-accent-on-ink">
                    {p.celebration}
                  </p>
                  <p className="mt-2 font-serif text-xl font-medium leading-snug text-paper">
                    {bt.lich}
                  </p>
                </div>
              )}
              <div className={`${bulletin.bulletinSill} p-6`}>
                <p className="font-sans text-sm font-semibold text-accent">{p.contact}</p>
                <p className="mt-2 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                  {bt.lienHe}
                </p>
                <ButtonLink
                  href={path("/lien-he?chu-de=bi-tich")}
                  variant="secondary"
                  className="mt-5 w-full"
                >
                  {p.sendQuestion}
                </ButtonLink>
              </div>
              <p className="font-sans text-xs text-neutral-600">{p.template}</p>
            </aside>
          </div>
        </div>
      </section>

      <nav aria-label={p.other} className="border-b border-muted">
        <div className="parish-shell grid grid-cols-1 gap-4 py-8 sm:grid-cols-2">
          {prevBt ? (
            <Link href={path(`/bi-tich/${prevBt.slug}`)} className={`${bulletin.card} ${bulletin.cardLink}`}>
              <p className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-accent">
                <ArrowLeft aria-hidden size={15} />
                <span>{p.previous}</span>
              </p>
              <p className="mt-1.5 font-serif text-xl font-medium text-ink">
                {translate(locale, prevBt.ten)}
              </p>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
          {nextBt ? (
            <Link
              href={path(`/bi-tich/${nextBt.slug}`)}
              className={`${bulletin.card} ${bulletin.cardLink} sm:text-right`}
            >
              <p className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-accent">
                <span>{p.next}</span>
                <ArrowRight aria-hidden size={15} />
              </p>
              <p className="mt-1.5 font-serif text-xl font-medium text-ink">
                {translate(locale, nextBt.ten)}
              </p>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
        </div>
      </nav>
    </div>
  );
}
