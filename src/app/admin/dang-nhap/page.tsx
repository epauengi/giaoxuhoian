import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { NepHienMark } from "@/components/admin/admin-controls";

export const metadata: Metadata = {
  title: "Đăng nhập quản trị",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="admin-login">
      <div className="admin-login-shell">
        <section className="admin-login-story" aria-labelledby="login-welcome">
          <Link href="/" className="admin-brand">
            <NepHienMark />
            <span>
              <strong>Giáo xứ Hội An</strong>
              <span>Quản trị nội dung</span>
            </span>
          </Link>
          <div>
            <h2 id="login-welcome">Cùng chăm chút từng bản tin giáo xứ.</h2>
            <p>Không gian làm việc dành cho Ban Truyền thông: soạn bài, rà soát và chia sẻ với cộng đoàn.</p>
          </div>
          <Link href="/" className="admin-login-back" aria-label="Về trang chính" title="Về trang chính">
            <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.75} />
            <span>Về trang chính</span>
          </Link>
        </section>
        <LoginForm />
      </div>
    </main>
  );
}
