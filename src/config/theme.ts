/**
 * Theme tokens referenced by Tailwind via CSS variables in globals.css
 * (Tailwind v4 reads theme from `@theme` in CSS, not from a JS config).
 * Keep this file as the documented, type-safe mirror of those tokens so
 * components can reference named values instead of raw hex codes.
 */
export const theme = {
  colors: {
    brand: {
      DEFAULT: "#4f46e5", // indigo-600 — change per project
      foreground: "#ffffff",
    },
  },
  radius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
  },
} as const;
