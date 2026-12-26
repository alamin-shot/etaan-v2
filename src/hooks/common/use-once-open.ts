"use client";

import { useState } from "react";

// true from the first opening on: a dialog nobody opened costs nothing, and one that was opened stays
// to close with its animation.
export function useOnceOpen(open: boolean) {
  const [used, setUsed] = useState(open);
  if (open && !used) setUsed(true);
  return used || open;
}
