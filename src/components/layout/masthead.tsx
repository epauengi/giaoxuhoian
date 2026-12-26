import { Nav } from "./nav";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export function Masthead({ locale = "vi" }: { locale?: Locale }) {
  const { masthead: m, nav } = getDictionary(locale);
  const isEn = locale === "en";

  const items: ReadonlyArray<readonly [href: string, label: string]> = isEn
    ? [
        ["/giao-xu", "Parish"],
        ["/phung-vu", "Liturgy"],
        ["/tin-tuc", "News"],
        ["/cong-doan", "Community"],
        ["/thu-vien", "Library"],
        ["/dong-hanh", "Support"],
        ["/lien-he", "Contact"],
      ]
    : [
        ["/giao-xu", "Giáo xứ"],
        ["/phung-vu", "Phụng vụ"],
        ["/tin-tuc", "Tin tức"],
        ["/cong-doan", "Cộng đoàn"],
        ["/thu-vien", "Thư viện"],
        ["/dong-hanh", "Đồng hành"],
        ["/lien-he", "Liên hệ"],
      ];

  return (
    <Nav
      locale={locale}
      strings={{
        parish: m.parish,
        diocese: m.diocese,
        demo: m.demo,
        homeLabel: nav.homeLabel,
        navLabel: nav.label,
        open: nav.open,
        close: nav.close,
        items,
      }}
    />
  );
}
