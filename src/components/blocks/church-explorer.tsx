"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

interface Hotspot {
  id: string;
  order: number;
  x: number; // percent
  y: number; // percent
  viShort: string;
  enShort: string;
  viTitle: string;
  enTitle: string;
  viDesc: string;
  enDesc: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "belfry",
    order: 1,
    x: 56.5,
    y: 23,
    viShort: "Tháp chuông",
    enShort: "Belfry",
    viTitle: "Tháp chuông & Tượng Chúa Kitô",
    enTitle: "Bell tower and Statue of Christ",
    viDesc:
      "Khối tháp chuông vôi trắng vươn cao trên nền kiến trúc năm 1965, nối tiếp ngôi nhà thờ gạch đá xây từ năm 1935. Hình dáng gọn thanh hòa vào đường chân trời phố cổ Hội An.",
    enDesc:
      "The white limewash bell tower rises from the 1965 church rebuilt on the 1935 stone foundation, keeping a quiet silhouette against the ancient town skyline.",
  },
  {
    id: "lancet",
    order: 2,
    x: 55.5,
    y: 47,
    viShort: "Cửa kính màu",
    enShort: "Window",
    viTitle: "Ô cửa kính màu nhọn Gothic",
    enTitle: "Central lancet stained-glass window",
    viDesc:
      "Điểm nhấn dọc giữa mặt tiền giúp đón ánh sáng tự nhiên vào gian cung thánh. Đường vòm nhọn giản dị tạo cảm giác tĩnh lặng khi cộng đoàn quy tụ cầu nguyện.",
    enDesc:
      "The tall pointed window centers the facade and draws soft daylight into the nave, creating a calm sanctuary for quiet prayer and liturgical celebration.",
  },
  {
    id: "doors",
    order: 3,
    x: 41.5,
    y: 67.5,
    viShort: "Ba cửa gỗ",
    enShort: "Doors",
    viTitle: "Ba cửa gỗ và đèn lồng Hội An",
    enTitle: "Three wooden doors and silk lanterns",
    viDesc:
      "Ba cánh cửa gỗ trầm mở rộng đón giáo dân và khách hành hương. Hàng đèn lồng lụa đỏ treo dưới mái hiên gợi nét giao thoa tinh tế giữa đức tin Công giáo và nếp sống phố Hội.",
    enDesc:
      "Three dark timber doors welcome parishioners and visitors beneath red silk lanterns, echoing the meeting of Catholic tradition and Hoi An vernacular craft.",
  },
  {
    id: "pavilion",
    order: 4,
    x: 84,
    y: 64,
    viShort: "Nhà mục vụ",
    enShort: "Pavilion",
    viTitle: "Nhà mục vụ mái ngói âm dương",
    enTitle: "Tiled courtyard pavilion",
    viDesc:
      "Bên hông phải khuôn viên là gian nhà gỗ lợp ngói âm dương đậm dấu ấn Quảng Nam. Đây là khoảng dừng chân quen thuộc để giáo dân trò chuyện sau Thánh lễ và đón khách tham quan.",
    enDesc:
      "Beside the main church stands a timber pavilion crowned with traditional yin-yang roof tiles, offering shade for community gatherings after Mass.",
  },
];

export function ChurchExplorer({
  locale,
  directionsHref,
}: {
  locale: Locale;
  directionsHref: string;
}) {
  const isEn = locale === "en";
  const [activeId, setActiveId] = useState<string>(HOTSPOTS[0].id);
  const current = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];

  return (
    <section
      aria-labelledby="explorer-heading"
      className="border-y border-muted bg-parish-stone py-14 sm:py-20"
    >
      <div className="parish-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)] lg:gap-14">
          {/* Interactive architectural facade frame */}
          <figure className="min-w-0">
            <div className="relative overflow-hidden rounded-t-[min(42vw,16rem)] rounded-b-2xl border border-ink/10 bg-ink shadow-xl shadow-ink/10">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/nha-tho-hoi-an.webp"
                  alt={
                    isEn
                      ? "Interactive view of Hoi An Catholic Church facade and courtyard"
                      : "Góc nhìn tương tác mặt tiền và khuôn viên Nhà thờ Giáo xứ Hội An"
                  }
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center"
                />
                {/* Soft subtle vignette to keep brass pins crisp */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-ink/15"
                />

                {HOTSPOTS.map((spot) => {
                  const isActive = spot.id === activeId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveId(spot.id)}
                      aria-pressed={isActive}
                      aria-label={
                        isEn
                          ? `Stop ${spot.order}: ${spot.enTitle}`
                          : `Điểm ${spot.order}: ${spot.viTitle}`
                      }
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className="explorer-pin absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {isActive && (
                        <motion.span
                          aria-hidden="true"
                          initial={{ scale: 0.85, opacity: 0.7 }}
                          animate={{ scale: 1.55, opacity: 0 }}
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                          className="absolute inset-0 rounded-full border-2 border-accent-on-ink"
                        />
                      )}
                      <span
                        className={`relative grid size-8 place-items-center rounded-full border-2 font-sans text-xs font-bold tabular-nums shadow-lg transition-[background-color,color,border-color,transform] duration-200 ${
                          isActive
                            ? "scale-110 border-ink bg-accent-on-ink text-ink"
                            : "border-paper bg-ink/85 text-paper hover:scale-105 hover:bg-accent-on-ink hover:text-ink"
                        }`}
                      >
                        {spot.order}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 font-sans text-xs text-neutral-600">
              <span>
                {isEn
                  ? "Select numbered points on the facade to explore."
                  : "Chọn các điểm đánh số trên mặt tiền để khám phá."}
              </span>
              <span>
                {isEn ? "Photo: " : "Ảnh: "}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Hoi_An_Catholic_Church_1.jpg"
                  className="underline underline-offset-2 hover:text-accent"
                >
                  Christophe95
                </a>
                {" · "}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  className="underline underline-offset-2 hover:text-accent"
                >
                  CC BY-SA 4.0
                </a>
              </span>
            </figcaption>
          </figure>

          {/* Details & Pilgrim Guide */}
          <div className="min-w-0">
            <h2
              id="explorer-heading"
              className="font-serif text-[length:var(--text-section)] font-medium leading-[1.15] tracking-[-0.025em] text-ink"
            >
              {isEn ? "Explore the church grounds" : "Kiến trúc và không gian nhà thờ"}
            </h2>
            <p className="mt-3 max-w-[52ch] font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
              {isEn
                ? "Built in 1965 on the 1935 foundation, the church pairs quiet Catholic lines with local Hoi An details."
                : "Được xây lại năm 1965 trên nền cũ năm 1935, ngôi thánh đường dung hòa đường nét phụng vụ giản dị với nếp kiến trúc phố Hội."}
            </p>

            {/* Connected numbered sequence selector */}
            <div
              role="group"
              aria-label={isEn ? "Architectural stops" : "Các điểm tham quan"}
              className="mt-6 flex flex-wrap gap-2"
            >
              {HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    aria-pressed={isActive}
                    className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-3.5 font-sans text-sm font-semibold transition-[color,background-color,border-color] duration-200 ${
                      isActive
                        ? "border-ink bg-ink text-accent-on-ink"
                        : "border-muted bg-paper text-ink hover:border-accent hover:text-accent"
                    }`}
                  >
                    <span className="tabular-nums">{spot.order}</span>
                    <span className="hidden sm:inline">
                      {isEn ? spot.enShort : spot.viShort}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active architectural stop detail */}
            <div className="mt-6 min-h-[11.5rem] border-t border-muted pt-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="font-serif text-[1.45rem] font-medium leading-snug text-ink">
                    {isEn ? current.enTitle : current.viTitle}
                  </h3>
                  <p className="mt-2.5 max-w-[54ch] font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                    {isEn ? current.enDesc : current.viDesc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Visitor & Pilgrim quiet etiquette */}
            <div className="mt-5 border-t border-muted pt-5">
              <h3 className="font-sans text-sm font-semibold text-ink">
                {isEn ? "For pilgrims and visitors" : "Lưu ý cho khách hành hương"}
              </h3>
              <ul className="mt-2.5 space-y-1.5 font-body text-[length:var(--text-body)] leading-relaxed text-neutral-700">
                <li>
                  {isEn
                    ? "Modest attire is requested inside the church. Please keep quiet photography outside Mass hours."
                    : "Xin mặc trang phục lịch sự khi vào nhà thờ và giữ trật tự khi chụp ảnh ngoài giờ Thánh lễ."}
                </li>
                <li>
                  {isEn
                    ? "Reference English Mass is held on Sunday at 16:00. Verify schedule before visiting."
                    : "Lịch tham chiếu có Thánh lễ tiếng Anh lúc 16:00 Chúa nhật. Vui lòng kiểm tra trước khi đến."}
                </li>
              </ul>
              <Link
                href={directionsHref}
                className="mt-4 inline-flex min-h-10 items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                <MapPin aria-hidden size={16} />
                <span>{isEn ? "Directions to church" : "Chỉ đường đến nhà thờ"}</span>
                <ArrowRight aria-hidden size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
