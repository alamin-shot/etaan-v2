import { MESSAGE_FIELDS } from "@/constants/admin/messages";

const KNOWN: ReadonlySet<string> = new Set(MESSAGE_FIELDS);

/** The {fields} a template uses. */
export const fieldsOf = (text: string) =>
  [...text.matchAll(/\{([^{}]*)\}/g)].map(([, name = ""]) => name);

// A typo such as {nmae} would reach the customer as it is.
export const hasOnlyKnownFields = (text: string) =>
  fieldsOf(text).every((name) => KNOWN.has(name));

/** "{name} {number} …", for a hint under the field. */
export const FIELD_LIST = MESSAGE_FIELDS.map((name) => `{${name}}`).join(" ");
