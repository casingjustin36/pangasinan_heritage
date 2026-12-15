import { LineBadge } from "@/components/atoms/LineBadge";
import { stopsOnLine, type Line } from "@/lib/stops";

/** M5 Line Legend. Explains one line on the map: letter, name, route and number of stops. */
export function LineLegend({ line }: { line: Line }) {
  const count = stopsOnLine(line.id).length;
  return (
    <div className="flex items-start gap-3">
      <LineBadge line={line.id} label={line.code} title={line.name} />
      <div>
        <p className="font-bold text-ink">{line.name}</p>
        <p className="text-sm text-muted">
          {line.route} · {count} stops
        </p>
      </div>
    </div>
  );
}
