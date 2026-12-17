"use client";

import { useState } from "react";

// Show/hide for one password field: purely visual state of that field (§10.5).
export function usePasswordVisibility() {
  const [visible, setVisible] = useState(false);
  return { visible, toggle: () => setVisible((shown) => !shown) };
}
