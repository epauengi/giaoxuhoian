import type { Locale } from "@/lib/i18n/config";
import { localize, translate } from "@/lib/i18n/content";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Church,
  HeartHandshake,
  MapPin,
  Users,
} from "lucide-react";
import { HeroStage } from "@/components/blocks/hero-stage";
import { ChurchExplorer } from "@/components/blocks/church-explorer";
import { HeritageChronicle } from "@/components/blocks/heritage-chronicle";
import { ArticleCard } from "@/components/blocks/article-card";
import { getPublishedArticles } from "@/lib/articles";
import { GIO_LE_THUONG_KY, NGAY_CAP_NHAT_GIO_LE } from "@/lib/data/gio-le";
import { DONG_THOI_GIAN, GIAO_XU } from "@/lib/data/giao-xu";
import { thongBaoHieuLuc } from "@/lib/data/thong-bao";
import { phungVuHomNay } from "@/lib/data/phung-vu";
import { localePath } from "@/lib/i18n/routing";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedMetadata, siteSeo } from "@/lib/seo";
import "../parish-home.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return localizedMetadata(
    locale,
    locale === "en" ? "Hoi An Parish" : siteSeo.name,
    locale === "en"
      ? "A demo website for Hoi An Parish: Mass times, sacraments, news, Scripture and parish life."
      : siteSeo.description,
  );
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const path = (href: string) => localePath(locale, href);
  const d = getDictionary(locale);
  const p = d.page.home;
  const now = new Date();

  const [articles, reflections] = await Promise.all([
    getPublishedArticles(locale, "bai-viet"),
    getPublishedArticles(locale, "suy-niem"),
  ]);
  const [featured, ...latest] = articles.slice(0, 4);
  const notices = localize(locale, thongBaoHieuLuc(now));
  const liturgy = localize(locale, phungVuHomNay(now));
  const masses = localize(locale, GIO_LE_THUONG_KY);
  const timeline = localize(locale, DONG_THOI_GIAN);
  const parish = localize(locale, GIAO_XU);

  const pillars = [
    {
      href: "/bi-tich",
      title: p.sacraments,
      desc: isEn ? "Procedures for the seven Sacraments" : "Thủ tục và hồ sơ bảy Bí tích",
      Icon: Church,
    },
    {
      href: "/loi-chua",
      title: p.word,
      desc: isEn ? "Daily readings and reflections" : "Lời Chúa và suy niệm hằng ngày",
      Icon: BookOpen,
    },
    {
      href: "/cong-doan",
      title: p.catechism,
      desc: isEn ? "Associations and catechism classes" : "Đoàn thể và các lớp giáo lý",
      Icon: Users,
    },
    {
      href: "/dong-hanh",
      title: p.support,
      desc: isEn ? "Offerings and parish transparency" : "Đóng góp và báo cáo minh bạch",
      Icon: HeartHandshake,
    },
  ] as const;

  const formattedDate = new Intl.DateTimeFormat(isEn ? "en-GB" : "vi-VN", {
    dateStyle: "full",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(now);

  return (
    <div className="home-bulletin">
      {/* 1. Full-bleed twilight hero & live Mass Sanctuary Dock */}
      <HeroStage
        locale={locale}
        title={d.masthead.parish}
        subtitle={
          isEn
            ? "A living faith community in the heart of Hoi An ancient town since 1615."
            : "Cộng đoàn đức tin giữa lòng phố cổ, nơi hạt giống Tin Mừng được gieo từ năm 1615."
        }
        ctaLabel={p.fullSchedule}
        ctaHref={path("/phung-vu")}
        directionsLabel={p.directions}
        directionsHref={path("/lien-he")}
        emergencyLabel={d.quick.emergency}
        emergencyHref={path("/lien-he?khan-cap=xuc-dau")}
        updatedLabel={
          isEn
            ? `Reference schedule. Please verify before visiting. Updated ${NGAY_CAP_NHAT_GIO_LE}.`
            : `Lịch tham khảo. Vui lòng kiểm tra trước khi đến. Cập nhật ${NGAY_CAP_NHAT_GIO_LE}.`
        }
        fallbackDate={now.toISOString()}
        masses={masses}
        imageAlt={
          isEn
            ? "White facade and three wooden doors of Hoi An Catholic Church"
            : "Mặt tiền vôi trắng và ba cửa gỗ của Nhà thờ Giáo xứ Hội An"
        }
      />

      {/* 2. Liturgical feast with vertical silk stole ribbon + 4 sanctuary pillars */}
      <section aria-labelledby="home-liturgy-title" className="bg-paper">
        <div className="parish-shell sanctuary-liturgy-band">
          <div className="sanctuary-stole">
            <span
              aria-hidden="true"
              className="sanctuary-stole-ribbon"
              style={{ backgroundColor: liturgy.mauHex }}
            />
            <div className="flex flex-col justify-between gap-5">
              <div>
                <p className="font-sans text-sm font-medium capitalize text-neutral-600">
                  {formattedDate}
                </p>
                <h2
                  id="home-liturgy-title"
                  className="mt-2 font-serif text-[length:var(--text-section)] font-medium leading-[1.15] tracking-[-0.025em] text-ink"
                >
                  {liturgy.tenLe}
                </h2>
                <p className="mt-3 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                  {p.gospel}{" "}
                  <strong className="font-semibold text-ink">{liturgy.tinMung}</strong>
                </p>
                <p className="mt-1 font-sans text-sm text-neutral-600">
                  {p.liturgicalColor}: {liturgy.mauPhungVu}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <Link
                  href={path("/loi-chua")}
                  className="inline-flex min-h-11 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  <span>{p.todayReflection}</span>
                  <ArrowRight aria-hidden size={16} />
                </Link>
                <span className="font-sans text-xs text-neutral-500">
                  {isEn ? "Sample liturgical calendar" : "Dữ liệu phụng vụ mẫu"}
                </span>
              </div>
            </div>
          </div>

          <nav aria-label={p.quickAccess} className="sanctuary-pillars">
            {pillars.map(({ href, title, desc, Icon }) => (
              <Link key={href} href={path(href)} className="sanctuary-pillar-link group">
                <div className="flex items-start justify-between gap-3">
                  <Icon
                    aria-hidden
                    size={22}
                    strokeWidth={1.65}
                    className="text-accent transition-transform duration-200 group-hover:scale-105"
                  />
                  <ArrowRight
                    aria-hidden
                    size={16}
                    className="text-neutral-400 transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </div>
                <div>
                  <span className="block font-serif text-xl font-medium text-ink">
                    {title}
                  </span>
                  <span className="mt-1 block font-sans text-sm text-neutral-600">
                    {desc}
                  </span>
                </div>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* 3. Signature interactive church architecture & pilgrim guide */}
      <ChurchExplorer locale={locale} directionsHref={path("/lien-he")} />

      {/* 4. Editorial parish desk */}
      <div className="bg-paper">
        <div className="parish-shell bulletin-desk">
          <section aria-labelledby="home-news" className="min-w-0">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <h2
                id="home-news"
                className="font-serif text-[length:var(--text-section)] font-medium leading-[1.15] tracking-[-0.025em] text-ink"
              >
                {translate(locale, "Tin giáo xứ")}
              </h2>
              <Link
                href={path("/tin-tuc")}
                className="inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                <span>{p.allNews}</span>
                <ArrowRight aria-hidden size={16} />
              </Link>
            </div>

            {featured ? (
              <div>
                <ArticleCard
                  locale={locale}
                  bai={featured}
                  href={path(`/tin-tuc/${featured.slug}`)}
                  featured
                />
                {latest.map((article) => (
                  <ArticleCard
                    key={article.slug}
                    locale={locale}
                    bai={article}
                    href={path(`/tin-tuc/${article.slug}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-muted bg-white p-6 sm:p-8">
                <p className="font-serif text-xl font-medium text-ink">{d.page.news.empty}</p>
                <p className="mt-2 max-w-[56ch] font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                  {isEn
                    ? "Parish news will appear here once published. Meanwhile, check Mass times or today's Scripture reflection."
                    : "Các bài viết mới của giáo xứ sẽ cập nhật tại đây. Trong lúc này, bạn có thể xem lịch lễ hoặc Lời Chúa hôm nay."}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <Link
                    href={path("/phung-vu")}
                    className="inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    <span>{p.fullSchedule}</span>
                    <ArrowRight aria-hidden size={15} />
                  </Link>
                  <Link
                    href={path("/loi-chua")}
                    className="inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    <span>{p.todayReflection}</span>
                    <ArrowRight aria-hidden size={15} />
                  </Link>
                </div>
              </div>
            )}

            {reflections.length > 0 && (
              <div className="mt-12">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="font-serif text-[length:var(--text-section)] font-medium leading-[1.15] tracking-[-0.025em] text-ink">
                    {p.reflectionTitle}
                  </h2>
                  <Link
                    href={path("/loi-chua")}
                    className="inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 transition-colors hover:text-ink hover:underline"
                  >
                    <span>{p.reflectionLabel}</span>
                    <ArrowRight aria-hidden size={16} />
                  </Link>
                </div>
                {reflections.slice(0, 2).map((article) => (
                  <ArticleCard
                    key={article.slug}
                    locale={locale}
                    bai={article}
                    href={path(`/loi-chua/${article.slug}`)}
                  />
                ))}
              </div>
            )}
          </section>

          <aside className="space-y-6 self-start">
            <section
              aria-labelledby="home-notices"
              className="rounded-2xl border border-muted bg-white p-6 sm:p-7"
            >
              <h2
                id="home-notices"
                className="font-serif text-[1.5rem] font-medium leading-snug text-ink"
              >
                {d.ticker.label}
              </h2>
              {notices.length > 0 ? (
                <ul className="mt-4 divide-y divide-muted">
                  {notices.map((notice) => (
                    <li key={notice.id} className="py-3.5 first:pt-0 last:pb-0">
                      <h3 className="font-sans text-base font-semibold text-ink">
                        {notice.tieuDe}
                      </h3>
                      <p className="mt-1 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                        {notice.noiDung}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                  {isEn
                    ? "No active pastoral notices at this time."
                    : "Hiện không có thông báo mục vụ nào đang có hiệu lực."}
                </p>
              )}
              <Link
                href={path("/tin-tuc?loai=thong-bao")}
                className="mt-5 inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                <span>{isEn ? "Browse announcements" : "Xem mục thông báo"}</span>
                <ArrowRight aria-hidden size={16} />
              </Link>
            </section>

            {/* Helpful visitor summary so the rail is always purposeful */}
            <section
              aria-labelledby="home-visitor-info"
              className="rounded-2xl bg-parish-stone p-6 sm:p-7"
            >
              <h2
                id="home-visitor-info"
                className="font-serif text-[1.35rem] font-medium leading-snug text-ink"
              >
                {isEn ? "Visit Hoi An Church" : "Ghé thăm nhà thờ"}
              </h2>
              <p className="mt-2.5 flex items-start gap-2 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                <MapPin aria-hidden size={18} className="mt-1 shrink-0 text-accent" />
                <span>{parish.diaChi}</span>
              </p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">
                {isEn
                  ? "Sunday English Mass (reference): 16:00. Public sources list two different street numbers; please verify before visiting."
                  : "Lịch tham chiếu có Thánh lễ tiếng Anh lúc 16:00 Chúa nhật. Hai nguồn công khai ghi số nhà khác nhau; vui lòng kiểm tra trước khi đến."}
              </p>
              <Link
                href={path("/lien-he")}
                className="mt-4 inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                <span>{isEn ? "Map and contact" : "Bản đồ và liên hệ"}</span>
                <ArrowRight aria-hidden size={15} />
              </Link>
            </section>
          </aside>
        </div>
      </div>

      {/* 5. Interactive 400-year heritage chronicle */}
      <HeritageChronicle
        locale={locale}
        title={isEn ? "Hoi An, cradle of the Gospel" : "Hội An, cái nôi truyền giáo"}
        lead={
          isEn
            ? "Since 1615, Jesuit missionaries took root in this historic trading port. Neighboring Thanh Chiem is regarded as a cradle of the Vietnamese romanized script."
            : "Từ năm 1615, các thừa sai Dòng Tên đặt chân đến thương cảng xưa. Vùng Thanh Chiêm kế cận Hội An được xem là cái nôi của chữ Quốc ngữ."
        }
        entries={timeline}
        historyHref={path("/giao-xu/lich-su")}
        historyLabel={p.readHistory}
        sourceNote={
          isEn
            ? "Source: Hoi An Parish historical summary, Diocese of Da Nang."
            : "Nguồn: Lược sử Giáo xứ Hội An, Giáo phận Đà Nẵng."
        }
        layoutId="home-heritage-rail"
      />
    </div>
  );
}
