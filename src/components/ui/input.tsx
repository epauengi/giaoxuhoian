import { cn } from "@/lib/utils";

const fieldClasses =
  "min-h-11 w-full rounded-xl border border-muted bg-paper px-3.5 py-2.5 font-body text-base text-ink placeholder:text-neutral-500 transition-[color,background-color,border-color] duration-150 focus-visible:border-accent disabled:bg-muted disabled:opacity-60";

export function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-sans text-sm font-medium text-ink">
        {label}
        {required && <span aria-hidden="true" className="text-seal"> *</span>}
      </span>
      {children}
    </label>
  );
}

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(fieldClasses, className)} {...props} />;
}

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(fieldClasses, "min-h-28", className)} {...props} />;
}

export function Select({ className, ...props }: React.ComponentProps<"select">) {
  return <select className={cn(fieldClasses, className)} {...props} />;
}
