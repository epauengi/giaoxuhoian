import type { Locale } from "@/lib/i18n/config";
import { Video } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Ornament } from "@/components/ui/ornament";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localize } from "@/lib/i18n/content";
import { localizedPageMetadata } from "@/lib/seo";
import bulletin from "../bulletin.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return localizedPageMetadata(
    locale,
    locale === "en" ? "Library" : "Thư viện",
    locale === "en"
      ? "Hoi An Parish Library: photo albums, videos, audio, and documents – forms."
      : "Thư viện Giáo xứ Hội An: album hình ảnh, video, audio và tài liệu – biểu mẫu.",
    "/thu-vien",
  );
}

const ALBUMS = [
  { ten: "Thánh lễ Thêm sức 2026", ngay: "08.2026", soAnh: 45 },
  { ten: "Trại hè giới trẻ 'Ánh Sáng Muối Men'", ngay: "07.2026", soAnh: 120 },
  { ten: "Kiệu Đức Mẹ Tháng Hoa", ngay: "05.2026", soAnh: 60 },
  { ten: "Tuần Thánh & Phục Sinh 2026", ngay: "04.2026", soAnh: 85 },
];

const VIDEOS = [
  { ten: "Thánh lễ bổn mạng giáo xứ 2026", thoiLuong: "1:42:00" },
  { ten: "Phóng sự: Nhà thờ Hội An giữa lòng phố cổ", thoiLuong: "12:30" },
  { ten: "Bài giảng Chúa nhật XX Thường niên", thoiLuong: "18:45" },
];

const TAI_LIEU = [
  { ten: "Đơn xin Rửa tội", loai: "PDF", capNhat: "01.2026" },
  { ten: "Đơn xin chứng nhận Bí tích", loai: "PDF", capNhat: "01.2026" },
  { ten: "Mẫu đăng ký giáo lý thiếu nhi", loai: "PDF", capNhat: "08.2026" },
  { ten: "Nội quy tham quan nhà thờ", loai: "PDF", capNhat: "03.2026" },
];

export default async function ThuVienPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const p = getDictionary(locale).page.library;
  const albums = localize(locale, ALBUMS);
  const videos = localize(locale, VIDEOS);
  const taiLieu = localize(locale, TAI_LIEU);

  return (
    <div className={bulletin.page}>
      <section className={bulletin.routeHeader}>
        <div className="parish-shell">
          <SectionHeader label={p.label} title={p.title} as="h1" invert />
          <p className="max-w-2xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
            {isEn
              ? "Parish archives organized by year and event. Videos and audio embedded from official parish channels."
              : "Tư liệu sinh hoạt giáo xứ được lưu trữ theo năm và sự kiện. Video và audio nhúng từ kênh chính thức của giáo xứ."}
          </p>
        </div>
      </section>

      <section className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <h2 className="mb-6 font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink">
            {p.albums}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {albums.map((a) => (
              <div key={a.ten} className={`${bulletin.bulletinSill} flex flex-col justify-between p-5`}>
                <div>
                  <span className="font-sans text-sm font-semibold tabular-nums text-accent">
                    {a.ngay}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-ink">
                    {a.ten}
                  </h3>
                </div>
                <p className="mt-4 border-t border-muted pt-2.5 font-sans text-sm text-neutral-600 tabular-nums">
                  {a.soAnh} {p.photos}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 font-sans text-xs text-neutral-600">
            {isEn
              ? "Archive index. Photo sets will be linked once uploaded by the parish communications team."
              : "Mục lục lưu trữ. Bộ ảnh chi tiết sẽ được liên kết khi ban truyền thông giáo xứ tải lên."}
          </p>
        </div>
      </section>

      <section className="border-b border-muted">
        <div className="parish-shell grid grid-cols-1 gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="mb-6 font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink">
              {p.video}
            </h2>
            <div className={`${bulletin.schedule} divide-y divide-muted`}>
              {videos.map((v) => (
                <div key={v.ten} className="flex items-center gap-4 py-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ink text-accent-on-ink">
                    <Video aria-hidden className="size-5" strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-medium leading-snug text-ink">{v.ten}</p>
                    <p className="mt-0.5 font-sans text-sm tabular-nums text-neutral-600">
                      {v.thoiLuong} ({p.parishYoutube})
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="mb-6 font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink">
              {p.audio}
            </h2>
            <p className="font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
              {p.audioDescription}
            </p>
            <div className={`${bulletin.emptyNotice} mt-5 p-5 font-sans text-sm font-semibold text-accent`}>
              {p.comingSoon}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-muted">
        <div className="parish-shell py-12 sm:py-16">
          <h2 className="mb-6 font-serif text-[length:var(--text-section)] font-medium tracking-tight text-ink">
            {p.documents}
          </h2>
          <div className={bulletin.archiveTable}>
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-muted bg-ink text-paper">
                  <th className="px-4 py-3 font-sans text-sm font-semibold">{p.documentName}</th>
                  <th className="px-4 py-3 font-sans text-sm font-semibold">{p.type}</th>
                  <th className="px-4 py-3 font-sans text-sm font-semibold">{p.updated}</th>
                </tr>
              </thead>
              <tbody>
                {taiLieu.map((t) => (
                  <tr
                    key={t.ten}
                    className="border-b border-muted transition-colors last:border-b-0 hover:bg-parish-stone"
                  >
                    <td className="px-4 py-3.5 font-body text-[length:var(--text-body)] text-ink">{t.ten}</td>
                    <td className="px-4 py-3.5 font-sans text-sm font-medium text-accent">
                      {t.loai}
                    </td>
                    <td className="px-4 py-3.5 font-sans text-sm tabular-nums text-neutral-600">
                      {t.capNhat}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 font-sans text-xs text-neutral-600">{p.template}</p>
        </div>
      </section>

      <Ornament />
    </div>
  );
}
