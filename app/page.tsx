import { Heading, Text } from "@/components/atoms/Typography";
import { Button } from "@/components/atoms/Button";
import { DepartureBoard } from "@/components/organisms/DepartureBoard";
import { LineMap } from "@/components/organisms/LineMap";
import { StopExplorer } from "@/components/organisms/StopExplorer";
import { lines, stops } from "@/lib/stops";

const towns = new Set(stops.map((s) => s.town)).size;

const steps = [
  { n: "1", title: "Pick a line", text: "Coast for islands and cliffs, Gulf for history and food, Pilgrim for old churches." },
  { n: "2", title: "Follow the stops", text: "Each stop page has the story, quick facts and a tip before you go." },
  { n: "3", title: "Ride by road", text: "The lines are a way to plan a trip. Buses and jeeps link the towns along the way." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-rule bg-white">
        <div className="flex h-2" aria-hidden="true">
          <span className="flex-1 bg-coast" />
          <span className="flex-1 bg-gulf" />
          <span className="flex-1 bg-pilgrim" />
        </div>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-16">
          <div>
            <Text variant="eyebrow">Pangasinan heritage, one line at a time</Text>
            <Heading level={1} className="mt-3">
              Ride the heritage lines of Pangasinan.
            </Heading>
            <Text variant="lead" className="mt-5 max-w-xl">
              Eleven heritage stops on three lines, from the cliffs of Bolinao to the churches of Urdaneta. Pick a line,
              follow the stops, and read what makes each place worth the trip.
            </Text>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/#map" icon="map" iconSide="left">
                Open the line map
              </Button>
              <Button href="/#stops" variant="outline" icon="arrowRight">
                Browse all stops
              </Button>
            </div>
            <ul className="mt-8 flex gap-8">
              {[
                [lines.length, "lines"],
                [stops.length, "stops"],
                [towns, "towns"],
              ].map(([n, label]) => (
                <li key={label} className="text-3xl font-black text-ink">
                  {n} <span className="text-sm font-semibold text-muted">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <DepartureBoard />
        </div>
      </section>

      {/* Map */}
      <section id="map" aria-labelledby="map-heading" className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <Text variant="eyebrow">Line map</Text>
        <Heading level={2} id="map-heading" className="mt-2">
          Three lines across the province
        </Heading>
        <Text variant="lead" className="mt-3 max-w-2xl">
          Tap a station to open its stop. The map is not to scale: it shows the order of the stops, like a train map.
        </Text>
        <div className="mt-6">
          <LineMap />
        </div>
      </section>

      {/* All stops */}
      <section id="stops" aria-labelledby="stops-heading" className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <Text variant="eyebrow">All stops</Text>
        <Heading level={2} id="stops-heading" className="mt-2">
          Find a stop
        </Heading>
        <div className="mt-6">
          <StopExplorer />
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <Heading level={2} id="how-heading">
          How to use the map
        </Heading>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="rounded-card border border-rule bg-white p-5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-signal text-lg font-black text-ink" aria-hidden="true">
                {s.n}
              </span>
              <Heading level={3} className="mt-3">
                {s.title}
              </Heading>
              <Text variant="small" className="mt-1">
                {s.text}
              </Text>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
