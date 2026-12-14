"use client";

import { useState } from "react";

// Which tab of an in-page tab set is shown (visual micro-state, §10.5; not shareable view state).
export function useSelectedTab(initial: string) {
  const [selected, setSelected] = useState(initial);
  return { selected, select: setSelected };
}
