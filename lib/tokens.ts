/**
 * Design tokens for Dalan Pangasinan. tailwind.config.ts reads these, so a colour
 * changed here changes everywhere. The look borrows from transit signage:
 * black boards, a signal-yellow accent and one strong colour per line.
 */
export const colors = {
  ink: "#15171C", // text, header, departure board
  muted: "#4A5160", // secondary text (8.0:1 on white)
  rule: "#D8DCE3", // borders and dividers
  paper: "#F3F4F6", // page background behind white panels
  signal: "#FFC72C", // accent and focus ring (used on ink, never as text on white)
  coast: { DEFAULT: "#0A64B0", soft: "#E2EEF9" }, // Coast Line (6.1:1 white on blue)
  gulf: { DEFAULT: "#B93D0B", soft: "#FCEADF" }, // Gulf Line (5.6:1 white on orange)
  pilgrim: { DEFAULT: "#6A2BC8", soft: "#EEE6FA" }, // Pilgrim Line (7.5:1 white on purple)
};

export const fonts = {
  // System fonts only: nothing extra to download on a slow connection.
  sans: 'ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  mono: 'ui-monospace, "Cascadia Mono", "SF Mono", Menlo, Consolas, monospace',
};

export const radius = { card: "14px", badge: "8px" };
