import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Be_Vietnam_Pro, Newsreader } from "next/font/google";
import "../globals.css";
import "../parish-theme.css";
import { MotionProvider } from "@/components/ui/motion-provider";
import { Masthead } from "@/components/layout/masthead";
import { Footer } from "@/components/layout/footer";
import { QuickAccessBar } from "@/components/layout/quick-access-bar";
import { isLocale, SUPPORTED_LOCALES } from "@/lib/i18n/config";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "vietnamese"],
  weight: "variable",
  axes: ["opsz"],
  style: ["normal", "italic"],
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = { metadataBase: new URL("https://giaoxuhoian.vn") };
export const generateStaticParams = () => SUPPORTED_LOCALES.map((locale) => ({ locale }));

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();

  return (
    <html
      lang={value}
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${beVietnamPro.variable} h-full antialiased`}
    >
      <body className="parish-site flex min-h-full flex-col">
        <a
          href="#main-content"
          className="fixed left-3 top-3 z-[60] -translate-y-24 rounded-full border border-accent-on-ink bg-ink px-5 py-3 font-sans text-sm font-semibold text-paper transition-transform focus:translate-y-0"
        >
          {value === "en" ? "Skip to content" : "Bỏ qua đến nội dung"}
        </a>
        <MotionProvider>
          <Masthead locale={value} />
          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <Footer locale={value} />
          <QuickAccessBar locale={value} />
        </MotionProvider>
      </body>
    </html>
  );
}
