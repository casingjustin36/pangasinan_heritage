import type { LineId } from "./stops";
import { colors } from "./tokens";

/**
 * Tailwind classes for each line. They are written out in full (not built with
 * string templates) so Tailwind can find them when it scans the code.
 */
export const lineStyles: Record<LineId, { bg: string; text: string; soft: string; border: string; hex: string }> = {
  coast: { bg: "bg-coast", text: "text-coast", soft: "bg-coast-soft", border: "border-coast", hex: colors.coast.DEFAULT },
  gulf: { bg: "bg-gulf", text: "text-gulf", soft: "bg-gulf-soft", border: "border-gulf", hex: colors.gulf.DEFAULT },
  pilgrim: { bg: "bg-pilgrim", text: "text-pilgrim", soft: "bg-pilgrim-soft", border: "border-pilgrim", hex: colors.pilgrim.DEFAULT },
};
