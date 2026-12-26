"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Link from "next/link";
import { useActionState } from "react";
import { AlertCircle, ArrowLeft, Save } from "lucide-react";
import {
  AdminField,
  AdminInput,
  AdminSelect,
  AdminTextarea,
} from "@/components/admin/admin-controls";
import type { ArticleKind, ArticleStatus, BaiViet } from "@/lib/article-types";
import { CATEGORY_LABELS } from "@/lib/article-types";
import { slugifyArticleTitle } from "@/lib/article-slug";
import type { ArticleActionState } from "@/app/admin/bai-viet/actions";

const initialState: ArticleActionState = {};
const SLUG_MODES = ["suggested", "current", "custom"] as const;
type SlugMode = (typeof SLUG_MODES)[number];

const categoryByKind: Record<ArticleKind, readonly string[]> = {
  "bai-viet": ["thong-bao", "sinh-hoat", "giao-hoi", "cao-pho", "rao-hon-phoi"],
  "suy-niem": ["suy-niem", "suy-niem-hang-ngay", "suy-niem-chua-nhat"],
};

const fieldLabels: Record<string, string> = {
  kind: "Nhóm",
  status: "Trạng thái",
  title: "Tiêu đề",
  slug: "Đường dẫn bài viết",
  date: "Ngày",
  category: "Chuyên mục",
  author: "Tác giả",
  tags: "Thẻ",
  summary: "Tóm tắt",
  content: "Nội dung Markdown",
};

export function ArticleForm({
  article,
  action,
}: {
  article?: BaiViet;
  action: (
    previous: ArticleActionState,
    formData: FormData,
  ) => Promise<ArticleActionState>;
}) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const [kind, setKind] = useState<ArticleKind>(article?.kind ?? "bai-viet");
  const [status, setStatus] = useState<ArticleStatus>(article?.status ?? "draft");
  const [category, setCategory] = useState(
    article?.category ?? categoryByKind["bai-viet"][0],
  );
  const [title, setTitle] = useState(article?.title ?? "");
  const [slug, setSlug] = useState(article?.slug ?? "");
  const [slugMode, setSlugMode] = useState<SlugMode>(
    article?.slug ? "current" : "suggested",
  );
  const summaryRef = useRef<HTMLDivElement>(null);
  const slugEditRef = useRef<HTMLInputElement>(null);
  const fieldErrors = state.fieldErrors ?? {};
  const hasErrors = Boolean(state.formError || Object.keys(fieldErrors).length);
  const categories = categoryByKind[kind];
  const suggestedSlug = slugifyArticleTitle(title);
  const submittedSlug = slugMode === "suggested" ? suggestedSlug : slug;
  const isCustomSlug = slugMode === "custom";

  useEffect(() => {
    if (hasErrors) summaryRef.current?.focus();
  }, [hasErrors, state]);

  const errorFor = (field: string) => fieldErrors[field]?.[0];
  const describedBy = (id: string, field: string, hasHint = false) => {
    const ids = [];
    if (hasHint) ids.push(`${id}-hint`);
    if (errorFor(field)) ids.push(`${id}-error`);
    return ids.length ? ids.join(" ") : undefined;
  };

  const updateTitle = (nextTitle: string) => {
    setTitle(nextTitle);
    if (slugMode === "suggested") setSlug(slugifyArticleTitle(nextTitle));
  };

  const changeSlugMode = (nextMode: SlugMode) => {
    setSlugMode(nextMode);
    if (nextMode === "suggested") setSlug(suggestedSlug);
    if (nextMode === "current") setSlug(article?.slug ?? suggestedSlug);
    if (nextMode === "custom") {
      requestAnimationFrame(() => slugEditRef.current?.focus());
    }
  };

  const selectSlugMode = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextMode = event.target.value;
    if (SLUG_MODES.includes(nextMode as SlugMode)) {
      changeSlugMode(nextMode as SlugMode);
    }
  };

  const updateSlug = (nextSlug: string) => {
    setSlug(nextSlug);
    if (slugMode !== "custom") setSlugMode("custom");
  };

  const changeKind = (nextKind: ArticleKind) => {
    setKind(nextKind);
    if (!categoryByKind[nextKind].includes(category)) {
      setCategory(categoryByKind[nextKind][0]);
    }
  };

  return (
    <form action={formAction} aria-busy={pending} className="space-y-6">
      {article?.id && <input type="hidden" name="id" value={article.id} />}
      {article?.updatedAt && (
        <input type="hidden" name="updatedAt" value={article.updatedAt} />
      )}

      {hasErrors && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="admin-alert p-4 sm:p-5"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              aria-hidden="true"
              size={18}
              className="mt-0.5 shrink-0"
            />
            <div>
              <p className="font-sans text-sm font-semibold">
                Chưa thể lưu bài viết
              </p>
              <p className="mt-1 font-sans text-sm">
                Kiểm tra các mục được đánh dấu rồi thử lại.
              </p>
              {state.formError && (
                <p className="mt-2 font-sans text-sm font-semibold">
                  {state.formError}
                </p>
              )}
              {Object.keys(fieldErrors).length > 0 && (
                <ul className="mt-2.5 list-disc space-y-1 pl-4 font-sans text-sm">
                  {Object.entries(fieldErrors).flatMap(([field, errors]) =>
                    errors.map((error, index) => (
                      <li key={`${field}-${index}`}>
                        <a
                          href={`#article-${field}`}
                          className="underline underline-offset-2 hover:opacity-80"
                        >
                          {fieldLabels[field] ?? field}: {error}
                        </a>
                      </li>
                    )),
                  )}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(18rem,0.8fr)] lg:items-start">
        <section
          aria-labelledby="editor-content-heading"
          className="admin-panel p-5 sm:p-6"
        >
          <div className="admin-section-heading">
            <h2 id="editor-content-heading">Nội dung bài viết</h2>
            <p>Tiêu đề, tóm tắt và phần nội dung hiển thị với người đọc.</p>
          </div>
          <div className="mt-6 space-y-6">
            <AdminField label="Tiêu đề" htmlFor="article-title" required>
              <AdminInput
                id="article-title"
                name="title"
                value={title}
                onChange={(event) => updateTitle(event.target.value)}
                maxLength={200}
                className="admin-title-input"
                required
                aria-invalid={Boolean(errorFor("title"))}
                aria-describedby={describedBy("article-title", "title")}
              />
              <FieldError field="title" error={errorFor("title")} />
            </AdminField>

            <AdminField label="Tóm tắt" htmlFor="article-summary" required>
              <AdminTextarea
                id="article-summary"
                name="summary"
                defaultValue={article?.summary}
                maxLength={500}
                required
                aria-invalid={Boolean(errorFor("summary"))}
                aria-describedby={describedBy("article-summary", "summary", true)}
              />
              <p
                id="article-summary-hint"
                className="mt-1.5 font-sans text-xs leading-relaxed text-[var(--admin-text-subtle)]"
              >
                Một đoạn ngắn giúp người đọc biết bài viết nói về điều gì.
              </p>
              <FieldError field="summary" error={errorFor("summary")} />
            </AdminField>

            <AdminField
              label="Nội dung Markdown"
              htmlFor="article-content"
              required
            >
              <AdminTextarea
                id="article-content"
                name="content"
                defaultValue={article?.content}
                maxLength={500000}
                className="admin-markdown"
                required
                aria-invalid={Boolean(errorFor("content"))}
                aria-describedby={describedBy("article-content", "content", true)}
              />
              <p
                id="article-content-hint"
                className="mt-1.5 font-sans text-xs leading-relaxed text-[var(--admin-text-subtle)]"
              >
                Dùng Markdown cơ bản. Không hỗ trợ HTML, JSX, import hoặc biểu
                thức JavaScript.
              </p>
              <FieldError field="content" error={errorFor("content")} />
            </AdminField>
          </div>
        </section>

        <section
          aria-labelledby="editor-meta-heading"
          className="admin-panel p-5 sm:p-6 lg:sticky lg:top-6"
        >
          <div className="admin-section-heading">
            <h2 id="editor-meta-heading">Thông tin đăng</h2>
            <p>Chọn chuyên mục, trạng thái và đường dẫn bài viết.</p>
          </div>
          <div className="mt-6 space-y-5">
            <AdminField label="Nhóm" htmlFor="article-kind" required>
              <AdminSelect
                id="article-kind"
                name="kind"
                value={kind}
                onChange={(event) => changeKind(event.target.value as ArticleKind)}
                required
                aria-invalid={Boolean(errorFor("kind"))}
                aria-describedby={describedBy("article-kind", "kind")}
              >
                <option value="bai-viet">Bài viết</option>
                <option value="suy-niem">Suy niệm</option>
              </AdminSelect>
              <FieldError field="kind" error={errorFor("kind")} />
            </AdminField>

            <AdminField label="Chuyên mục" htmlFor="article-category" required>
              <AdminSelect
                id="article-category"
                name="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                required
                aria-invalid={Boolean(errorFor("category"))}
                aria-describedby={describedBy("article-category", "category")}
              >
                {categories.map((value) => (
                  <option key={value} value={value}>
                    {CATEGORY_LABELS[value] ?? value}
                  </option>
                ))}
              </AdminSelect>
              <FieldError field="category" error={errorFor("category")} />
            </AdminField>

            <AdminField label="Trạng thái" htmlFor="article-status" required>
              <AdminSelect
                id="article-status"
                name="status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as ArticleStatus)
                }
                required
                aria-invalid={Boolean(errorFor("status"))}
                aria-describedby={describedBy("article-status", "status")}
              >
                <option value="draft">Bản nháp</option>
                <option value="published">Đã đăng</option>
              </AdminSelect>
              <FieldError field="status" error={errorFor("status")} />
            </AdminField>

            <AdminField label="Ngày" htmlFor="article-date" required>
              <AdminInput
                id="article-date"
                name="date"
                type="date"
                defaultValue={article?.date}
                className="font-mono tabular-nums"
                required
                aria-invalid={Boolean(errorFor("date"))}
                aria-describedby={describedBy("article-date", "date")}
              />
              <FieldError field="date" error={errorFor("date")} />
            </AdminField>

            <AdminField label="Tác giả" htmlFor="article-author" required>
              <AdminInput
                id="article-author"
                name="author"
                defaultValue={article?.author}
                maxLength={120}
                required
                aria-invalid={Boolean(errorFor("author"))}
                aria-describedby={describedBy("article-author", "author")}
              />
              <FieldError field="author" error={errorFor("author")} />
            </AdminField>

            <AdminField
              label="Đường dẫn bài viết"
              htmlFor="article-slug"
              required
            >
              <AdminSelect
                id="article-slug"
                value={slugMode}
                onChange={selectSlugMode}
                aria-invalid={Boolean(errorFor("slug"))}
                aria-describedby={describedBy("article-slug", "slug", true)}
              >
                {article?.slug && (
                  <option value="current">Giữ đường dẫn hiện tại</option>
                )}
                <option value="suggested">Tạo từ tiêu đề</option>
                <option value="custom">Tự nhập đường dẫn</option>
              </AdminSelect>
              {!isCustomSlug && (
                <input type="hidden" name="slug" value={submittedSlug} />
              )}
              {isCustomSlug && (
                <AdminInput
                  ref={slugEditRef}
                  id="article-custom-slug"
                  name="slug"
                  aria-label="Đường dẫn tùy chỉnh"
                  value={slug}
                  onChange={(event) => updateSlug(event.target.value)}
                  maxLength={120}
                  pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                  required
                  aria-invalid={Boolean(errorFor("slug"))}
                  aria-describedby={describedBy(
                    "article-custom-slug",
                    "slug",
                    true,
                  )}
                  className="mt-2.5 font-mono"
                />
              )}
              <p
                id="article-slug-hint"
                className="mt-1.5 break-words font-sans text-xs leading-relaxed text-[var(--admin-text-subtle)]"
              >
                {article?.status === "published"
                  ? "Đổi đường dẫn bài đã đăng có thể làm hỏng liên kết cũ."
                  : "Đường dẫn được tạo từ tiêu đề, giúp người đọc nhận ra địa chỉ bài viết."}
              </p>
              <p
                aria-live="polite"
                className="admin-slug-preview"
              >
                Xem trước:{" "}
                {submittedSlug ? `/${submittedSlug}` : "chưa có đường dẫn"}
              </p>
              <FieldError field="slug" error={errorFor("slug")} />
            </AdminField>

            <AdminField
              label="Thẻ (phân tách bằng dấu phẩy)"
              htmlFor="article-tags"
            >
              <AdminInput
                id="article-tags"
                name="tags"
                defaultValue={article?.tags.join(", ")}
                maxLength={500}
                aria-invalid={Boolean(errorFor("tags"))}
                aria-describedby={describedBy("article-tags", "tags", true)}
              />
              <p
                id="article-tags-hint"
                className="mt-1.5 font-sans text-xs leading-relaxed text-[var(--admin-text-subtle)]"
              >
                Tối đa 12 thẻ, giúp tìm lại nội dung.
              </p>
              <FieldError field="tags" error={errorFor("tags")} />
            </AdminField>
          </div>
        </section>
      </div>

      <div className="admin-savebar">
        <Link href="/admin/bai-viet" className="admin-text-action">
          <ArrowLeft aria-hidden="true" size={15} strokeWidth={1.75} />
          <span>Danh sách</span>
        </Link>
        <p aria-live="polite" className="admin-save-note">
          {pending
            ? "Đang lưu thay đổi…"
            : status === "published"
              ? "Bài viết sẽ hiển thị công khai sau khi lưu."
              : "Bản nháp chưa hiển thị trên trang chính."}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="admin-btn admin-btn-primary"
        >
          <Save aria-hidden="true" size={16} strokeWidth={1.75} />
          {pending
            ? "Đang lưu…"
            : status === "published"
              ? "Lưu và đăng"
              : "Lưu bản nháp"}
        </button>
      </div>
    </form>
  );
}

function FieldError({ field, error }: { field: string; error?: string }) {
  if (!error) return null;
  return (
    <p
      id={`article-${field}-error`}
      className="mt-1.5 font-sans text-xs font-medium text-[var(--admin-danger)]"
    >
      {error}
    </p>
  );
}
