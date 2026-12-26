"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Church,
  Clock,
  Cross,
  HeartHandshake,
  History,
  Image as ImageIcon,
  MapPin,
  Newspaper,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";

interface FinderItem {
  id: string;
  href: string;
  viTitle: string;
  enTitle: string;
  viDesc: string;
  enDesc: string;
  keywords: string;
  icon: typeof Clock;
}

const FINDER_ITEMS: FinderItem[] = [
  {
    id: "mass",
    href: "/phung-vu",
    viTitle: "Giờ Thánh lễ & Giải tội",
    enTitle: "Mass Times & Confession",
    viDesc: "Lịch lễ ngày thường, thứ Bảy, Chúa nhật và Chầu Thánh Thể",
    enDesc: "Weekday, Saturday vigil, Sunday English Mass, and adoration",
    keywords: "gio le thanh le giai toi chau thanh the liturgy mass times english mass",
    icon: Clock,
  },
  {
    id: "directions",
    href: "/lien-he",
    viTitle: "Chỉ đường & Liên hệ",
    enTitle: "Directions & Contact",
    viDesc: "Địa chỉ 106 Nguyễn Trường Tộ, bản đồ và biểu mẫu",
    enDesc: "Address, map, email, and online inquiry form",
    keywords: "chi duong lien he ban do dia chi email contact map directions",
    icon: MapPin,
  },
  {
    id: "emergency",
    href: "/lien-he?khan-cap=xuc-dau",
    viTitle: "Mục vụ khẩn cấp",
    enTitle: "Urgent Pastoral Care",
    viDesc: "Xức dầu bệnh nhân và liên hệ báo tang",
    enDesc: "Anointing of the sick and funeral arrangements",
    keywords: "khan cap xuc dau benh nhan bao tang an tang emergency anointing funeral",
    icon: Cross,
  },
  {
    id: "sacraments",
    href: "/bi-tich",
    viTitle: "Bảy Bí tích & Chứng nhận",
    enTitle: "Seven Sacraments & Certificates",
    viDesc: "Tổng quan thủ tục và cách xin giấy chứng nhận",
    enDesc: "Overview of procedures and sacramental certificate requests",
    keywords: "bi tich chung nhan sacraments certificate",
    icon: Sparkles,
  },
  {
    id: "baptism",
    href: "/bi-tich/rua-toi",
    viTitle: "Bí tích Rửa tội",
    enTitle: "Baptism",
    viDesc: "Điều kiện, hồ sơ và lịch cử hành cho trẻ em & dự tòng",
    enDesc: "Requirements, documents, and schedule for baptism",
    keywords: "rua toi baptisma baptism",
    icon: Sparkles,
  },
  {
    id: "marriage",
    href: "/bi-tich/hon-phoi",
    viTitle: "Bí tích Hôn phối",
    enTitle: "Matrimony",
    viDesc: "Hồ sơ hôn nhân, rao hôn phối và đặt lịch lễ cưới",
    enDesc: "Marriage preparation, banns, and wedding scheduling",
    keywords: "hon phoi ket hon dam cuoi matrimony marriage wedding",
    icon: Sparkles,
  },
  {
    id: "confirmation",
    href: "/bi-tich/them-suc",
    viTitle: "Bí tích Thêm sức & Rước lễ lần đầu",
    enTitle: "Confirmation & First Communion",
    viDesc: "Chương trình giáo lý và hồ sơ theo niên khóa",
    enDesc: "Catechism preparation and requirements",
    keywords: "them suc ruoc le lan dau confirmation communion eucharist",
    icon: Sparkles,
  },
  {
    id: "word",
    href: "/loi-chua",
    viTitle: "Lời Chúa & Suy niệm",
    enTitle: "Word of God & Reflections",
    viDesc: "Lịch phụng vụ hôm nay, suy niệm và kinh nguyện",
    enDesc: "Today's liturgy, daily reflections, and prayers",
    keywords: "loi chua suy niem kinh nguyen tin mung word gospel prayer reflection",
    icon: BookOpen,
  },
  {
    id: "news",
    href: "/tin-tuc",
    viTitle: "Tin tức & Thông báo",
    enTitle: "News & Announcements",
    viDesc: "Thông báo mục vụ, sinh hoạt giáo xứ, cáo phó, rao hôn phối",
    enDesc: "Parish announcements, activities, obituaries, marriage banns",
    keywords: "tin tuc thong bao cao pho rao hon phoi news announcements",
    icon: Newspaper,
  },
  {
    id: "parish",
    href: "/giao-xu",
    viTitle: "Tổng quan Giáo xứ",
    enTitle: "Parish Overview",
    viDesc: "Bổn mạng, quý cha phục vụ và văn phòng giáo xứ",
    enDesc: "Patron saint, clergy, and parish office details",
    keywords: "giao xu cha xu bon mang overview clergy parish",
    icon: Church,
  },
  {
    id: "history",
    href: "/giao-xu/lich-su",
    viTitle: "Lịch sử 400 năm (1615)",
    enTitle: "400-Year History (1615)",
    viDesc: "Dòng thời gian truyền giáo và chữ Quốc ngữ tại Hội An",
    enDesc: "Missionary timeline and the Quoc Ngu script heritage",
    keywords: "lich su 1615 quoc ngu di san history timeline heritage",
    icon: History,
  },
  {
    id: "community",
    href: "/cong-doan",
    viTitle: "Cộng đoàn & Giáo lý",
    enTitle: "Community & Catechism",
    viDesc: "Đoàn thể, thiếu nhi, giới trẻ, ca đoàn và khóa giáo lý",
    enDesc: "Associations, youth, choir, and catechism courses",
    keywords: "cong doan doan the giao ly thieu nhi gioi tre ca doan caritas community catechism",
    icon: Users,
  },
  {
    id: "library",
    href: "/thu-vien",
    viTitle: "Thư viện & Biểu mẫu",
    enTitle: "Library & Forms",
    viDesc: "Album ảnh, video, audio và tài liệu PDF",
    enDesc: "Photo archive, videos, audio, and downloadable forms",
    keywords: "thu vien anh video audio tai lieu bieu mau pdf library forms",
    icon: ImageIcon,
  },
  {
    id: "support",
    href: "/dong-hanh",
    viTitle: "Đồng hành & Đóng góp",
    enTitle: "Support & Offerings",
    viDesc: "Chương trình bác ái, cách đóng góp và báo cáo thu chi",
    enDesc: "Parish campaigns, contribution methods, and financial reports",
    keywords: "dong hanh dong gop quyen gop bao cao thu chi support donations offerings",
    icon: HeartHandshake,
  },
];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/đ/g, "d");
}

export function QuickFinder({
  locale,
  overDark,
  scrolled,
}: {
  locale: Locale;
  overDark: boolean;
  scrolled: boolean;
}) {
  const isEn = locale === "en";
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    if (!q) return FINDER_ITEMS.slice(0, 8);
    return FINDER_ITEMS.filter((item) => {
      const hay = normalizeText(
        `${item.viTitle} ${item.enTitle} ${item.viDesc} ${item.enDesc} ${item.keywords}`,
      );
      return hay.includes(q);
    });
  }, [query]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (!next) {
            setQuery("");
            setActiveIndex(0);
          }
          return next;
        });
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(t);
  }, [open]);

  function openFinder() {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  function handleSelect(href: string) {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    router.push(localePath(locale, href));
  }

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      handleSelect(filtered[activeIndex].href);
    }
  }

  const isLightButton = !overDark || scrolled;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openFinder}
        aria-label={isEn ? "Quick search (Ctrl+K)" : "Tìm nhanh (Ctrl+K)"}
        title={isEn ? "Quick search (Ctrl+K)" : "Tìm nhanh (Ctrl+K)"}
        className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-full border transition-[color,background-color,border-color] duration-200 ${
          isLightButton
            ? "border-muted bg-parish-stone/70 text-ink hover:border-accent hover:text-accent"
            : "border-paper/25 bg-ink/35 text-paper hover:border-accent-on-ink hover:text-accent-on-ink"
        }`}
      >
        <Search aria-hidden size={17} strokeWidth={2} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="finder-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-start justify-center bg-ink/70 px-4 pt-[12vh] backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={isEn ? "Quick navigation finder" : "Tìm nhanh thông tin giáo xứ"}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-muted bg-paper text-ink shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-muted px-4 py-3">
                <Search aria-hidden size={18} className="shrink-0 text-accent" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder={
                    isEn
                      ? "Search Mass times, baptism, directions, history..."
                      : "Tìm giờ lễ, rửa tội, hôn phối, chỉ đường, lịch sử..."
                  }
                  className="h-10 w-full bg-transparent font-sans text-base text-ink placeholder:text-neutral-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={isEn ? "Close search" : "Đóng tìm kiếm"}
                  className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-600 transition-colors hover:bg-parish-stone hover:text-ink"
                >
                  <X aria-hidden size={18} />
                </button>
              </div>

              <div className="max-h-[58vh] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="px-4 py-8 text-center font-sans text-sm text-neutral-600">
                    {isEn
                      ? "No matching pages found. Try searching for Mass, baptism, or contact."
                      : "Không tìm thấy mục phù hợp. Thử gõ giờ lễ, rửa tội hoặc liên hệ."}
                  </p>
                ) : (
                  <ul role="listbox" aria-label={isEn ? "Search results" : "Kết quả tìm nhanh"}>
                    {filtered.map((item, idx) => {
                      const Icon = item.icon;
                      const active = idx === activeIndex;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={active}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => handleSelect(item.href)}
                            className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-colors ${
                              active ? "bg-parish-stone text-ink" : "text-ink hover:bg-parish-stone/60"
                            }`}
                          >
                            <div className="flex min-w-0 items-start gap-3">
                              <span
                                className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg ${
                                  active ? "bg-ink text-accent-on-ink" : "bg-parish-stone text-accent"
                                }`}
                              >
                                <Icon aria-hidden size={17} strokeWidth={1.75} />
                              </span>
                              <span className="min-w-0">
                                <span className="block font-serif text-base font-medium leading-snug text-ink">
                                  {isEn ? item.enTitle : item.viTitle}
                                </span>
                                <span className="block truncate font-sans text-sm text-neutral-600">
                                  {isEn ? item.enDesc : item.viDesc}
                                </span>
                              </span>
                            </div>
                            <ArrowRight
                              aria-hidden
                              size={16}
                              className={`shrink-0 transition-transform ${
                                active ? "translate-x-0.5 text-accent" : "text-neutral-400"
                              }`}
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-muted bg-parish-stone/50 px-4 py-2.5 font-sans text-xs text-neutral-600">
                <span>
                  {isEn
                    ? "Use arrow keys to navigate, Enter to open"
                    : "Dùng phím mũi tên để chọn, Enter để mở"}
                </span>
                <span>Esc</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
