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
  undo: { paths: ["M8 4.5L4 8.5l4 4M4.5 8.5H14a5.5 5.5 0 0 1 0 11H8"] },
  truck: {
    paths: ["M5 17H2.5V5.5h12V17H9.5M14.5 9.5h4l3 3.5v4h-1.5M14.5 17h1"],
    circles: [
      [7, 17.5, 2],
      [18, 17.5, 2],
    ],
  },
} as const;
