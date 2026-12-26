export type PanelState = {
  id: string | null;
  pending: boolean;
  open: (id: string) => void;
  close: () => void;
  /** Missing at the end of the list. */
  next?: () => void;
  previous?: () => void;
};
