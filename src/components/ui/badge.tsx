import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "outline",
  ...props
}: React.ComponentProps<"span"> & { variant?: "outline" | "solid" | "accent" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 font-sans text-xs font-medium",
        variant === "outline" && "border-muted bg-parish-stone text-ink",
        variant === "solid" && "border-ink bg-ink text-paper",
        variant === "accent" && "border-accent bg-accent text-paper",
        className,
      )}
      {...props}
    />
  );
}
