import { latinFont, latinMoreFont } from "@/config/fonts/fonts";
import { cn } from "@/lib/cn";

// Font variables for <html>. Only Latin web fonts: Bangla uses system fonts (D-223).
export function fontVariables() {
  return cn(latinFont.variable, latinMoreFont.variable);
}
