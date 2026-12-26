import { toSlug } from "@/lib/text/to-slug";
import type { Result } from "@/types/api/result";

const TRIES = 5;
const ROOM = 50; // of the 60 characters, the rest is for the number

// Staff never see a web address (D-328): a new thing gets one from its name, "linen-shirt", and when
// that is taken "linen-shirt-2" and so on. A name without Latin letters, or a last try, gets letters of
// our own. It stays the same when the name changes, so links keep working.
export async function saveWithAddress<T>(
  name: string,
  save: (slug: string, attempt: number) => Promise<Result<T>>,
  isFree: (slug: string) => boolean = () => true,
): Promise<Result<T>> {
  const own = Date.now().toString(36);
  const text = toSlug(name).slice(0, ROOM).replace(/-+$/, "");
  const base = text.length < 2 ? `new-${own}` : text;
  const names = Array.from({ length: TRIES }, (_, index) =>
    index ? `${base}-${index + 1}` : base,
  ).filter(isFree);
  for (const [attempt, slug] of names.entries()) {
    const result = await save(slug, attempt);
    if (result.ok || result.error.code !== "SLUG_TAKEN") return result;
  }
  return save(`${base}-${own}`, names.length);
}
