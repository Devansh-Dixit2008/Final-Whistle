// One place for every colour, size and spacing value.
// Screens and components import from here, so there are no "magic numbers"
// scattered around, and changing the look of the app means editing one file.

export const colors = {
  background: "#0F1115", // screen background
  card: "#1A1D23", // cards and rows
  border: "#2A2E36", // thin dividers
  text: "#FFFFFF",
  textMuted: "#9AA0A6", // secondary text (dates, labels)
  primary: "#00C853", // accent colour (selected tab, buttons)
  live: "#FF3B30", // live match highlight
  win: "#00C853",
  draw: "#9AA0A6",
  loss: "#FF3B30",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
};

export const radius = {
  sm: 6,
  md: 12,
  pill: 999, // fully rounded ends
};
