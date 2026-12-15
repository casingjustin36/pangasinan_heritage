"use client";

import { useMemo, useState } from "react";
import { SearchForm } from "@/components/molecules/SearchForm";
import { StopCard } from "@/components/molecules/StopCard";
import { lines, stops, type LineId } from "@/lib/stops";
import { lineStyles } from "@/lib/lineStyles";

/**
 * O3 Stop Explorer. Line filter buttons and a search box above the grid of
 * stop cards. Filtering happens in the browser; every stop is already in the
 * pre-built HTML, so the grid also works before JavaScript loads.
 */
export function StopExplorer() {
  const [line, setLine] = useState<LineId | "all">("all");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stops.filter(
      (s) =>
        (line === "all" || s.line === line) &&
        (!q || `${s.name} ${s.town} ${s.kind} ${s.summary}`.toLowerCase().includes(q)),
    );
  }, [line, query]);

  const options: { id: LineId | "all"; label: string }[] = [{ id: "all", label: "All lines" }, ...lines.map((l) => ({ id: l.id, label: l.name }))];

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label="Filter by line" className="flex flex-wrap gap-2">
          {options.map((o) => {
            const on = line === o.id;
            const color = o.id === "all" ? "bg-ink border-ink" : `${lineStyles[o.id].bg} ${lineStyles[o.id].border}`;
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={on}
                onClick={() => setLine(o.id)}
                className={`min-h-[44px] rounded-full border-2 px-4 text-sm font-bold transition ${
                  on ? `${color} text-white` : "border-rule bg-white text-ink hover:border-ink"
                }`}
              >
                {o.label}
              </button>
            );
          })}
        </div>
        <div className="lg:w-80">
          <SearchForm value={query} onChange={setQuery} />
        </div>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        Showing {results.length} of {stops.length} stops
      </p>

      {results.length ? (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((s) => (
            <li key={s.slug}>
              <StopCard stop={s} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-card border-2 border-dashed border-rule bg-white p-8 text-center">
          <p className="font-bold text-ink">No stop matches “{query}”.</p>
          <p className="mt-1 text-sm text-muted">Try a town like Bolinao or a word like church.</p>
        </div>
      )}
    </div>
  );
}
