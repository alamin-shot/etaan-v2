// Admin money fields take whole Taka (D-202) and store poisha (D-029): "1250" ⇄ 125000.
const POISHA_PER_TAKA = 100;
const WHOLE_TAKA = /^\d{1,7}$/;

export const takaText = (poisha: number | null) =>
  poisha === null ? "" : String(Math.round(poisha / POISHA_PER_TAKA));

// "" → null (empty); digits → poisha; anything else → undefined (refused while typing).
export function parseTaka(text: string): number | null | undefined {
  const trimmed = text.trim().replaceAll(",", "");
  if (trimmed === "") return null;
  return WHOLE_TAKA.test(trimmed)
    ? Number(trimmed) * POISHA_PER_TAKA
    : undefined;
}
