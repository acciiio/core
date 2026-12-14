import type { ReactNode } from "react";

import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "./field.js";

interface ChoiceFieldProps {
  id: string;
  variant: "default" | "card";
  label: ReactNode;
  description?: string;
  disabled?: boolean;
  children: ReactNode;
}

export const ChoiceField = ({
  id,
  variant,
  label,
  description,
  disabled,
  children,
}: ChoiceFieldProps) => {
  const isCard = variant === "card";
  const field = (
    <Field orientation="horizontal" data-disabled={disabled || undefined}>
      {children}
      {isCard || description ? (
        <FieldContent>
          {isCard ? (
            <FieldTitle>{label}</FieldTitle>
          ) : (
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
          )}
          {description && <FieldDescription>{description}</FieldDescription>}
        </FieldContent>
      ) : (
        <FieldLabel htmlFor={id} className="font-normal">
          {label}
        </FieldLabel>
      )}
    </Field>
  );
  return isCard ? <FieldLabel htmlFor={id}>{field}</FieldLabel> : field;
};
