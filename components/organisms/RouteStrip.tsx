import Link from "next/link";
import { lineById, stopCode, stopsOnLine, type Stop } from "@/lib/stops";
import { lineStyles } from "@/lib/lineStyles";
import { Button } from "@/components/atoms/Button";

/**
 * O4 Route Strip. The stops of one line in order, joined by a coloured bar,
 * with the current stop marked "You are here". Previous / next buttons below.
 */
export function RouteStrip({ current }: { current: Stop }) {
  const line = lineById(current.line);
  const route = stopsOnLine(current.line);
  const i = route.findIndex((s) => s.slug === current.slug);
  const prev = route[i - 1];
  const next = route[i + 1];
  const style = lineStyles[current.line];

  return (
    <nav aria-label={`${line.name} stops`} className="rounded-card border border-rule bg-white p-4 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
        {line.name} · {line.route}
      </p>
      <ol className="mt-4 flex overflow-x-auto pb-2">
        {route.map((s, k) => {
          const here = s.slug === current.slug;
          return (
            <li key={s.slug} className="relative flex min-w-[76px] flex-1 sm:min-w-[110px] flex-col items-center text-center">
              <span
                className={`absolute top-[13px] h-2 ${style.bg} ${k === 0 ? "left-1/2" : "left-0"} ${
                  k === route.length - 1 ? "right-1/2" : "right-0"
                }`}
                aria-hidden="true"
              />
              <Link
                href={`/stops/${s.slug}/`}
                aria-current={here ? "page" : undefined}
                className="relative z-10 flex flex-col items-center gap-2 px-1"
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full border-[5px] ${style.border} ${
                    here ? `${style.bg} ring-4 ring-signal` : "bg-white"
                  }`}
                  aria-hidden="true"
                />
                <span className={`text-xs font-black ${style.text}`}>{stopCode(s)}</span>
                <span className={`text-sm leading-tight ${here ? "font-black text-ink" : "font-semibold text-muted hover:text-ink"}`}>
                  {s.name}
                </span>
                {here && <span className="rounded bg-signal px-1.5 text-[11px] font-bold uppercase text-ink">You are here</span>}
              </Link>
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex flex-wrap justify-between gap-3 border-t border-rule pt-4">
        {prev ? (
          <Button href={`/stops/${prev.slug}/`} variant="outline" icon="arrowLeft" iconSide="left">
            {prev.name}
          </Button>
        ) : (
          <span className="self-center text-sm text-muted">First stop of the line</span>
        )}
        {next ? (
          <Button href={`/stops/${next.slug}/`} variant="primary" icon="arrowRight">
            Next: {next.name}
          </Button>
        ) : (
          <span className="self-center text-sm text-muted">Last stop of the line</span>
        )}
      </div>
    </nav>
  );
}
