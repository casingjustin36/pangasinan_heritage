import type { ReactNode } from "react";

/**
 * A1 Typography. Headings use heavy, tight signage lettering; body text stays
 * at 16px or more with a relaxed line height for easy reading on phones.
 */
const headingSizes = {
  1: "text-3xl sm:text-5xl font-black tracking-tight",
  2: "text-2xl sm:text-3xl font-extrabold tracking-tight",
  3: "text-lg sm:text-xl font-bold",
} as const;

export function Heading({
  level = 2,
  children,
  className = "",
  id,
}: {
  level?: 1 | 2 | 3;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const Tag = `h${level}` as "h1" | "h2" | "h3";
  return (
    <Tag id={id} className={`leading-tight text-ink ${headingSizes[level]} ${className}`}>
      {children}
    </Tag>
  );
}

const textVariants = {
  body: "text-base leading-relaxed text-ink",
  lead: "text-lg leading-relaxed text-muted",
  small: "text-sm leading-normal text-muted",
  eyebrow: "text-xs font-bold uppercase tracking-[0.18em] text-muted",
  mono: "font-mono text-sm tracking-wide",
} as const;

export function Text({
  variant = "body",
  as: Tag = "p",
  children,
  className = "",
}: {
  variant?: keyof typeof textVariants;
  as?: "p" | "span" | "div";
  children: ReactNode;
  className?: string;
}) {
  return <Tag className={`${textVariants[variant]} ${className}`}>{children}</Tag>;
}
