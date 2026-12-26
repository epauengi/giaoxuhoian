import { cookies } from "next/headers";
import { LOCALE_COOKIE } from "@/lib/i18n/config";
import bulletin from "./bulletin.module.css";

export default async function Loading() {
  const isEn = (await cookies()).get(LOCALE_COOKIE)?.value === "en";
  return (
    <div role="status" className={bulletin.page}>
      <span className="sr-only">{isEn ? "Loading content" : "Đang tải nội dung"}</span>
      <div aria-hidden className={bulletin.routeHeader}>
        <div className="parish-shell motion-safe:animate-pulse">
          <div className={`${bulletin.skeleton} h-12 w-3/4 max-w-lg bg-paper/20`} />
          <div className={`${bulletin.skeleton} mt-5 h-4 w-full max-w-xl bg-paper/20`} />
          <div className={`${bulletin.skeleton} mt-3 h-4 w-4/5 max-w-md bg-paper/20`} />
        </div>
      </div>
      <div aria-hidden className="parish-shell py-12 motion-safe:animate-pulse">
        <div className="grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className={`${bulletin.card} grid gap-5`}>
              <div className={`${bulletin.skeleton} h-5 w-32 bg-parish-stone`} />
              <div className="space-y-2">
                <div className={`${bulletin.skeleton} h-5 w-2/3 max-w-md bg-parish-stone`} />
                <div className={`${bulletin.skeleton} h-4 w-1/2 max-w-xs bg-muted/60`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
