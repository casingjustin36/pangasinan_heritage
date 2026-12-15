import Link from "next/link";
import { DepartureRow } from "@/components/molecules/DepartureRow";
import { lines, stopsOnLine } from "@/lib/stops";

/**
 * O2 Departure Board. The black sign in the hero. It lists the first two
 * stops of every line, in yellow monospace like a station board.
 */
export function DepartureBoard() {
  const rows = lines.flatMap((l) => stopsOnLine(l.id).slice(0, 2));
  return (
    <section aria-labelledby="board-title" className="overflow-hidden rounded-card bg-ink shadow-panel ring-1 ring-black">
      <div className="flex items-center justify-between border-b border-white/15 px-4 py-3">
        <h2 id="board-title" className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-white">
          Heritage departures
        </h2>
        <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal">
          <span className="h-2 w-2 animate-pulse rounded-full bg-signal motion-reduce:animate-none" aria-hidden="true" />
          Daily
        </span>
      </div>
      <ul className="divide-y divide-white/10 py-1">
        {rows.map((s) => (
          <DepartureRow key={s.slug} stop={s} />
        ))}
      </ul>
      <Link
        href="/#stops"
        className="flex min-h-[44px] items-center justify-center border-t border-white/15 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white/80 hover:text-signal"
      >
        All stops →
      </Link>
    </section>
  );
}
