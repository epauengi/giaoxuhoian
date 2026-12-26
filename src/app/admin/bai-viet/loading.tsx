function Skeleton({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`admin-skeleton motion-safe:animate-pulse ${className}`}
    />
  );
}

export default function ArticlesLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Đang tải danh sách bài viết"
      className="admin-page"
    >
      <div className="admin-page-heading">
        <div>
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="mt-2.5 h-8 w-40" />
          <Skeleton className="mt-2 h-4 w-72 max-w-full" />
        </div>
        <Skeleton className="h-11 w-36" />
      </div>

      <div className="admin-overview">
        <div>
          <Skeleton className="h-3.5 w-14" />
          <Skeleton className="mt-2 h-6 w-10" />
        </div>
        <div>
          <Skeleton className="h-3.5 w-14" />
          <Skeleton className="mt-2 h-6 w-10" />
        </div>
        <div>
          <Skeleton className="h-3.5 w-16" />
          <Skeleton className="mt-2 h-6 w-10" />
        </div>
      </div>

      <div className="admin-panel admin-filter-panel mt-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,11rem))]">
          <Skeleton className="h-11" />
          <Skeleton className="h-11" />
          <Skeleton className="h-11" />
          <Skeleton className="h-11" />
        </div>
        <div className="mt-4 border-t border-[var(--admin-border)] pt-3">
          <Skeleton className="h-4 w-36" />
        </div>
      </div>

      <div className="admin-panel mt-5 hidden overflow-hidden lg:block">
        <div className="border-b border-[var(--admin-border)] bg-[var(--admin-surface-alt)] px-4 py-3">
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="divide-y divide-[var(--admin-border)] px-4">
          <div className="py-4">
            <Skeleton className="h-12 w-full" />
          </div>
          <div className="py-4">
            <Skeleton className="h-12 w-full" />
          </div>
          <div className="py-4">
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>

      <div className="admin-panel mt-5 divide-y divide-[var(--admin-border)] lg:hidden">
        <div className="p-4">
          <Skeleton className="h-28 w-full" />
        </div>
        <div className="p-4">
          <Skeleton className="h-28 w-full" />
        </div>
      </div>
    </main>
  );
}
