/** Quiet architectural three-arch divider between major sections */
export function Ornament() {
  return (
    <div aria-hidden className="relative flex items-center justify-center py-6">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-muted" />
      <svg
        viewBox="0 0 40 16"
        className="relative h-4 w-12 bg-paper px-1.5 text-neutral-500/60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      >
        <path d="M1 15v-3q0-4 5-7 5 3 5 7v3M14 15V9q0-5 6-8 6 3 6 8v6m3 0v-3q0-4 5-7 5 3 5 7v3" />
      </svg>
    </div>
  );
}
