import Link from "next/link";
import { Plus } from "lucide-react";
import { requireAdmin } from "@/lib/auth-guard";
import { getAdminArticles } from "@/lib/articles";
import {
  parseAdminArticleFilters,
  type AdminArticleSearchParams,
} from "@/lib/admin-article-filter";
import { AdminArticleList } from "@/components/admin/admin-article-list";

export default async function AdminArticlesPage({
  searchParams,
}: {
  searchParams: Promise<AdminArticleSearchParams>;
}) {
  await requireAdmin();
  const [articles, params] = await Promise.all([
    getAdminArticles(),
    searchParams,
  ]);
  const filters = parseAdminArticleFilters(params);
  const publishedCount = articles.filter(
    (article) => article.status === "published",
  ).length;
  const draftCount = articles.length - publishedCount;

  return (
    <main className="admin-page">
      <header className="admin-page-heading">
        <div>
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
            <span className="font-medium text-[var(--admin-ink)]">Bài viết</span>
          </nav>
          <h1 className="admin-title">
            Bài viết
          </h1>
          <p className="admin-description">
            Soạn, rà soát và xuất bản nội dung trên website giáo xứ.
          </p>
        </div>
        <Link
          href="/admin/bai-viet/moi"
          className="admin-btn admin-btn-primary shrink-0 self-start sm:self-auto"
        >
          <Plus aria-hidden="true" size={16} strokeWidth={2} />
          <span>Tạo bài viết</span>
        </Link>
      </header>

      <dl className="admin-overview">
        <div>
          <dt>Tổng bài</dt>
          <dd>{articles.length}</dd>
        </div>
        <div>
          <dt>Đã đăng</dt>
          <dd>{publishedCount}</dd>
        </div>
        <div>
          <dt>Bản nháp</dt>
          <dd>{draftCount}</dd>
        </div>
      </dl>

      <AdminArticleList articles={articles} initialFilters={filters} />
    </main>
  );
}
