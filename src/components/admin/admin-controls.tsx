import type { ComponentProps } from "react";
import type { ArticleStatus } from "@/lib/article-types";
import { cn } from "@/lib/utils";

export function NepHienMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        fillRule="evenodd"
        d="M105 63L123 49V40H113V30H123V20H133V30H143V40H133V49L151 63V84H176V116L232 158L226 166L216 159V223H189.5V199.25Q189.5 189.01 177 183Q164.5 189.01 164.5 199.25V223H140.5V199.25Q140.5 189.01 128 183Q115.5 189.01 115.5 199.25V223H91.5V199.25Q91.5 189.01 79 183Q66.5 189.01 66.5 199.25V223H40V159L30 166L24 158L80 116V84H105ZM119.5 86V77Q119.5 69.44 128 65Q136.5 69.44 136.5 77V86ZM117 150V127Q117 116.29 128 110Q139 116.29 139 127V150ZM53 170L79 159L103.5 169L128 159L152.5 169L177 159L203 170V179L177 169L152.5 179L128 169L103.5 179L79 169L53 179Z"
      />
    </svg>
  );
}

export function AdminField({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="admin-field-label"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[var(--admin-danger)]">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

export function AdminInput({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn("admin-control", className)} {...props} />;
}

export function AdminSelect({ className, ...props }: ComponentProps<"select">) {
  return <select className={cn("admin-control", className)} {...props} />;
}

export function AdminTextarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn("admin-control min-h-28 py-2.5", className)}
      {...props}
    />
  );
}

const statusLabels: Record<ArticleStatus, string> = {
  published: "Đã đăng",
  draft: "Bản nháp",
};

export function AdminStatusBadge({ status }: { status: ArticleStatus }) {
  const isPublished = status === "published";
  return (
    <span
      className={cn(
        "admin-status",
        isPublished
          ? "admin-status-published"
          : "admin-status-draft",
      )}
    >
      <span aria-hidden="true" className="admin-status-dot" />
      {statusLabels[status]}
    </span>
  );
}
