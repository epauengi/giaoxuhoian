import type { Locale } from "@/lib/i18n/config";
import { AlertCircle, ExternalLink, Mail, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { CopyButton } from "@/components/ui/copy-button";
import { BieuMauForm } from "@/components/blocks/bieu-mau-form";
import { GIAO_XU } from "@/lib/data/giao-xu";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPageMetadata } from "@/lib/seo";
import { localize } from "@/lib/i18n/content";
import bulletin from "../bulletin.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  return localizedPageMetadata(
    locale,
    isEn ? "Contact & Directions" : "Liên hệ & Chỉ đường",
    isEn
      ? "Address, email, and directions to Hoi An Parish Church."
      : "Địa chỉ, email và bản đồ đến nhà thờ Giáo xứ Hội An.",
    "/lien-he",
  );
}

const VALID_TOPICS = new Set([
  "bi-tich",
  "giao-ly",
  "xin-le",
  "tham-quan",
  "truyen-thong",
  "khan-cap",
  "khac",
]);

export default async function LienHePage({
  searchParams,
  params,
}: {
  searchParams: Promise<{ "khan-cap"?: string; "chu-de"?: string }>;
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;
  const isEn = locale === "en";
  const p = getDictionary(locale).page.contact;
  const parish = localize(locale, GIAO_XU);
  const resolvedSearch = await searchParams;
  const emergency = resolvedSearch["khan-cap"];
  const topicParam = resolvedSearch["chu-de"];
  const defaultTopic =
    emergency === "xuc-dau" || emergency === "tang-le"
      ? "khan-cap"
      : topicParam && VALID_TOPICS.has(topicParam)
        ? topicParam
        : undefined;

  const emailSubject = isEn ? "Contact Hoi An Parish" : "Liên hệ Giáo xứ Hội An";
  const emailUrl = `mailto:${parish.email}?subject=${encodeURIComponent(emailSubject)}`;
  const destination = encodeURIComponent(`${GIAO_XU.diaChi}, Việt Nam`);
  const mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
  const embedUrl = `https://www.google.com/maps?q=${destination}&output=embed`;
  const textLink =
    "inline-flex min-h-11 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline underline-offset-4 hover:text-ink";

  return (
    <div className={bulletin.page}>
      <section className={bulletin.routeHeader}>
        <div className="parish-shell">
          <SectionHeader label={p.label} title={p.title} as="h1" invert />
          <p className="max-w-2xl font-body text-[length:var(--text-body)] leading-relaxed text-paper/85">
            {isEn
              ? "Address, directions to Hoi An Parish Church, parish office email, and online inquiry form."
              : "Địa chỉ, chỉ đường đến nhà thờ Giáo xứ Hội An, email văn phòng và biểu mẫu gửi câu hỏi, ý nguyện."}
          </p>
          {(emergency === "xuc-dau" || emergency === "tang-le") && (
            <div role="alert" className="mt-7 max-w-2xl rounded-2xl border border-seal/60 bg-sanctuary-mid p-5">
              <p className="flex items-start gap-2 font-sans text-sm font-semibold text-accent-on-ink">
                <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
                {emergency === "xuc-dau"
                  ? isEn
                    ? "Urgent pastoral care needed"
                    : "Cần hỗ trợ mục vụ khẩn cấp"
                  : isEn
                    ? "Funeral arrangement inquiry"
                    : "Liên hệ về tang lễ"}
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-paper/90">{p.emergencyText}</p>
              <a
                href={emailUrl}
                className="mt-2 inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-semibold text-accent-on-ink underline underline-offset-4 hover:text-paper"
              >
                <Mail aria-hidden size={16} />
                {isEn ? "Send email" : "Gửi email"}
              </a>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="direction-guide-title" className="border-b border-muted">
        <div className="parish-shell grid gap-8 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 lg:py-16">
          <div>
            <h2
              id="direction-guide-title"
              className="font-serif text-[length:var(--text-section)] font-medium text-ink"
            >
              {p.address}
            </h2>
            <p className="mt-1.5 font-sans text-sm font-medium text-accent">{p.map}</p>
            <address className="mt-3 font-serif text-xl leading-snug text-ink not-italic">
              {parish.diaChi}
            </address>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 font-sans text-sm font-semibold text-accent-on-ink transition-colors hover:bg-accent hover:text-paper"
            >
              <MapPin aria-hidden size={17} />
              {isEn ? "Open directions" : "Mở chỉ đường"}
              <ExternalLink aria-hidden size={14} />
            </a>
            <p className="mt-5 max-w-prose font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
              {isEn
                ? "Address and email according to the Hoi An Parish Facebook page. The Diocese of Da Nang directory lists 02 Nguyen Truong To. The sources differ; please verify before visiting."
                : "Địa chỉ và email theo trang Facebook của Giáo xứ Hội An. Danh bạ Giáo phận Đà Nẵng ghi địa chỉ 02 Nguyễn Trường Tộ; thông tin hai nguồn chưa thống nhất. Vui lòng kiểm tra trước khi đến."}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 border-t border-muted pt-2">
              <a
                href="https://www.facebook.com/marcellodoanminh/?locale=vi_VN"
                target="_blank"
                rel="noreferrer"
                className={textLink}
              >
                {isEn ? "Parish Facebook" : "Facebook Giáo xứ"}
                <ExternalLink aria-hidden size={14} />
              </a>
              <a
                href="https://giaophandanang.org/category/giao-hat/giao-hat-hoi-an/giao-xu-hoi-an/"
                target="_blank"
                rel="noreferrer"
                className={textLink}
              >
                {isEn ? "Diocese Directory" : "Danh bạ Giáo phận"}
                <ExternalLink aria-hidden size={14} />
              </a>
            </div>
          </div>

          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-muted bg-parish-stone sm:aspect-[16/10]">
              <iframe
                title={p.mapTitle}
                src={embedUrl}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <figcaption className="mt-2 font-sans text-xs text-neutral-600">{p.mapCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="contact-form-title" className="border-b border-muted">
        <div className="parish-shell grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader label={p.info} title={isEn ? "Contact via email" : "Liên hệ qua email"} />
            {parish.email && (
              <div className="space-y-3 border-b border-muted pb-6">
                <p className="font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                  {isEn
                    ? "The link opens the mail app on your device, or copy the address directly."
                    : "Liên kết sẽ mở ứng dụng thư trên thiết bị, hoặc bạn có thể sao chép địa chỉ trực tiếp."}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a href={emailUrl} className={`${textLink} max-w-full break-all`}>
                    <Mail aria-hidden size={16} className="shrink-0" />
                    {parish.email}
                  </a>
                  <CopyButton
                    text={parish.email}
                    label={isEn ? "Copy" : "Sao chép"}
                    copiedLabel={isEn ? "Copied" : "Đã chép"}
                  />
                </div>
                <p className="font-body text-sm text-neutral-600">
                  {isEn
                    ? "Do not send intentions or private information via public Facebook."
                    : "Không gửi ý nguyện hoặc thông tin riêng tư qua Facebook công khai."}
                </p>
              </div>
            )}
            <div className="mt-6">
              <p className="font-sans text-sm font-semibold text-accent">{p.emergency}</p>
              <p className="mt-2 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                {p.emergencyText}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className={`${bulletin.formSurface} p-6 sm:p-8`}>
              <h2 id="contact-form-title" className="font-serif text-[length:var(--text-section)] font-medium text-ink">
                {p.formTitle}
              </h2>
              <p className="mt-2 mb-6 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                {p.formDescription}
              </p>
              <BieuMauForm defaultChuDe={defaultTopic} locale={locale} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
