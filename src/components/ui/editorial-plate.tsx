import Image from "next/image";
import { cn } from "@/lib/utils";

/** Honest typographic bulletin plate (never a pseudo-image placeholder). */
export function EditorialPlate({
  title,
  label,
  marker,
  caption,
  logo = false,
  invert = false,
  className,
}: {
  title: string;
  label?: string;
  marker?: string;
  caption?: string;
  logo?: boolean;
  invert?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border",
        invert
          ? "border-paper/20 border-t-[3px] border-t-accent-on-ink bg-ink text-paper"
          : "border-muted border-t-[3px] border-t-accent bg-parish-stone text-ink",
        className
      )}
    >
      <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          {label ? (
            <p
              className={cn(
                "font-sans text-xs font-semibold uppercase tracking-[0.14em]",
                invert ? "text-accent-on-ink" : "text-accent"
              )}
            >
              {label}
            </p>
          ) : (
            <span />
          )}
          {logo ? (
            <Image
              src={invert ? "/brand/nep-hien-reversed.svg" : "/brand/nep-hien.svg"}
              alt=""
              width={56}
              height={56}
              className="size-11 object-contain sm:size-12"
            />
          ) : null}
        </div>
        <div className="flex items-end justify-between gap-5">
          <p className="max-w-[18ch] font-serif text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
            {title}
          </p>
          {marker ? (
            <p
              className={cn(
                "shrink-0 font-serif text-3xl font-semibold tabular-nums sm:text-4xl",
                invert ? "text-accent-on-ink" : "text-accent"
              )}
            >
              {marker}
            </p>
          ) : null}
        </div>
      </div>
      {caption ? (
        <p
          className={cn(
            "border-t px-5 py-2.5 font-sans text-xs leading-relaxed sm:px-7",
            invert
              ? "border-paper/15 text-paper/75"
              : "border-muted text-neutral-600"
          )}
        >
          {caption}
        </p>
      ) : null}
    </div>
  );
}
