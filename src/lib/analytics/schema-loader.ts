export const loadConsentSchema = async () =>
  (await import("@/validations/consent/consent-form-schema")).consentFormSchema;
