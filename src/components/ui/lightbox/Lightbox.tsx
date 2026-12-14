"use client";

import { LightboxArrows } from "./LightboxArrows";
import { LightboxSlides } from "./LightboxSlides";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useDialogElement } from "@/hooks/common/use-dialog-element";
import { useLightboxTrack } from "@/hooks/common/use-lightbox-track";
import type { LightboxProps } from "@/types/components/ui/lightbox";

// Full-screen photos on our native <dialog> (D-190, D-221): swipe or arrow keys between them, click,
// double tap or pinch to zoom, Esc closes and focus returns. Always dark, like the reference.
// Load it with next/dynamic on first open, so closed galleries cost nothing.
export function Lightbox({
  open,
  onClose,
  label,
  images,
  start,
  labels,
}: LightboxProps) {
  const ref = useDialogElement(open, onClose);
  const track = useLightboxTrack(images.length, start);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-theme="dark"
      data-lightbox=""
      onKeyDown={track.onKeyDown}
      className="ui-dialog h-dvh max-h-dvh w-full max-w-full overflow-hidden"
    >
      <div className="flex h-full flex-col">
        <div className="z-1 flex items-center gap-1 bg-bg py-1 pr-2 pl-4">
          <p aria-live="polite" className="mr-auto text-sm tabular-nums">
            {labels.slide(track.index + 1, images.length)}
          </p>
          <IconButton
            label={track.zoomed ? labels.zoomOut : labels.zoomIn}
            icon={<Icon name={track.zoomed ? "zoom-out" : "zoom-in"} />}
            onClick={track.toggleZoom}
          />
          <IconButton
            label={labels.close}
            icon={<Icon name="close" />}
            onClick={onClose}
          />
        </div>
        <div className="relative min-h-0 flex-1">
          <LightboxSlides
            trackRef={track.trackRef}
            images={images}
            start={start}
            index={track.index}
            zoomed={track.zoomed}
          />
          <LightboxArrows
            labels={labels}
            onPrevious={track.previous}
            onNext={track.next}
          />
        </div>
      </div>
    </dialog>
  );
}
