import type { Brand } from "@/types/config/site";

// Header account icon (D-236): only its accessible name comes from the server.
export type AccountLinkProps = { label: string };

export type BrandLogoProps = Pick<Brand, "logo">;
