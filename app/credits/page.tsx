import type { Metadata } from "next";
import { Heading, Text } from "@/components/atoms/Typography";
import { LineBadge } from "@/components/atoms/LineBadge";
import { photoCredits } from "@/lib/credits";
import { stopCode, stops } from "@/lib/stops";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Sources and licences of the photos used in Dalan Pangasinan.",
};

export default function CreditsPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Text variant="eyebrow">Thank you, photographers</Text>
      <Heading level={1} className="mt-2">
        Photo credits
      </Heading>
      <Text variant="lead" className="mt-4">
        Every photo comes from Wikimedia Commons. The photos were cropped to 8:5 and saved as WebP in three sizes. The
        authors and licences are listed below.
      </Text>
      <ul className="mt-8 divide-y divide-rule rounded-card border border-rule bg-white">
        {[...photoCredits]
          .sort((x, y) => stops.findIndex((s) => s.image === x.image) - stops.findIndex((s) => s.image === y.image))
          .map((c) => {
            const stop = stops.find((s) => s.image === c.image);
            return (
              <li key={c.image} className="flex gap-4 p-4">
                {stop && <LineBadge line={stop.line} label={stopCode(stop)} size="sm" />}
                <div className="min-w-0">
                  <p className="font-bold text-ink">{stop?.name ?? c.file}</p>
                  <p className="text-sm text-muted">
                    {c.author} · {c.license}
                  </p>
                  <a
                    href={c.source}
                    className="mt-1 inline-block break-all text-sm text-coast underline underline-offset-2"
                    rel="noopener noreferrer"
                  >
                    {c.file}
                  </a>
                </div>
              </li>
            );
          })}
      </ul>
    </section>
  );
}
