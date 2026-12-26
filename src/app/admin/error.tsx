"use client";

import Link from "next/link";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[70dvh] max-w-xl flex-col justify-center px-4 py-14 sm:px-6">
      <div className="admin-panel p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <AlertCircle
            aria-hidden="true"
            size={22}
            className="mt-0.5 shrink-0 text-[var(--admin-danger)]"
          />
          <div>
            <h1 className="admin-title">
              Không thể tải nội dung
            </h1>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--admin-text-muted)]">
              Đã xảy ra lỗi tạm thời. Thử tải lại trang; thông tin hệ thống vẫn
              được bảo vệ.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="admin-btn admin-btn-primary"
              >
                <RotateCcw aria-hidden="true" size={16} strokeWidth={1.75} />
                <span>Thử tải lại</span>
              </button>
              <Link
                href="/admin/bai-viet"
                className="admin-btn admin-btn-secondary"
              >
                Quay lại danh sách
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
