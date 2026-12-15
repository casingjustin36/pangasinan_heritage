import Link from "next/link";

/**
 * M3 Navigation Item. A header link. The current page gets a yellow bar
 * underneath and aria-current="page" for screen readers.
 */
export function NavigationItem({ href, label, active = false }: { href: string; label: string; active?: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative inline-flex min-h-[44px] items-center px-2 text-[13px] font-bold transition sm:px-3 sm:text-sm ${
        active ? "text-signal" : "text-white/85 hover:text-white"
      }`}
    >
      {label}
      {active && <span className="absolute inset-x-2 bottom-1 sm:inset-x-3 h-1 rounded-full bg-signal" aria-hidden="true" />}
    </Link>
  );
}
