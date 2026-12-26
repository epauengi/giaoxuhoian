import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, MapPin } from "lucide-react";

type FooterColumn = { title: string; links: ReadonlyArray<readonly [href: string, label: string]> };

type CinematicFooterProps = {
  eyebrow: string;
  title: string;
  description: string;
  contact: { address: string; email: string };
  columns: ReadonlyArray<FooterColumn>;
  emergency: FooterColumn;
  copyright: string;
  diocese: string;
  locale?: "vi" | "en";
};

export function CinematicFooter({
  eyebrow,
  title,
  description,
  contact,
  columns,
  emergency,
  copyright,
  diocese,
  locale = "vi",
}: CinematicFooterProps) {
  const isEn = locale === "en";
  const linkStyle =
    "inline-flex min-h-10 items-center gap-2 text-paper/85 underline-offset-4 transition-colors duration-200 hover:text-accent-on-ink hover:underline";

  return (
    <footer
      aria-label={isEn ? `${title} information` : `Thông tin ${title}`}
      className="parish-footer border-t border-paper/12 bg-ink pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-paper lg:pb-0"
    >
      <div className="parish-shell grid gap-x-12 gap-y-10 py-12 lg:grid-cols-[minmax(18rem,1.05fr)_2fr] lg:py-16">
        <div>
          <div className="flex items-center gap-3.5">
            <Image
              src="/brand/nep-hien-reversed.svg"
              alt=""
              width={44}
              height={44}
              loading="eager"
              className="size-11 shrink-0 object-contain"
            />
            <div>
              <p className="font-serif text-2xl font-medium leading-tight text-paper">{title}</p>
              <p className="mt-1 font-sans text-sm text-accent-on-ink">
                {diocese} ({eyebrow})
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-neutral-400">
            {description}
          </p>
          <address className="mt-4 flex flex-col items-start gap-0.5 font-sans text-sm not-italic">
            <Link href="/lien-he" className={linkStyle}>
              <MapPin aria-hidden size={16} className="shrink-0 text-accent-on-ink" />
              {contact.address}
            </Link>
            {contact.email && (
              <a href={`mailto:${contact.email}`} className={`${linkStyle} break-all`}>
                <Mail aria-hidden size={16} className="shrink-0 text-accent-on-ink" />
                {contact.email}
              </a>
            )}
          </address>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {[...columns, emergency].map(({ title: colTitle, links }, index) => (
            <nav key={colTitle} aria-labelledby={`footer-section-${index}`} className="pt-1">
              <p id={`footer-section-${index}`} className="font-serif text-base font-medium text-accent-on-ink">
                {colTitle}
              </p>
              <ul className="mt-3 space-y-0.5 font-sans text-sm">
                {links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className={linkStyle}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-paper/12">
        <div className="parish-shell flex flex-wrap items-center justify-between gap-x-6 font-sans text-xs leading-relaxed text-neutral-400">
          <p className="py-4">© {copyright}</p>
          <p className="py-4">
            {isEn ? "Church photo: " : "Ảnh nhà thờ: "}
            <a
              className="underline underline-offset-2 transition-colors hover:text-paper"
              href="https://commons.wikimedia.org/wiki/File:Hoi_An_Catholic_Church_1.jpg"
            >
              Christophe95
            </a>
            {" · "}
            <a
              className="underline underline-offset-2 transition-colors hover:text-paper"
              href="https://creativecommons.org/licenses/by-sa/4.0/"
            >
              CC BY-SA 4.0
            </a>
            {isEn ? " · resized and cropped" : " · đã đổi kích thước và cắt khung"}.
          </p>
          <a href="#main-content" className={`${linkStyle} py-2 text-sm text-paper`}>
            <ArrowUp aria-hidden size={16} />
            {isEn ? "Back to top" : "Lên đầu trang"}
          </a>
        </div>
      </div>
    </footer>
  );
}
