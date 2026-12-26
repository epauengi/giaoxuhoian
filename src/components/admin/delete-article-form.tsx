"use client";

import { useFormStatus } from "react-dom";
import { Trash2 } from "lucide-react";
import { deleteArticle } from "@/app/admin/bai-viet/actions";

export function DeleteArticleForm({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  return (
    <section
      aria-labelledby="danger-zone"
      className="admin-danger-zone"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="danger-zone"
            className="font-sans text-base font-semibold text-[var(--admin-danger)]"
          >
            Xóa bài viết
          </h2>
          <p className="mt-1 max-w-lg font-sans text-sm leading-relaxed text-[var(--admin-text-muted)]">
            Xóa bài viết vĩnh viễn khỏi hệ thống. Thao tác này không thể hoàn
            tác.
          </p>
        </div>
        <form
          action={deleteArticle}
          onSubmit={(event) => {
            if (!window.confirm(`Xóa bài “${title}”? Không thể hoàn tác.`)) {
              event.preventDefault();
            }
          }}
          className="shrink-0"
        >
          <input type="hidden" name="id" value={id} />
          <DeleteButton />
        </form>
      </div>
    </section>
  );
}

function DeleteButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="admin-btn admin-btn-danger"
    >
      <Trash2 aria-hidden="true" size={15} strokeWidth={1.75} />
      <span>{pending ? "Đang xóa…" : "Xóa bài viết"}</span>
    </button>
  );
}
