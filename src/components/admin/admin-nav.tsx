"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Home, Plus } from "lucide-react";

const links = [
  { href: "/admin/bai-viet", label: "Bài viết", icon: FileText },
  { href: "/admin/bai-viet/moi", label: "Tạo bài", icon: Plus },
  { href: "/", label: "Trang chính", icon: Home },
] as const;

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Điều hướng quản trị" className="admin-nav">
      <ul>
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/admin/bai-viet"
              ? pathname === href ||
                (pathname.startsWith(`${href}/`) &&
                  pathname !== "/admin/bai-viet/moi")
              : pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
              >
                <Icon aria-hidden="true" size={16} strokeWidth={1.75} />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
