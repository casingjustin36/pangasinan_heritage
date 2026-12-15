import Link from "next/link";
import { Photo } from "@/components/atoms/Photo";
import { LineBadge } from "@/components/atoms/LineBadge";
import { Tag } from "@/components/atoms/Tag";
import { Icon } from "@/components/atoms/Icon";
import { lineById, stopCode, type Stop } from "@/lib/stops";
import { lineStyles } from "@/lib/lineStyles";

/**
 * M1 Stop Card. Photo, station code, name, town and kind. A coloured bar on top
 * shows which line the stop belongs to. The whole card is one link.
 */
export function StopCard({ stop, priority = false }: { stop: Stop; priority?: boolean }) {
  const line = lineById(stop.line);
  const code = stopCode(stop);
  return (
    <Link
      href={`/stops/${stop.slug}/`}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-rule bg-white shadow-panel transition hover:-translate-y-0.5"
    >
      <span className={`block h-1.5 ${lineStyles[stop.line].bg}`} aria-hidden="true" />
      <Photo src={stop.image} alt={stop.alt} priority={priority} />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2">
          <LineBadge line={stop.line} label={code} size="sm" title={`${line.name}, stop ${code}`} />
          <Tag>{stop.kind}</Tag>
        </div>
        <h3 className="text-lg font-bold leading-snug text-ink group-hover:underline">{stop.name}</h3>
        <p className="flex items-center gap-1 text-sm text-muted">
          <Icon name="pin" size="sm" /> {stop.town}
        </p>
        <p className="text-sm leading-relaxed text-muted">{stop.summary}</p>
      </div>
    </Link>
  );
}
