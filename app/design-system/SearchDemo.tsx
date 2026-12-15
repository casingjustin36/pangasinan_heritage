"use client";

import { useState } from "react";
import { SearchForm } from "@/components/molecules/SearchForm";

/** Live SearchForm for the design-system page (the form needs state). */
export function SearchDemo() {
  const [q, setQ] = useState("");
  return (
    <div className="max-w-sm">
      <SearchForm value={q} onChange={setQ} />
      <p className="mt-2 text-sm text-muted">Typed value: {q ? `“${q}”` : "(empty)"}</p>
    </div>
  );
}
