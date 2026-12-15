/**
 * M4 Fact List. Short label/value pairs about a stop, marked up as a
 * description list so screen readers read each label with its value.
 */
export function FactList({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-rule rounded-card border border-rule bg-white">
      {facts.map((f) => (
        <div key={f.label} className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4">
          <dt className="text-sm font-semibold text-muted">{f.label}</dt>
          <dd className="text-base font-bold text-ink sm:text-right">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
