import { Heading, Text } from "@/components/atoms/Typography";
import { Button } from "@/components/atoms/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
      <p className="mx-auto inline-block rounded-badge bg-ink px-4 py-2 font-mono text-sm font-bold uppercase tracking-[0.2em] text-signal">
        Error 404 · No such stop
      </p>
      <Heading level={1} className="mt-6">
        This stop is not on the map.
      </Heading>
      <Text variant="lead" className="mt-4">
        The page may have moved, or the link has a typo. Head back to the line map to find your stop.
      </Text>
      <div className="mt-8 flex justify-center">
        <Button href="/#map" icon="map" iconSide="left">
          Back to the line map
        </Button>
      </div>
    </section>
  );
}
