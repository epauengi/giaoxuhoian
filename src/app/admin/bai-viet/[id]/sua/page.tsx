import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { requireAdmin } from "@/lib/auth-guard";
import { getAdminArticleById } from "@/lib/articles";
import { ArticleForm } from "@/components/admin/article-form";
import { updateArticle } from "@/app/admin/bai-viet/actions";
import { DeleteArticleForm } from "@/components/admin/delete-article-form";
import { AdminStatusBadge } from "@/components/admin/admin-controls";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const article = await getAdminArticleById(id);
  if (!article) notFound();

  const previewPath =
    article.kind === "bai-viet"
      ? `/tin-tuc/${article.slug}`
      : `/loi-chua/${article.slug}`;

  return (
    <main className="admin-page">
      <header className="admin-page-heading">
        <div className="min-w-0">
          <nav
            aria-label="Đường dẫn"
            className="admin-breadcrumb"
          >
            <Link href="/admin">
              Quản trị
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <Link href="/admin/bai-viet">
              Bài viết
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span className="font-medium text-[var(--admin-ink)]">
              Chỉnh sửa
            </span>
          </nav>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="admin-title max-w-4xl">
              {article.title}
            </h1>
            <AdminStatusBadge status={article.status} />
          </div>
          <p className="mt-1.5 break-all font-mono text-xs text-[var(--admin-text-subtle)]">
            /{article.slug}
          </p>
        </div>

        {article.status === "published" && (
          <Link
            href={previewPath}
            target="_blank"
            rel="noreferrer"
            className="admin-btn admin-btn-secondary shrink-0 self-start sm:self-auto"
          >
            <ExternalLink aria-hidden="true" size={15} strokeWidth={1.75} />
            <span>Xem bài viết</span>
          </Link>
        )}
      </header>

      <ArticleForm article={article} action={updateArticle} />
      <DeleteArticleForm id={article.id!} title={article.title} />
    </main>
  );
}
