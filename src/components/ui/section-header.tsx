import { cn } from "@/lib/utils";

export function SectionHeader({
  label,
  title,
  className,
  invert = false,
  as: Heading = "h2",
}: {
  label?: string;
  title: string;
  className?: string;
  invert?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <header className={cn("mb-5", className)}>
      <Heading
        className={cn(
          "text-balance font-serif font-medium tracking-[-0.025em]",
          Heading === "h1"
            ? "text-[clamp(2.25rem,4.6vw,3.65rem)] leading-[1.06]"
            : "text-[length:var(--text-section)] leading-[1.15]",
          invert ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </Heading>
      {label && (
        <p
          className={cn(
            "mt-2 font-sans text-sm font-medium",
            invert ? "text-accent-on-ink" : "text-neutral-600",
          )}
        >
          {label}
        </p>
      )}
    </header>
  );
}
