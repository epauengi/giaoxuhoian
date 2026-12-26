import Link from "next/link";
import { requireAdmin } from "@/lib/auth-guard";
import { ArticleForm } from "@/components/admin/article-form";
import { createArticle } from "@/app/admin/bai-viet/actions";

export default async function NewArticlePage() {
  await requireAdmin();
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
          <span className="font-medium text-[var(--admin-ink)]">Tạo mới</span>
        </nav>
        <h1 className="admin-title">
          Tạo bài viết
        </h1>
        <p className="admin-description">
          Chuẩn bị nội dung, chọn trạng thái, rồi lưu bản nháp hoặc đăng ngay.
        </p>
        </div>
      </header>
      <ArticleForm action={createArticle} />
    </main>
  );
}
