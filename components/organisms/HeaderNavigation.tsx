"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationItem } from "@/components/molecules/NavigationItem";
import { Logo } from "@/components/atoms/Logo";

const items = [
  { href: "/", label: "Home" },
  { href: "/#map", label: "Line map" },
  { href: "/#stops", label: "All stops" },
  { href: "/design-system/", label: "Design system" },
  { href: "/credits/", label: "Credits" },
];

/**
 * O5 Header Navigation. Black bar with the logo and links. On phones the
 * links sit on their own row and scroll sideways, so no menu button is needed.
 */
export function HeaderNavigation() {
  const pathname = usePathname();
  const isActive = (href: string) => !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <header className="sticky top-0 z-40 bg-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-signal focus:px-3 focus:py-2 focus:font-bold focus:text-ink">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link href="/" className="flex min-h-[44px] items-center gap-3" aria-label="Dalan Pangasinan home">
          <Logo />
          <span className="leading-none">
            <span className="block text-lg font-black tracking-tight text-white">Dalan Pangasinan</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">Heritage line map</span>
          </span>
        </Link>
        <nav aria-label="Main" className="-mx-2 overflow-x-auto">
          <ul className="flex whitespace-nowrap">
            {items.map((it) => (
              <li key={it.href}>
                <NavigationItem href={it.href} label={it.label} active={isActive(it.href)} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
