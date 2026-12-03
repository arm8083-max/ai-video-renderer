export const P = {
  ink: "#111817",
  inkLift: "#1A2421",
  paper: "#ECE9DE",
  quiet: "#A8B1AA",
  saffron: "#F2B84B",
  saffronDeep: "#B77A1F",
  viridian: "#2E7D66",
  danger: "#D85D4B",
  line: "#5A665F",
};

export const FONT = {
  display: "Geologica, sans-serif",
  body: "Inter Tight, sans-serif",
  mono: "IBM Plex Mono, monospace",
};

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
