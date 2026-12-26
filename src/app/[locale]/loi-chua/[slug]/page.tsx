import type { Locale } from "@/lib/i18n/config";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { CopyButton } from "@/components/ui/copy-button";
import { getPublishedArticleBySlug } from "@/lib/articles";
import { formatDate } from "@/lib/article-types";
import { localePath } from "@/lib/i18n/routing";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedMetadata } from "@/lib/seo";
import bulletin from "../../bulletin.module.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = (await params).locale as Locale;
  const bai = await getPublishedArticleBySlug(locale, "suy-niem", slug);
  if (!bai) return {};
  return localizedMetadata(locale, bai.title, bai.summary, `/loi-chua/${slug}`);
}

export default async function SuyNiemPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await params;
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const bai = await getPublishedArticleBySlug(locale, "suy-niem", slug);
  if (!bai) notFound();
  const d = getDictionary(locale);
  const category = d.category;
  const catLabel = Object.hasOwn(category, bai.category)
    ? category[bai.category as keyof typeof category]
    : bai.category;

  return (
    <article className={bulletin.page}>
      <ReadingProgress />

      <header className={bulletin.routeHeader}>
        <div className="parish-shell">
          <nav aria-label={isEn ? "Breadcrumb" : "Đường dẫn"} className="mb-4 font-sans text-sm text-paper/80">
            <Link
              href={localePath(locale, "/loi-chua")}
              className="font-medium text-accent-on-ink underline-offset-4 hover:underline"
            >
              {d.article.word}
            </Link>
            <span aria-hidden className="mx-2 text-paper/45">
              /
            </span>
            <span className="text-paper">{catLabel}</span>
          </nav>

          <h1 className="max-w-4xl font-serif text-[clamp(2rem,4.5vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.025em] text-paper">
            {bai.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-sm text-paper/80">
            <time dateTime={bai.date} className="font-semibold tabular-nums text-accent-on-ink">
              {formatDate(bai.date, locale)}
            </time>
            <span>{bai.author}</span>
          </div>

          {bai.summary && (
            <p className="mt-5 max-w-2xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
              {bai.summary}
            </p>
          )}
        </div>
      </header>

      <div className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          {isEn && bai.locale !== "en" && (
            <p className={`${bulletin.emptyNotice} mb-6 max-w-3xl p-4 font-body text-sm text-ink`}>
              This article is currently available in Vietnamese only.
            </p>
          )}
          <div className={`${bulletin.articleBody} max-w-4xl`}>
            <div lang={bai.locale} className="prose-newsprint text-ink">
              <MDXRemote
                source={bai.content}
                options={{ blockJS: true, blockDangerousJS: true, mdxOptions: { format: "md" } }}
              />
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-muted pt-6">
              <Link
                href={localePath(locale, "/loi-chua")}
                className="inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                <ArrowLeft aria-hidden size={16} />
                {isEn ? "Back to Word of God" : "Trở về trang Lời Chúa"}
              </Link>
              <CopyButton
                copyCurrentUrl
                label={isEn ? "Copy link" : "Sao chép liên kết"}
                copiedLabel={isEn ? "Copied" : "Đã sao chép"}
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
