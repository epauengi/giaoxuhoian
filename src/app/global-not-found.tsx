import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { Be_Vietnam_Pro, Newsreader } from "next/font/google";
import { ArrowRight } from "lucide-react";
import { LOCALE_COOKIE } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";
import "./globals.css";
import "./parish-theme.css";
import bulletin from "./[locale]/bulletin.module.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "vietnamese"],
  weight: "variable",
  axes: ["opsz"],
  style: ["normal", "italic"],
});

export async function generateMetadata(): Promise<Metadata> {
  const isEn = (await cookies()).get(LOCALE_COOKIE)?.value === "en";
  return {
    title: isEn ? "Page not found | Hoi An Parish" : "Không tìm thấy trang | Giáo xứ Hội An",
    description: isEn
      ? "This page no longer exists or has moved."
      : "Đường dẫn này không còn tồn tại hoặc đã được chuyển.",
  };
}

export default async function GlobalNotFound() {
  const isEn = (await cookies()).get(LOCALE_COOKIE)?.value === "en";
  const locale = isEn ? "en" : "vi";
  return (
    <html lang={isEn ? "en" : "vi"} className={`${beVietnamPro.variable} ${newsreader.variable}`}>
      <body className="parish-site min-h-screen bg-paper font-sans text-ink antialiased">
        <main className={bulletin.globalState}>
          <div className="flex items-center justify-between gap-4">
            <Link
              href={localePath(locale, "/")}
              className="flex min-h-11 items-center gap-3 font-serif text-xl font-semibold hover:underline"
            >
              <Image src="/brand/nep-hien.svg" alt="" width={36} height={36} />
              {isEn ? "Hoi An Parish" : "Giáo xứ Hội An"}
            </Link>
          </div>
          <div className={bulletin.globalStatePanel}>
            <div className={bulletin.stateArch} aria-hidden>
              <Image src="/brand/nep-hien-reversed.svg" alt="" width={64} height={64} />
              <span className="font-serif text-7xl font-medium tabular-nums">404</span>
            </div>
            <div className="px-6 pb-8 sm:p-10">
              <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                {isEn ? "Page not found" : "Không tìm thấy trang"}
              </h1>
              <p className="mt-4 max-w-xl leading-relaxed text-neutral-600">
                {isEn
                  ? "This page no longer exists or has moved."
                  : "Đường dẫn này không còn tồn tại hoặc đã được chuyển."}
              </p>
              <div className={`${bulletin.stateActions} mt-7 flex flex-wrap gap-x-5 gap-y-2`}>
                <Link
                  href={localePath(locale, "/")}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-ink"
                >
                  {isEn ? "Back to home" : "Về trang chủ"} <ArrowRight aria-hidden size={16} />
                </Link>
                <Link
                  href={localePath(locale, "/tin-tuc")}
                  className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {isEn ? "Parish news" : "Tin giáo xứ"}
                </Link>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
