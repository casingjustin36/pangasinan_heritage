import type { LineId } from "@/lib/stops";
import { lineStyles } from "@/lib/lineStyles";

/**
 * A5 Line Badge. The square station code ("C1", "G3") or line letter ("P"),
 * white on the line colour, like a sign at a train station.
 */
const sizes = {
  sm: "h-7 min-w-7 px-1.5 text-xs",
  md: "h-9 min-w-9 px-2 text-sm",
  lg: "h-14 min-w-14 px-3 text-xl",
} as const;

export function LineBadge({
  line,
  label,
  size = "md",
  title,
}: {
  line: LineId;
  label: string;
  size?: keyof typeof sizes;
  /** Read out by screen readers in place of the short code, e.g. "Coast Line, stop 1". */
  title?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-badge font-black tracking-wide text-white ${lineStyles[line].bg} ${sizes[size]}`}
      aria-label={title}
      role={title ? "img" : undefined}
    >
      {label}
    </span>
  );
}
