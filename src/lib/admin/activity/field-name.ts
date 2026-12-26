// The field's name in words; one we have no words for shows as the backend sent it.
export const fieldName = (
  field: string,
  names: Readonly<Record<string, string>>,
) => names[field] ?? field;
