import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { auth } from "@/../auth";
import { logoutAction } from "./actions";
import { AdminNav } from "@/components/admin/admin-nav";
import { NepHienMark } from "@/components/admin/admin-controls";
import "../globals.css";
import "../admin-theme.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Quản trị",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const isAdmin = session?.user?.id === "admin" && session.user.role === "admin";

  return (
    <html
      lang="vi"
      className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="admin-site">
        <a href="#main-content" className="admin-skip-link">
          Bỏ qua đến nội dung
        </a>
        {isAdmin && (
          <header className="admin-header">
            <div className="admin-header-inner">
              <Link href="/admin" className="admin-brand">
                <NepHienMark />
                <span>
                  <strong>Giáo xứ Hội An</strong>
                  <span>Quản trị nội dung</span>
                </span>
              </Link>
              <div className="admin-account">
                <span className="admin-session-label">Phiên quản trị</span>
                <form action={logoutAction}>
                  <button type="submit" className="admin-header-action">
                    <LogOut aria-hidden="true" size={16} strokeWidth={1.75} />
                    <span>Đăng xuất</span>
                  </button>
                </form>
              </div>
              <AdminNav />
            </div>
          </header>
        )}
        <div
          id="main-content"
          tabIndex={-1}
          className="admin-content"
        >
          {children}
        </div>
      </body>
    </html>
  );
}
