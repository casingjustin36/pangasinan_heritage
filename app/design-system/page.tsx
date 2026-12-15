import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Heading, Text } from "@/components/atoms/Typography";
import { Icon, type IconName } from "@/components/atoms/Icon";
import { Button } from "@/components/atoms/Button";
import { Photo } from "@/components/atoms/Photo";
import { LineBadge } from "@/components/atoms/LineBadge";
import { Tag } from "@/components/atoms/Tag";
import { Logo } from "@/components/atoms/Logo";
import { StopCard } from "@/components/molecules/StopCard";
import { NavigationItem } from "@/components/molecules/NavigationItem";
import { FactList } from "@/components/molecules/FactList";
import { LineLegend } from "@/components/molecules/LineLegend";
import { DepartureRow } from "@/components/molecules/DepartureRow";
import { DepartureBoard } from "@/components/organisms/DepartureBoard";
import { RouteStrip } from "@/components/organisms/RouteStrip";
import { SearchDemo } from "./SearchDemo";
import { colors } from "@/lib/tokens";
import { lines, stops } from "@/lib/stops";


export const metadata: Metadata = {
  title: "Design system",
  description: "The atoms, molecules and organisms that build Dalan Pangasinan.",
};

function Specimen({ id, name, note, children }: { id: string; name: string; note: string; children: ReactNode }) {
  return (
    <section id={id.toLowerCase()} aria-labelledby={`${id}-title`} className="min-w-0 rounded-card border border-rule bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <span className="rounded bg-ink px-2 py-0.5 font-mono text-xs font-bold text-signal">{id}</span>
        <Heading level={3} id={`${id}-title`}>
          {name}
        </Heading>
      </div>
      <Text variant="small" className="mt-1">
        {note}
      </Text>
      <div className="mt-5">{children}</div>
    </section>
  );
}

const swatches: { name: string; hex: string; dark?: boolean }[] = [
  { name: "ink", hex: colors.ink, dark: true },
  { name: "muted", hex: colors.muted, dark: true },
  { name: "rule", hex: colors.rule },
  { name: "paper", hex: colors.paper },
  { name: "signal", hex: colors.signal },
  { name: "coast", hex: colors.coast.DEFAULT, dark: true },
  { name: "coast-soft", hex: colors.coast.soft },
  { name: "gulf", hex: colors.gulf.DEFAULT, dark: true },
  { name: "gulf-soft", hex: colors.gulf.soft },
  { name: "pilgrim", hex: colors.pilgrim.DEFAULT, dark: true },
  { name: "pilgrim-soft", hex: colors.pilgrim.soft },
];

const icons: IconName[] = ["pin", "search", "arrowRight", "arrowLeft", "clock", "info", "map", "menu", "close"];

export default function DesignSystemPage() {
  const sample = stops.find((s) => s.slug === "bolinao-church")!;
  const routeSample = stops.find((s) => s.slug === "provincial-capitol")!;
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Text variant="eyebrow">Atomic design</Text>
      <Heading level={1} className="mt-2">
        Design system
      </Heading>
      <Text variant="lead" className="mt-4 max-w-2xl">
        Every part of the site is built from these pieces. Atoms are the smallest, molecules combine atoms, and organisms
        are full sections of a page. Pages only arrange organisms.
      </Text>

      <Heading level={2} className="mt-12">
        Atoms
      </Heading>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Specimen id="A0" name="Colour tokens" note="From lib/tokens.ts. One strong colour per line, signal yellow for focus and accents.">
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {swatches.map((s) => (
              <li key={s.name} className="overflow-hidden rounded-badge border border-rule">
                <span className="block h-12" style={{ background: s.hex }} />
                <span className="block px-2 py-1 text-xs">
                  <b>{s.name}</b>
                  <br />
                  <span className="font-mono text-muted">{s.hex}</span>
                </span>
              </li>
            ))}
          </ul>
        </Specimen>

        <Specimen id="A1" name="Typography" note="Heavy signage headings, 16px+ body text, monospace for the departure board.">
          <Heading level={1} className="!text-4xl">Heading 1</Heading>
          <Heading level={2} className="mt-2">Heading 2</Heading>
          <Heading level={3} className="mt-2">Heading 3</Heading>
          <Text variant="lead" className="mt-3">Lead text introduces a section.</Text>
          <Text className="mt-1">Body text for stories about each stop.</Text>
          <Text variant="eyebrow" className="mt-2">Eyebrow label</Text>
          <Text variant="mono" className="mt-2 rounded bg-ink px-2 py-1 font-bold uppercase text-signal">Mono · board text</Text>
        </Specimen>

        <Specimen id="A2" name="Icon" note="Inline SVG line icons at 16, 20 or 24px. Always next to text.">
          <ul className="flex flex-wrap gap-4">
            {icons.map((n) => (
              <li key={n} className="flex flex-col items-center gap-1 text-xs text-muted">
                <span className="grid h-11 w-11 place-items-center rounded-badge border border-rule text-ink">
                  <Icon name={n} size="lg" />
                </span>
                {n}
              </li>
            ))}
          </ul>
        </Specimen>

        <Specimen id="A3" name="Button" note="A link styled as a button, at least 44px tall. Four variants.">
          <div className="flex flex-wrap gap-3">
            <Button href="/#map" icon="map" iconSide="left">Primary</Button>
            <Button href="/#stops" variant="outline" icon="arrowRight">Outline</Button>
            <span className="rounded-badge bg-ink p-2">
              <Button href="/#stops" variant="signal">Signal</Button>
            </span>
            <Button href="/credits/" variant="ghost">Ghost</Button>
          </div>
        </Specimen>

        <Specimen id="A4" name="Photo" note="Fixed 8:5 box with a 480 / 768 / 960 px srcset and lazy loading.">
          <Photo src={sample.image} alt={sample.alt} className="max-w-sm rounded-card" />
        </Specimen>

        <Specimen id="A5" name="Line Badge" note="Station code on the line colour. Three sizes.">
          <div className="flex flex-wrap items-center gap-3">
            <LineBadge line="coast" label="C1" size="sm" />
            <LineBadge line="gulf" label="G2" />
            <LineBadge line="pilgrim" label="P3" size="lg" />
            <LineBadge line="coast" label="C" />
            <LineBadge line="gulf" label="G" />
            <LineBadge line="pilgrim" label="P" />
          </div>
        </Specimen>

        <Specimen id="A6" name="Tag" note="The kind of place.">
          <div className="flex flex-wrap gap-2">
            {["Nature", "History", "Faith", "Architecture", "Festival"].map((k) => (
              <Tag key={k}>{k}</Tag>
            ))}
          </div>
        </Specimen>

        <Specimen id="A7" name="Logo" note="Three lines meeting at one station.">
          <div className="flex items-center gap-4">
            <Logo size={56} />
            <span className="rounded-badge bg-ink p-2">
              <Logo size={36} />
            </span>
          </div>
        </Specimen>
      </div>

      <Heading level={2} className="mt-14">
        Molecules
      </Heading>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Specimen id="M1" name="Stop Card" note="Line bar, photo, code, kind, name, town and summary. One link.">
          <div className="max-w-xs">
            <StopCard stop={sample} />
          </div>
        </Specimen>
        <div className="space-y-5">
          <Specimen id="M2" name="Search Form" note="Labelled search box that filters as you type.">
            <SearchDemo />
          </Specimen>
          <Specimen id="M3" name="Navigation Item" note="Header link; the current page has a yellow bar.">
            <div className="flex rounded-badge bg-ink px-2">
              <NavigationItem href="/design-system/" label="Active" active />
              <NavigationItem href="/credits/" label="Normal" />
            </div>
          </Specimen>
        </div>
        <Specimen id="M4" name="Fact List" note="Label and value pairs in a description list.">
          <FactList facts={sample.facts} />
        </Specimen>
        <div className="space-y-5">
          <Specimen id="M5" name="Line Legend" note="Explains one line of the map.">
            <div className="space-y-3">
              {lines.map((l) => (
                <LineLegend key={l.id} line={l} />
              ))}
            </div>
          </Specimen>
          <Specimen id="M6" name="Departure Row" note="One row of the departure board.">
            <ul className="rounded-badge bg-ink">
              <DepartureRow stop={sample} />
            </ul>
          </Specimen>
        </div>
      </div>

      <Heading level={2} className="mt-14">
        Organisms
      </Heading>
      <div className="mt-5 grid gap-5">
        <div className="grid gap-5 lg:grid-cols-2">
          <Specimen id="O2" name="Departure Board" note="Hero sign listing the first two stops of each line.">
            <DepartureBoard />
          </Specimen>
          <Specimen id="O1 · O3 · O5 · O6" name="Line Map, Stop Explorer, Header, Footer" note="Shown on the home page and on every page.">
            <ul className="space-y-2 text-sm">
              <li><b>O1 Line Map</b>: SVG transit map with a clickable station for every stop.</li>
              <li><b>O3 Stop Explorer</b>: line filter buttons + Search Form + grid of Stop Cards.</li>
              <li><b>O5 Header Navigation</b>: logo and Navigation Items; sticky at the top.</li>
              <li><b>O6 Footer</b>: lines, links and project note.</li>
            </ul>
            <div className="mt-4">
              <Button href="/#map" variant="outline" icon="arrowRight">See them on the home page</Button>
            </div>
          </Specimen>
        </div>
        <Specimen id="O4" name="Route Strip" note="The stops of one line in order, with “You are here” and previous / next.">
          <RouteStrip current={routeSample} />
        </Specimen>
      </div>
    </div>
  );
}
