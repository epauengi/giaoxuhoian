import { cva, type VariantProps } from "class-variance-authority";
import Link, { type LinkProps } from "next/link";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 font-sans text-sm font-semibold transition-[color,background-color,border-color,transform] duration-200 active:translate-y-px motion-reduce:active:translate-y-0 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-paper border border-transparent hover:bg-accent hover:text-paper",
        secondary:
          "border border-muted bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper",
        link: "rounded-none px-0 text-accent underline-offset-4 decoration-2 decoration-accent hover:underline",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

export function Button({
  className,
  variant,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export function ButtonLink({
  className,
  variant,
  ...props
}: LinkProps & Omit<React.ComponentProps<"a">, keyof LinkProps> & VariantProps<typeof buttonVariants>) {
  return <Link className={cn(buttonVariants({ variant }), className)} {...props} />;
}
