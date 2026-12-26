import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowLeft, Clock, Newspaper } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { LOCALE_COOKIE } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";
import bulletin from "./bulletin.module.css";

export default async function NotFound() {
  const locale = (await cookies()).get(LOCALE_COOKIE)?.value === "en" ? "en" : "vi";
  const isEn = locale === "en";
  const path = (href: string) => localePath(locale, href);

  return (
    <div className={bulletin.page}>
      <section className={`${bulletin.routeHeader} ${bulletin.statePanel}`}>
        <div className="parish-shell">
          <SectionHeader
            as="h1"
            title={isEn ? "Page not found" : "Không tìm thấy trang"}
            label="404"
            invert
          />
          <p className="mt-4 max-w-xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
            {isEn
              ? "This page no longer exists or has moved. Return home, check Mass times, or read recent parish news."
              : "Đường dẫn này không còn tồn tại hoặc đã được chuyển. Bạn có thể trở về trang chủ, xem giờ lễ hoặc đọc tin mới của giáo xứ."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={path("/")}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent-on-ink px-6 font-sans text-sm font-semibold text-ink transition-colors hover:bg-paper"
            >
              <ArrowLeft aria-hidden size={16} />
              {isEn ? "Home" : "Trang chủ"}
            </Link>
            <Link
              href={path("/phung-vu")}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/25 bg-sanctuary-mid px-5 font-sans text-sm font-semibold text-paper transition-colors hover:border-accent-on-ink hover:text-accent-on-ink"
            >
              <Clock aria-hidden size={16} />
              {isEn ? "Mass Times" : "Giờ lễ"}
            </Link>
            <Link
              href={path("/tin-tuc")}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/25 bg-sanctuary-mid px-5 font-sans text-sm font-semibold text-paper transition-colors hover:border-accent-on-ink hover:text-accent-on-ink"
            >
              <Newspaper aria-hidden size={16} />
              {isEn ? "Parish News" : "Tin giáo xứ"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
