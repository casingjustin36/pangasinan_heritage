"use client";

import { Icon } from "@/components/atoms/Icon";

/**
 * M2 Search Form. A labelled search box. It filters as you type, so there is
 * no submit button; pressing Enter does nothing harmful either.
 */
export function SearchForm({
  value,
  onChange,
  label = "Search stops",
  placeholder = "Try “church” or “Dagupan”",
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
}) {
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="w-full">
      <label htmlFor="stop-search" className="mb-1 block text-sm font-bold text-ink">
        {label}
      </label>
      <div className="flex min-h-[48px] items-center gap-2 rounded-badge border-2 border-ink bg-white px-3 focus-within:outline focus-within:outline-4 focus-within:outline-signal">
        <Icon name="search" className="text-muted" />
        <input
          id="stop-search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full bg-transparent py-2 text-base text-ink placeholder:text-muted focus:outline-none"
        />
      </div>
    </form>
  );
}
