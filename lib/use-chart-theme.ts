"use client";

import { useTheme } from "next-themes";

/**
 * Theme-aware colors for recharts/SVG chart *guides* — gridlines, gauge
 * tracks, tooltip cursors, and hairline connectors. These are passed to
 * recharts as plain prop strings (SVG presentation attributes don't resolve
 * CSS `var()`), so they must be concrete values picked per theme.
 *
 * Dark values are the exact originals, so dark mode renders identically.
 * Light values are subtle near-black hairlines that read on a white canvas.
 *
 * NOTE: this only covers guide/track/cursor colors — never data series,
 * axis label fills, or numbers.
 */
export function useChartTheme() {
  const { resolvedTheme } = useTheme();
  const light = resolvedTheme === "light";

  return {
    /** CartesianGrid stroke */
    grid: light ? "rgba(17,17,19,0.08)" : "rgba(255,255,255,0.04)",
    /** Tooltip cursor highlight fill */
    cursor: light ? "rgba(17,17,19,0.04)" : "rgba(255,255,255,0.03)",
    /** Radial gauge background track fill */
    track: light ? "rgba(17,17,19,0.06)" : "rgba(255,255,255,0.04)",
    /** Hairline connector / marker stroke (e.g. timeline dependency links) */
    connector: light ? "rgba(17,17,19,0.2)" : "rgba(255,255,255,0.18)",
  };
}
