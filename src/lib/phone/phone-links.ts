// Links for a stored number (+8801…): the phone's own dialler, and a WhatsApp chat.
export const telHref = (e164: string) => `tel:${e164}` as const;

export const whatsappHref = (e164: string) =>
  `https://wa.me/${e164.replace(/\D/g, "")}` as const;

/** The same chat with a text ready to send. */
export const whatsappTextHref = (e164: string, text: string) =>
  `${whatsappHref(e164)}?text=${encodeURIComponent(text)}` as const;
