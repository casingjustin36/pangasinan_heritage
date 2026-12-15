import Link from "next/link";
import { lines, stops, stopCode, type LineId } from "@/lib/stops";
import { lineStyles } from "@/lib/lineStyles";
import { colors } from "@/lib/tokens";
import { LineLegend } from "@/components/molecules/LineLegend";

/**
 * O1 Line Map. A schematic map of Pangasinan drawn like a transit map: each line
 * is a thick coloured path, each stop is a station you can click. Positions
 * follow real geography loosely (west coast on the left, Urdaneta on the right).
 */

type Point = [number, number];
type Label = { text: string; dx: number; dy: number; anchor: "start" | "middle" | "end" };

const stations: Record<string, { at: Point; label: Label }> = {
  "cape-bolinao-lighthouse": { at: [60, 120], label: { text: "Cape Bolinao", dx: 0, dy: -24, anchor: "start" } },
  "bolinao-church": { at: [190, 120], label: { text: "Bolinao Church", dx: 0, dy: 38, anchor: "middle" } },
  "hundred-islands": { at: [320, 120], label: { text: "Hundred Islands", dx: 0, dy: -24, anchor: "middle" } },
  "alaminos-houses": { at: [380, 250], label: { text: "Alaminos Houses", dx: -20, dy: 5, anchor: "end" } },
  "gulf-landing": { at: [470, 320], label: { text: "Gulf Landing", dx: 0, dy: 38, anchor: "middle" } },
  "provincial-capitol": { at: [600, 320], label: { text: "Capitol", dx: 0, dy: -24, anchor: "middle" } },
  "bangus-festival": { at: [720, 320], label: { text: "Bangus Festival", dx: 0, dy: 38, anchor: "middle" } },
  tondaligan: { at: [780, 190], label: { text: "Tondaligan", dx: 20, dy: 5, anchor: "start" } },
  "san-carlos": { at: [560, 420], label: { text: "San Carlos", dx: -20, dy: 5, anchor: "end" } },
  manaoag: { at: [860, 300], label: { text: "Manaoag", dx: 20, dy: 5, anchor: "start" } },
  urdaneta: { at: [940, 380], label: { text: "Urdaneta", dx: 0, dy: 38, anchor: "middle" } },
};

/** The path of each line, including the bends between stations. */
const routes: Record<LineId, Point[]> = {
  coast: [[60, 120], [320, 120], [380, 180], [380, 250]],
  gulf: [[470, 320], [720, 320], [780, 260], [780, 190]],
  pilgrim: [[560, 420], [740, 420], [860, 300], [940, 380]],
};

/** Dashed grey links: where you continue by road from one line to the next. */
const transfers: [Point, Point][] = [
  [[380, 250], [470, 320]],
  [[600, 320], [560, 420]],
];

const toPath = (pts: Point[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

export function LineMap() {
  return (
    <div className="rounded-card border border-rule bg-white p-4 shadow-panel sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 1000 470"
          className="h-auto w-full min-w-[720px]"
          role="group"
          aria-labelledby="map-title map-desc"
        >
          <title id="map-title">Dalan Pangasinan line map</title>
          <desc id="map-desc">
            Three heritage lines across Pangasinan. Each station links to its stop page.
          </desc>

          {/* Lingayen Gulf */}
          <path d="M430 0 H840 V140 Q700 250 560 250 Q440 240 430 150 Z" fill={colors.coast.soft} />
          <text x="640" y="105" textAnchor="middle" className="fill-coast text-[15px] font-bold tracking-[0.3em]" opacity="0.7">
            LINGAYEN GULF
          </text>
          <text x="18" y="40" className="fill-muted text-[12px] font-semibold tracking-[0.2em]">
            WEST COAST
          </text>

          {transfers.map(([a, b], i) => (
            <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={colors.muted} strokeWidth={3} strokeDasharray="6 7" />
          ))}

          {lines.map((line) => (
            <path
              key={line.id}
              d={toPath(routes[line.id])}
              fill="none"
              stroke={lineStyles[line.id].hex}
              strokeWidth={12}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {stops.map((stop) => {
            const s = stations[stop.slug];
            const [x, y] = s.at;
            const code = stopCode(stop);
            return (
              <Link key={stop.slug} href={`/stops/${stop.slug}/`} aria-label={`${code} ${stop.name}, ${stop.town}`} className="map-station">
                <circle cx={x} cy={y} r={22} fill="transparent" />
                <circle cx={x} cy={y} r={11} fill="white" stroke={lineStyles[stop.line].hex} strokeWidth={5} className="map-dot" />
                <text
                  x={x + s.label.dx}
                  y={y + s.label.dy}
                  textAnchor={s.label.anchor}
                  className="fill-ink text-[15px] font-bold"
                >
                  <tspan className={`${lineStyles[stop.line].text} fill-current font-black`}>{code}</tspan> {s.label.text}
                </text>
              </Link>
            );
          })}
        </svg>
      </div>
      <div className="mt-4 grid gap-4 border-t border-rule pt-4 sm:grid-cols-3">
        {lines.map((line) => (
          <LineLegend key={line.id} line={line} />
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">
        <span className="mr-2 inline-block w-8 border-t-[3px] border-dashed border-muted align-middle" aria-hidden="true" />
        Continue by road to the next line.
      </p>
    </div>
  );
}
