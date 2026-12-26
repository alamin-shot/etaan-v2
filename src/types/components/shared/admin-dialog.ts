import type { ReactNode } from "react";
import type { FieldValues } from "react-hook-form";
import type { Result } from "@/types/api/result";
import type { ButtonVariant } from "@/types/components/ui/button";
import type { Size } from "@/types/components/ui/shared";
import type { DialogFormState } from "@/types/hooks/admin-dialog";
import type { AdminActionInput } from "@/types/hooks/admin-editor";
import type { AdminUiText } from "@/types/components/shared/admin-editor";

export type DialogFormProps<V extends FieldValues> = {
  state: DialogFormState<V>;
  /** The button that opens it. */
  label: string;
  /** Its full name for screen readers ("Edit Pathao"), when `label` is short. */
  labelNamed?: string;
  variant?: ButtonVariant;
  title: string;
  submit: string;
  danger?: boolean;
  /** The button stands inside another form. */
  inForm?: boolean;
  /** "Save and add another" too. */
  again?: boolean;
  ui: AdminUiText;
  children: ReactNode;
};

export type OutsideFormProps = { open: boolean; children: ReactNode };

export type TextDialogProps = Omit<
  DialogFormProps<FieldValues>,
  "state" | "children"
> &
  Pick<AdminActionInput, "problems"> & {
    /** A sentence above the field. */
    intro?: string;
    field: string;
    max: number;
    /** Shown while the field is empty. */
    required: string;
    work: (text: string, key: string) => Promise<Result<unknown>>;
  };

export type ConfirmActionProps = AdminActionInput & {
  label: string;
  title: string;
  message: string;
  /** The button in the dialog; the label again when left out. */
  confirmLabel?: string;
  variant?: ButtonVariant;
  size?: Size;
  work: (key: string) => Promise<Result<unknown>>;
  onDone?: () => void;
};
