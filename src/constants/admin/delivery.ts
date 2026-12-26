export const COURIER_LIMITS = { name: 60, phone: 25, link: 300 } as const;

/** Where the tracking number goes in a courier's link. */
export const TRACKING_PLACE = "{number}";

export const PARCEL_STATES = ["late", "on_the_way", "failed"] as const;

// What came of a checkout nobody finished (D-319 Q5).
export const CHECKOUT_RESULTS = [
  "open",
  "no_answer",
  "not_interested",
  "ordered",
] as const;

// What staff choose; "ordered" comes from the order they make.
export const CHECKOUT_STAFF_RESULTS = ["no_answer", "not_interested"] as const;

export const CHECKOUT_RESULT_BADGE = {
  open: "pill-warning",
  no_answer: "pill-neutral",
  not_interested: "pill-neutral",
  ordered: "pill-success",
} as const;
