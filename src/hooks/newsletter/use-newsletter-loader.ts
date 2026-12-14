"use client";

import { useEffect, useRef, useState } from "react";

import { whenNear } from "@/lib/dom/when-near";
import type { NewsletterLoader } from "@/types/forms/newsletter";

const load = () =>
  import("@/components/layout/footer/newsletter/NewsletterFormLive").catch(
    () => null,
  );

// Swaps the plain sign-up form for the react-hook-form one when it is needed, and hands over what the
// visitor did meanwhile. If the code can't load, a submit shows the normal "failed" message.
export function useNewsletterLoader(): NewsletterLoader {
  const ref = useRef<HTMLDivElement>(null);
  const submitted = useRef(false);
  const [live, setLive] = useState<NewsletterLoader["live"]>(null);
  const [state, setState] = useState<"idle" | "submitting" | "failed">("idle");

  const swap = async () => {
    const loaded = await load();
    const root = ref.current;
    if (!root) return;
    if (!loaded) {
      if (submitted.current) setState("failed");
      submitted.current = false;
      return;
    }
    setLive({
      Form: loaded.NewsletterFormLive,
      handoff: {
        email: root.querySelector("input")?.value ?? "",
        focused: root.contains(document.activeElement),
        submitted: submitted.current,
      },
    });
  };
  const onNear = useRef(swap);

  useEffect(() => {
    const root = ref.current;
    return root ? whenNear(root, () => void onNear.current()) : undefined;
  }, []);

  return {
    ref,
    live,
    submitting: state === "submitting",
    failed: state === "failed",
    onPlainSubmit: () => {
      submitted.current = true;
      setState("submitting");
      void swap();
    },
  };
}
