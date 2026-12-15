import { colors } from "@/lib/tokens";

/** A7 Logo. Three line colours meeting in one station: the three lines of the map. */
export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true" focusable="false">
      <rect width="36" height="36" rx="9" fill="#FFFFFF" />
      <path d="M5 12 H18" stroke={colors.coast.DEFAULT} strokeWidth="5" strokeLinecap="round" />
      <path d="M18 18 L28 8" stroke={colors.gulf.DEFAULT} strokeWidth="5" strokeLinecap="round" />
      <path d="M18 18 L18 30" stroke={colors.pilgrim.DEFAULT} strokeWidth="5" strokeLinecap="round" />
      <path d="M18 12 V18" stroke={colors.coast.DEFAULT} strokeWidth="5" strokeLinecap="round" />
      <circle cx="18" cy="18" r="5" fill="#FFFFFF" stroke={colors.ink} strokeWidth="3" />
    </svg>
  );
}
