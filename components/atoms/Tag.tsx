import type { ReactNode } from "react";

/** A6 Tag. A small outlined label for the kind of place (Nature, Faith, ...). */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-rule bg-white px-2.5 py-0.5 text-xs font-semibold text-muted">
      {children}
    </span>
  );
}
