"use client";

import { TrackPrompt } from "./TrackPrompt";
import { TrackResult } from "./TrackResult";
import { TrackForm } from "@/components/pages/track/forms/TrackForm";
import { useTrackOrder } from "@/hooks/orders/use-track-order";
import type { TrackOrderProps } from "@/types/components/pages/track";

// The client leaf of /track: the form, or the order that was found with the sign-in offer below.
export function TrackOrder({ t, tAuth, phone, signInOpen }: TrackOrderProps) {
  const { form, order, onSubmit, again } = useTrackOrder(t);
  if (!order) return <TrackForm t={t} form={form} onSubmit={onSubmit} />;
  return (
    <>
      <TrackResult order={order} phone={phone} t={t} onAgain={again} />
      {signInOpen && <TrackPrompt t={t} tAuth={tAuth} />}
    </>
  );
}
