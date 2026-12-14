"use client";

import { useEffect, useRef } from "react";

import { useDisclosure } from "@/hooks/common/use-disclosure";
import { moveFocus } from "@/lib/a11y/move-focus";

const OPTION = '[role="option"]';

// Select-only combobox pattern: opening focuses the chosen option (or the first); arrows, Home/End
// move; Enter/Space choose; Tab closes. Esc and outside clicks come from the popover hook.
export function useListbox(onChoose: (value: string) => void) {
  const disclosure = useDisclosure();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const { open, onOpen, onClose } = disclosure;

  useEffect(() => {
    const list = listRef.current;
    if (!open || !list) return;
    const selected = list.querySelector<HTMLElement>('[aria-selected="true"]');
    if (selected) selected.focus();
    else moveFocus(list, OPTION, "Home");
  }, [open]);

  const choose = (value: string) => {
    onChoose(value);
    onClose();
    triggerRef.current?.focus();
  };

  const onTriggerKeyDown = (event: {
    key: string;
    preventDefault: () => void;
  }) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      onOpen();
    }
  };

  const onListKeyDown = (event: {
    key: string;
    target: EventTarget;
    preventDefault: () => void;
  }) => {
    if (event.key === "Tab") return onClose();
    const value =
      event.target instanceof HTMLElement
        ? event.target.dataset.value
        : undefined;
    if ((event.key === "Enter" || event.key === " ") && value !== undefined) {
      event.preventDefault();
      return choose(value);
    }
    if (listRef.current && moveFocus(listRef.current, OPTION, event.key))
      event.preventDefault();
  };

  return {
    ...disclosure,
    triggerRef,
    listRef,
    choose,
    onTriggerKeyDown,
    onListKeyDown,
  };
}
