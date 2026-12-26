// A shop without saved details: every line stays hidden.
export const EMPTY_STORE = {
  name: "",
  phone: "",
  email: "",
  address: "",
  openingHours: "",
  social: { facebook: "", instagram: "", youtube: "", tiktok: "" },
} as const;
