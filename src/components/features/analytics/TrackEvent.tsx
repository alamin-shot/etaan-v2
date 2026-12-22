import { TrackEventLeaf } from "./TrackEventLeaf";
import { GA_ID } from "@/config/analytics";
import type { TrackEventProps } from "@/types/components/features/analytics";

// For Server Components: sends an event when the page shows. Adds nothing without an ID.
export function TrackEvent(props: TrackEventProps) {
  return GA_ID ? <TrackEventLeaf {...props} /> : null;
}
