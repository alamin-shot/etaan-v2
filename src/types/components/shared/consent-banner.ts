import type { Messages } from "@/types/i18n/messages";

export type ConsentText = Messages["consent"];

export type ConsentBannerProps = {
  t: ConsentText;
  onAccept: () => void;
  onReject: () => void;
  onSettings: () => void;
};

export type ConsentSettingsProps = {
  open: boolean;
  t: ConsentText;
  onClose: () => void;
};

export type ConsentAreaProps = { t: ConsentText };

export type CookieSettingsButtonProps = { label: string };
