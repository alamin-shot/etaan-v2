import { latinFont, latinMoreFont } from "@/config/fonts/fonts";
import { cn } from "@/lib/cn";

// Font variables for <html>: the Latin web fonts (D-073, D-238).
export function fontVariables() {
  return cn(latinFont.variable, latinMoreFont.variable);
}
