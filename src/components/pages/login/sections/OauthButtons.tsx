import { OauthButtonList } from "./OauthButtonList";
import type { OauthButtonsProps } from "@/types/components/pages/login";

// The buttons with this visit's returnTo: a dynamic hole whose fallback is the same buttons
// without it, so nothing moves when it streams in.
export async function OauthButtons({
  t,
  providers,
  searchParams,
}: OauthButtonsProps) {
  const { returnTo } = await searchParams;
  return <OauthButtonList t={t} providers={providers} returnTo={returnTo} />;
}
