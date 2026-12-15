import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Heading, Text } from "@/components/atoms/Typography";
import { Photo } from "@/components/atoms/Photo";
import { LineBadge } from "@/components/atoms/LineBadge";
import { Tag } from "@/components/atoms/Tag";
import { Icon } from "@/components/atoms/Icon";
import { FactList } from "@/components/molecules/FactList";
import { RouteStrip } from "@/components/organisms/RouteStrip";
import { lineById, stopCode, stops } from "@/lib/stops";
import { lineStyles } from "@/lib/lineStyles";

/** Static Site Generation: one HTML page per stop is written at build time. */
export function generateStaticParams() {
  return stops.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const stop = stops.find((s) => s.slug === params.slug);
  return stop ? { title: `${stop.name}, ${stop.town}`, description: stop.summary } : {};
}

export default function StopPage({ params }: { params: { slug: string } }) {
  const stop = stops.find((s) => s.slug === params.slug);
  if (!stop) notFound();
  const line = lineById(stop.line);
  const code = stopCode(stop);
  const style = lineStyles[stop.line];

  return (
    <article>
      <header className={`${style.soft} border-b border-rule`}>
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/#map" className="underline-offset-4 hover:text-ink hover:underline">
              Line map
            </Link>{" "}
            / <span className={`font-bold ${style.text}`}>{line.name}</span> / {code}
          </nav>
          <div className="mt-4 flex items-start gap-4">
            <LineBadge line={stop.line} label={code} size="lg" title={`${line.name}, stop ${code}`} />
            <div>
              <Heading level={1} className="!text-3xl sm:!text-4xl">
                {stop.name}
              </Heading>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1 text-base font-semibold text-muted">
                  <Icon name="pin" size="sm" /> {stop.town}, Pangasinan
                </span>
                <Tag>{stop.kind}</Tag>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <Photo
            src={stop.image}
            alt={stop.alt}
            ratio="card"
            priority
            sizes="(min-width: 1024px) 700px, 100vw"
            className="rounded-card"
          />
          <Text variant="lead" className="mt-6 font-semibold !text-ink">
            {stop.summary}
          </Text>
          {stop.about.map((p) => (
            <Text key={p.slice(0, 24)} className="mt-4">
              {p}
            </Text>
          ))}
        </div>

        <aside className="space-y-5">
          <section aria-labelledby="facts-title">
            <Heading level={3} id="facts-title" className="mb-3">
              Quick facts
            </Heading>
            <FactList facts={stop.facts} />
          </section>
          <div className="flex gap-3 rounded-card border-l-[6px] border-signal bg-ink p-4 text-white">
            <Icon name="info" className="mt-0.5 text-signal" />
            <p className="text-sm leading-relaxed">
              <span className="font-bold text-signal">Before you go: </span>
              {stop.tip}
            </p>
          </div>
        </aside>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RouteStrip current={stop} />
      </div>
    </article>
  );
}
