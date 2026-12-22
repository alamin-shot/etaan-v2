import type { ConsentStore } from "@/types/store/consent";

export const selectConsentChoice = (state: ConsentStore) => state.choice;

export const selectSettingsOpen = (state: ConsentStore) => state.settingsOpen;

export const selectConsentActions = (state: ConsentStore) => ({
  setChoice: state.setChoice,
  openSettings: state.openSettings,
  closeSettings: state.closeSettings,
});
