"use client";

import { useState } from "react";

import { previewLabels } from "@/components/pages/dev-ui/preview-labels";
import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { RatingDisplay, RatingInput } from "@/components/ui/rating";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

export function RatingDemo({ more, locale }: PreviewMoreProps) {
  const [value, setValue] = useState(4);
  const labels = previewLabels(more, locale);
  return (
    <>
      <PreviewRow label="RatingDisplay 4.5 · 3">
        <RatingDisplay value={4.5} label={labels.ratingOf(4.5, 5)} />
        <RatingDisplay value={3} size={16} label={labels.ratingOf(3, 5)} />
      </PreviewRow>
      <PreviewRow label="RatingInput">
        <RatingInput
          name="preview-rating"
          legend={more.yourRating}
          value={value}
          onChange={setValue}
          starLabel={labels.stars}
        />
      </PreviewRow>
    </>
  );
}
