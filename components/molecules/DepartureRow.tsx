import Link from "next/link";
import { LineBadge } from "@/components/atoms/LineBadge";
import { lineById, stopCode, type Stop } from "@/lib/stops";

/**
 * M6 Departure Row. One line of the departure board: station code, stop name
 * in yellow monospace, and the town. Links to the stop's page.
 */
export function DepartureRow({ stop }: { stop: Stop }) {
  const code = stopCode(stop);
  return (
    <li>
      <Link
        href={`/stops/${stop.slug}/`}
        className="grid min-h-[44px] grid-cols-[auto_1fr] items-center gap-3 px-3 py-2 transition hover:bg-white/10 sm:grid-cols-[auto_1fr_auto]"
      >
        <LineBadge line={stop.line} label={code} size="sm" title={`${lineById(stop.line).name}, stop ${code}`} />
        <span className="truncate font-mono text-sm font-bold uppercase tracking-wider text-signal">{stop.name}</span>
        <span className="hidden font-mono text-xs uppercase tracking-wider text-white/70 sm:block">{stop.town}</span>
      </Link>
    </li>
  );
}
