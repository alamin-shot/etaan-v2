// Native popover: Chrome 114+, Samsung Internet 23+, iOS 18.3+; not UC Browser or old Android (D-191, D-199).
export function supportsPopover() {
  return (
    typeof HTMLElement !== "undefined" && "showPopover" in HTMLElement.prototype
  );
}
