"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Edit3, ExternalLink, FileText, Plus, Search, X } from "lucide-react";
import {
  AdminField,
  AdminInput,
  AdminSelect,
  AdminStatusBadge,
} from "@/components/admin/admin-controls";
import { CATEGORY_LABELS, type BaiViet } from "@/lib/article-types";
import {
  filterAdminArticles,
  type AdminArticleFilters,
} from "@/lib/admin-article-filter";
import { cn } from "@/lib/utils";

const kindLabels = { "bai-viet": "Bài viết", "suy-niem": "Suy niệm" } as const;

const categoryByKind = {
  "bai-viet": ["thong-bao", "sinh-hoat", "giao-hoi", "cao-pho", "rao-hon-phoi"],
  "suy-niem": ["suy-niem", "suy-niem-hang-ngay", "suy-niem-chua-nhat"],
} as const;

function formatArticleDate(date: string) {
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function AdminArticleList({
  articles,
  initialFilters = {},
}: {
  articles: BaiViet[];
  initialFilters?: AdminArticleFilters;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<AdminArticleFilters>(initialFilters);

  const filteredArticles = useMemo(
    () => filterAdminArticles(articles, filters),
    [articles, filters],
  );
  const hasFilters = Boolean(
    filters.q || filters.status || filters.kind || filters.category,
  );

  const availableCategories = useMemo(() => {
    if (!filters.kind) return Object.entries(CATEGORY_LABELS);
    const allowed = categoryByKind[filters.kind];
    return Object.entries(CATEGORY_LABELS).filter(([key]) =>
      allowed.includes(key as never),
    );
  }, [filters.kind]);

  const navigateWithFilters = (next: AdminArticleFilters) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const key of ["q", "status", "kind", "category"] as const) {
      const value = next[key];
      if (value) params.set(key, value);
      else params.delete(key);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const setFilter = (key: keyof AdminArticleFilters, value: string) => {
    const next = { ...filters };
    if (value) next[key] = value as never;
    else delete next[key];
    if (
      key === "kind" &&
      next.category &&
      !categoryByKind[value as keyof typeof categoryByKind]?.includes(
        next.category as never,
      )
    ) {
      delete next.category;
    }
    setFilters(next);
    navigateWithFilters(next);
  };

  const clearFilters = () => {
    setFilters({});
    navigateWithFilters({});
  };

  return (
    <section aria-label="Danh sách bài viết" className="mt-6">
      <div className="admin-panel admin-filter-panel">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,11rem))]">
          <AdminField label="Tìm kiếm" htmlFor="filter-q">
            <div className="admin-search">
              <Search
                aria-hidden="true"
                size={16}
              />
              <AdminInput
                id="filter-q"
                value={filters.q ?? ""}
                onChange={(event) => setFilter("q", event.target.value)}
                placeholder="Tiêu đề, tác giả, đường dẫn…"
              />
              {filters.q && (
                <button
                  type="button"
                  onClick={() => setFilter("q", "")}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="admin-search-clear"
                >
                  <X aria-hidden="true" size={15} />
                </button>
              )}
            </div>
          </AdminField>

          <AdminField label="Trạng thái" htmlFor="filter-status">
            <AdminSelect
              id="filter-status"
              value={filters.status ?? ""}
              onChange={(event) => setFilter("status", event.target.value)}
            >
              <option value="">Mọi trạng thái</option>
              <option value="published">Đã đăng</option>
              <option value="draft">Bản nháp</option>
            </AdminSelect>
          </AdminField>

          <AdminField label="Nhóm" htmlFor="filter-kind">
            <AdminSelect
              id="filter-kind"
              value={filters.kind ?? ""}
              onChange={(event) => setFilter("kind", event.target.value)}
            >
              <option value="">Mọi nhóm</option>
              <option value="bai-viet">Bài viết</option>
              <option value="suy-niem">Suy niệm</option>
            </AdminSelect>
          </AdminField>

          <AdminField label="Chuyên mục" htmlFor="filter-category">
            <AdminSelect
              id="filter-category"
              value={filters.category ?? ""}
              onChange={(event) => setFilter("category", event.target.value)}
            >
              <option value="">Mọi chuyên mục</option>
              {availableCategories.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </AdminSelect>
          </AdminField>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--admin-border)] pt-3">
          <p
            aria-live="polite"
            className="text-sm text-[var(--admin-text-muted)]"
          >
            Hiển thị{" "}
            <strong className="font-semibold tabular-nums text-[var(--admin-ink)]">
              {filteredArticles.length}
            </strong>
            /
            <span className="tabular-nums">{articles.length}</span> bài viết
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="admin-text-action"
            >
              <X aria-hidden="true" size={14} />
              <span>Xóa bộ lọc</span>
            </button>
          )}
        </div>
      </div>

      {filteredArticles.length > 0 ? (
        <>
          <div className="admin-panel admin-table-panel mt-5 hidden lg:block">
            <table className="admin-table">
              <caption className="sr-only">Các bài viết trong hệ thống</caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-3 font-sans text-xs font-semibold"
                  >
                    Tiêu đề
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-sans text-xs font-semibold"
                  >
                    Nhóm
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-sans text-xs font-semibold"
                  >
                    Trạng thái
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-sans text-xs font-semibold"
                  >
                    Ngày đăng
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-right font-sans text-xs font-semibold"
                  >
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--admin-border)]">
                {filteredArticles.map((article) => (
                  <DesktopArticleRow key={article.id} article={article} />
                ))}
              </tbody>
            </table>
          </div>

          <div className="admin-panel mt-5 divide-y divide-[var(--admin-border)] lg:hidden">
            {filteredArticles.map((article) => (
              <MobileArticleRow key={article.id} article={article} />
            ))}
          </div>
        </>
      ) : (
        <div className="admin-panel admin-empty mt-5">
          <FileText
            aria-hidden="true"
            className="mx-auto text-[var(--admin-text-subtle)]"
            size={28}
            strokeWidth={1.5}
          />
          <h2 className="mt-3 font-sans text-lg font-semibold text-[var(--admin-ink)]">
            {articles.length === 0
              ? "Chưa có bài viết nào"
              : "Không tìm thấy bài viết"}
          </h2>
          <p className="mx-auto mt-1.5 max-w-md font-sans text-sm leading-relaxed text-[var(--admin-text-muted)]">
            {articles.length === 0
              ? "Bắt đầu bằng cách tạo bài viết hoặc bài suy niệm đầu tiên."
              : "Thử từ khóa khác hoặc xóa bộ lọc để xem toàn bộ nội dung."}
          </p>
          {articles.length === 0 ? (
            <Link
              href="/admin/bai-viet/moi"
              className="admin-btn admin-btn-primary mt-5"
            >
              <Plus aria-hidden="true" size={16} strokeWidth={2} />
              <span>Tạo bài viết</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={clearFilters}
              className="admin-btn admin-btn-secondary mt-5"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      )}
    </section>
  );
}

function DesktopArticleRow({ article }: { article: BaiViet }) {
  return (
    <tr>
      <td className="max-w-md">
        <Link
          href={`/admin/bai-viet/${article.id}/sua`}
          className="admin-article-title"
        >
          {article.title}
        </Link>
        <p
          className="mt-1 break-all font-mono text-xs text-[var(--admin-text-subtle)]"
          aria-label={`Đường dẫn: ${article.slug}`}
        >
          /{article.slug}
        </p>
        <p className="mt-1.5 break-words font-sans text-xs text-[var(--admin-text-muted)]">
          {CATEGORY_LABELS[article.category] ?? article.category}
          {article.author ? ` · ${article.author}` : ""}
        </p>
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 font-sans text-sm text-[var(--admin-ink)]">
        {kindLabels[article.kind]}
      </td>
      <td className="px-4 py-3.5">
        <AdminStatusBadge status={article.status} />
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs tabular-nums text-[var(--admin-text-muted)]">
        {formatArticleDate(article.date)}
      </td>
      <td className="px-4 py-3.5">
        <ArticleActions article={article} align="right" />
      </td>
    </tr>
  );
}

function MobileArticleRow({ article }: { article: BaiViet }) {
  return (
    <article className="admin-mobile-article">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <AdminStatusBadge status={article.status} />
        <time
          dateTime={article.date}
          className="font-mono text-xs tabular-nums text-[var(--admin-text-muted)]"
        >
          {formatArticleDate(article.date)}
        </time>
      </div>
      <Link
        href={`/admin/bai-viet/${article.id}/sua`}
        className="admin-article-title mt-2.5"
      >
        {article.title}
      </Link>
      <p
        className="mt-1 break-all font-mono text-xs text-[var(--admin-text-subtle)]"
        aria-label={`Đường dẫn: ${article.slug}`}
      >
        /{article.slug}
      </p>
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--admin-border)] pt-3">
        <p className="font-sans text-xs text-[var(--admin-text-muted)]">
          {kindLabels[article.kind]} ·{" "}
          {CATEGORY_LABELS[article.category] ?? article.category}
        </p>
        <ArticleActions article={article} />
      </div>
    </article>
  );
}

function ArticleActions({
  article,
  align = "left",
}: {
  article: BaiViet;
  align?: "left" | "right";
}) {
  const previewPath =
    article.kind === "bai-viet"
      ? `/tin-tuc/${article.slug}`
      : `/loi-chua/${article.slug}`;
  return (
    <div
      className={cn("flex flex-wrap items-center gap-2", align === "right" && "justify-end")}
    >
      <Link
        href={`/admin/bai-viet/${article.id}/sua`}
        className="admin-btn admin-btn-secondary"
        aria-label={`Sửa bài: ${article.title}`}
      >
        <Edit3 aria-hidden="true" size={14} strokeWidth={1.75} />
        <span>Sửa</span>
      </Link>
      {article.status === "published" && (
        <Link
          href={previewPath}
          target="_blank"
          rel="noreferrer"
          className="admin-text-action"
          aria-label={`Xem bài: ${article.title} (mở tab mới)`}
        >
          <ExternalLink aria-hidden="true" size={14} strokeWidth={1.75} />
          <span>Xem</span>
        </Link>
      )}
    </div>
  );
}
