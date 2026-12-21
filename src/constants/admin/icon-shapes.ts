// Icons only the admin uses (D-273): the same style as ICON_SHAPES (24×24, 1.5 stroke, D-196), kept
// apart so the shop's pages do not download them.
export const ADMIN_ICON_SHAPES = {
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
} as const;
