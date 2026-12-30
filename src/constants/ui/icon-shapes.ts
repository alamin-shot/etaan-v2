// Our own icon set (D-196): 24×24 grid, 1.5 stroke, square caps, drawn with `paths` and `circles` [cx, cy, r].
export const ICON_SHAPES = {
  bag: { paths: ["M5 8h14l-1 13H6L5 8Z", "M9 8V6a3 3 0 0 1 6 0v2"] },
  search: { paths: ["M20 20l-4.5-4.5"], circles: [[11, 11, 6]] },
  "zoom-in": {
    paths: ["M20 20l-4.5-4.5", "M11 8v6M8 11h6"],
    circles: [[11, 11, 6]],
  },
  "zoom-out": { paths: ["M20 20l-4.5-4.5", "M8 11h6"], circles: [[11, 11, 6]] },
  user: { paths: ["M4 21a8 8 0 0 1 16 0"], circles: [[12, 8, 4]] },
  heart: {
    paths: [
      "M12 20s-8-4.6-8-10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 8 2.4C20 15.4 12 20 12 20Z",
    ],
  },
  close: { paths: ["M6 6l12 12M18 6L6 18"] },
  "close-circle": { paths: ["M9 9l6 6M15 9l-6 6"], circles: [[12, 12, 9]] },
  "chevron-down": { paths: ["M6 9l6 6 6-6"] },
  "chevron-up": { paths: ["M6 15l6-6 6 6"] },
  "chevron-left": { paths: ["M15 6l-6 6 6 6"] },
  "chevron-right": { paths: ["M9 6l6 6-6 6"] },
  "arrow-right": { paths: ["M4 12h16M14 6l6 6-6 6"] },
  plus: { paths: ["M12 5v14M5 12h14"] },
  minus: { paths: ["M5 12h14"] },
  check: { paths: ["M5 12.5l4.5 4.5L19 7.5"] },
  tag: {
    paths: ["M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9-8-8Z"],
    circles: [[8.5, 8.5, 1.5]],
  },
  trash: { paths: ["M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"] },
  menu: { paths: ["M4 7h16M4 12h16M4 17h16"] },
  filter: { paths: ["M4 6h16M7 12h10M10 18h4"] },
  sun: {
    paths: [
      "M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
    ],
    circles: [[12, 12, 4]],
  },
  moon: { paths: ["M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"] },
  star: {
    paths: [
      "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8L12 3.5Z",
    ],
  },
  calendar: {
    paths: [
      "M4 5h16v11l-4 4H4V5Z",
      "M16 20v-4h4",
      "M4 9.5h16",
      "M8 3v4M16 3v4",
    ],
  },
  info: { paths: ["M12 11v6M12 7.5v.5"], circles: [[12, 12, 9]] },
  alert: { paths: ["M12 7v6.5M12 16.5v.5"], circles: [[12, 12, 9]] },
  eye: {
    paths: ["M2.5 14c2.5-4.5 5.8-7 9.5-7s7 2.5 9.5 7"],
    circles: [[12, 14, 3]],
  },
  "eye-off": {
    paths: [
      "M2.5 10c2.5 4 5.8 6 9.5 6s7-2 9.5-6",
      "M12 16v3M6.5 14.5L5 17M17.5 14.5L19 17",
    ],
  },
  play: { paths: ["M8 5l11 7-11 7Z"] },
  pause: { paths: ["M9 5v14M15 5v14"] },
  // Listing density (reference §17.1): 2 large columns, the standard grid, images only.
  "view-large": { paths: ["M4 4h7v16H4ZM13 4h7v16h-7Z"] },
  "view-grid": {
    paths: ["M4 4h7v7H4ZM13 4h7v7h-7ZM4 13h7v7H4ZM13 13h7v7h-7Z"],
  },
  "view-compact": {
    paths: [
      "M4 4h4v4H4ZM10 4h4v4h-4ZM16 4h4v4h-4ZM4 10h4v4H4ZM10 10h4v4h-4ZM16 10h4v4h-4Z",
      "M4 16h4v4H4ZM10 16h4v4h-4ZM16 16h4v4h-4Z",
    ],
  },
} as const;

export const ICON_SIZES = [16, 20, 24] as const;
