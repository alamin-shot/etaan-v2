// Icons only the admin uses (D-273): the same style as ICON_SHAPES (24×24, 1.5 stroke, D-196), kept
// apart so the shop's pages do not download them.
export const ADMIN_ICON_SHAPES = {
  edit: { paths: ["M4.5 19.5l1-4.5L16 4.5l3.5 3.5L9 18.5l-4.5 1Z"] },
  more: { paths: ["M5 12h.01M12 12h.01M19 12h.01"] },
  dashboard: { paths: ["M4 4h7v9H4ZM13 4h7v5h-7ZM13 11h7v9h-7ZM4 15h7v5H4Z"] },
  box: {
    paths: [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z",
      "M4 7.5l8 4.5 8-4.5M12 12v9",
    ],
  },
  folder: { paths: ["M3.5 19.5v-14h6l2 2.5h9v11.5h-17Z"] },
  monitor: { paths: ["M3.5 4.5h17v11h-17ZM12 15.5v4M8 19.5h8"] },
  "panel-close": {
    paths: ["M4 4h16v16H4ZM9.5 4v16", "M16 9.5L13.5 12l2.5 2.5"],
  },
  "panel-open": {
    paths: ["M4 4h16v16H4ZM9.5 4v16", "M13.5 9.5L16 12l-2.5 2.5"],
  },
  "log-out": { paths: ["M10 4H4v16h6", "M9.5 12H20M15.5 7.5L20 12l-4.5 4.5"] },
  "check-circle": { paths: ["M8 12.5l3 3 5-6"], circles: [[12, 12, 9]] },
  warning: { paths: ["M12 4L21 19.5H3L12 4ZM12 10v4.5M12 17v.5"] },
  image: {
    paths: ["M4 5h16v14H4ZM4 16l5-5 4 4 2.5-2.5L20 17"],
    circles: [[15, 9, 1.5]],
  },
  video: { paths: ["M3.5 6h12v12h-12ZM15.5 11l5-3.5v9l-5-3.5"] },
  // KPI tiles (plan 20 B).
  taka: {
    paths: ["M7 4.5c2 0 3 1 3 3V16a4 4 0 0 0 4 4c2.5 0 4-2 4-4.5M6 11h8.5"],
  },
  cart: {
    paths: ["M3 4h2.5l2 11.5H18L20.5 7.5H6.2"],
    circles: [
      [9, 19, 1.5],
      [16.5, 19, 1.5],
    ],
  },
  receipt: {
    paths: ["M5.5 3.5h13v17l-3-2-3.5 2-3.5-2-3 2v-17ZM9 8.5h6M9 12.5h6"],
  },
  phone: {
    paths: [
      "M5 4h4l1.5 5-2.5 1.5a11 11 0 0 0 5.5 5.5l1.5-2.5 5 1.5v4a1.5 1.5 0 0 1-1.5 1.5A16 16 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4Z",
    ],
  },
  chat: { paths: ["M4 20l1.2-4A8.5 8.5 0 1 1 8.5 19L4 20ZM8.5 12h7M8.5 9h5"] },
  copy: { paths: ["M9 9h11v11H9ZM15 9V4H4v11h5"] },
  users: {
    paths: ["M3 19.5c0-3 2.5-5 6-5s6 2 6 5M16 14.7c3 .2 5 2 5 4.8"],
    circles: [
      [9, 8, 3.5],
      [16.5, 9, 2.5],
    ],
  },
  tag: { paths: ["M4 4h8l8.5 8.5-8 8L4 12V4Z"], circles: [[8, 8, 1.2]] },
  bars: { paths: ["M4 20h16M6.5 20v-6M12 20V5M17.5 20v-9"] },
  layers: {
    paths: ["M12 4l8.5 4.5L12 13 3.5 8.5 12 4ZM3.5 13l8.5 4.5 8.5-4.5"],
  },
  clock: { paths: ["M12 7v5l3.5 2"], circles: [[12, 12, 8.5]] },
  // Plan 25.
  wallet: { paths: ["M4 7V5.5h13V8M4 7v12h16V8H5a1 1 0 0 1-1-1ZM16 13.5h.01"] },
  grid: { paths: ["M4 4h7v7H4ZM13 4h7v7h-7ZM4 13h7v7H4ZM13 13h7v7h-7Z"] },
  clipboard: { paths: ["M8 5H5v16h14V5h-3M8 3.5h8v4H8ZM8.5 12h7M8.5 16h7"] },
  store: { paths: ["M4 10v10h16V10M3 10l2-6h14l2 6ZM9.5 20v-6h5v6"] },
  bell: { paths: ["M6 16V10.5a6 6 0 0 1 12 0V16l1.5 2h-15L6 16ZM10 20.5h4"] },
  key: { paths: ["M11 11l8-7M16 7l2.5 2.5"], circles: [[8, 15, 4.5]] },
  sliders: {
    paths: ["M4 8h8M17 8h3M4 16h3M12 16h8"],
    circles: [
      [14.5, 8, 2.5],
      [9.5, 16, 2.5],
    ],
  },
  external: { paths: ["M13.5 4H20v6.5M20 4l-9 9M18 14v6H4V6h6"] },
  undo: { paths: ["M8 4.5L4 8.5l4 4M4.5 8.5H14a5.5 5.5 0 0 1 0 11H8"] },
  truck: {
    paths: ["M5 17H2.5V5.5h12V17H9.5M14.5 9.5h4l3 3.5v4h-1.5M14.5 17h1"],
    circles: [
      [7, 17.5, 2],
      [18, 17.5, 2],
    ],
  },
} as const;
