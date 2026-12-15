import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

/**
 * A3 Button. Every button here moves the visitor somewhere, so it renders a
 * link. Height is at least 44px so it is easy to tap on a phone.
 */
const variants = {
  primary: "bg-ink text-white hover:bg-black",
  signal: "bg-signal text-ink hover:brightness-95",
  outline: "border-2 border-ink bg-white text-ink hover:bg-paper",
  ghost: "text-ink underline-offset-4 hover:underline",
} as const;

export function Button({
  href,
  children,
  variant = "primary",
  icon,
  iconSide = "right",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  icon?: IconName;
  iconSide?: "left" | "right";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-badge px-5 text-base font-bold transition ${variants[variant]} ${className}`}
    >
      {icon && iconSide === "left" && <Icon name={icon} />}
      {children}
      {icon && iconSide === "right" && <Icon name={icon} />}
    </Link>
  );
}
