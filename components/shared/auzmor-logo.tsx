import * as React from "react";

/**
 * Auzmor brand mark — a faceted green triangular arrow, recreated as inline SVG
 * so it stays crisp at any size. Colors are the brand greens from the logo
 * artwork (light mint → emerald → deep green), not the app accent. Theme-agnostic:
 * meant to sit on a light tile so it reads in both light and dark UI.
 */
export function AuzmorLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Auzmor"
    >
      {/* left face — light mint */}
      <path d="M16 4 L5 27 L16 18 Z" fill="#7AD2A6" />
      {/* right face — emerald */}
      <path d="M16 4 L27 27 L16 18 Z" fill="#21A66C" />
      {/* base fold — deep green */}
      <path d="M5 27 L27 27 L16 18 Z" fill="#0C7A4E" />
    </svg>
  );
}
