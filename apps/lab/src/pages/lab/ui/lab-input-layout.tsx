import { Button } from "@acciiio/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLabelSpacer,
  FieldMessage,
} from "@acciiio/ui/field";
import { Input } from "@acciiio/ui/input";
import { cn } from "cn";
import { useState } from "react";

const DEMO_FIELDS = ["Customer", "Contact person", "Phone", "Address"];
const ERROR_FIELD = "Contact person";

export const LabInputLayout = () => {
  const [hasError, setHasError] = useState(false);
  const errorOf = (label: string) =>
    hasError && label === ERROR_FIELD ? { message: "This field is required." } : undefined;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" onClick={() => setHasError((prev) => !prev)}>
          {hasError ? "Hide error" : "Show error"}
        </Button>
        <span className="text-sm text-muted-foreground">
          The error appears in the {ERROR_FIELD} field.
        </span>
      </div>

      <div className="grid gap-6 @3xl/examples:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Default layout</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-lg border border-dashed p-4">
            {DEMO_FIELDS.map((label) => {
              const error = errorOf(label);
              return (
                <Field key={label} data-invalid={!!error}>
                  <FieldLabel htmlFor={`layout-default-${label}`}>{label}</FieldLabel>
                  <Input id={`layout-default-${label}`} aria-invalid={!!error} />
                  <FieldError errors={[error]} />
                </Field>
              );
            })}
          </div>
          <FieldDescription>The error message pushes the next row down.</FieldDescription>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Reserve a line (FieldMessage)</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-lg border border-dashed p-4">
            {DEMO_FIELDS.map((label) => {
              const error = errorOf(label);
              return (
                <Field key={label} data-invalid={!!error}>
                  <FieldLabel htmlFor={`layout-reserved-${label}`}>{label}</FieldLabel>
                  <Input id={`layout-reserved-${label}`} aria-invalid={!!error} />
                  <FieldMessage errors={[error]} />
                </Field>
              );
            })}
          </div>
          <FieldDescription>The next row stays in place when an error appears.</FieldDescription>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-medium">Search button alignment</h3>
          <FieldDescription>Helper text below a field affects button alignment.</FieldDescription>
        </div>
        <FilterRowDemo
          idPrefix="align-end"
          title="No helper text · items-end"
          description="The button aligns with the bottom of the input."
          isAlignedEnd
        />
        <FilterRowDemo
          idPrefix="align-end-wrong"
          title="With helper text · items-end"
          description="The button moves down by the height of the helper text."
          isAlignedEnd
          hasMessage
        />
        <FilterRowDemo
          idPrefix="align-spacer"
          title="With helper text · FieldLabelSpacer"
          description="Reserve space for a label above the button to align it with the input."
          hasMessage
          hasSpacer
        />
      </div>
    </div>
  );
};

interface FilterRowDemoProps {
  idPrefix: string;
  title: string;
  description: string;
  isAlignedEnd?: boolean;
  hasMessage?: boolean;
  hasSpacer?: boolean;
}

const FilterRowDemo = ({
  idPrefix,
  title,
  description,
  isAlignedEnd = false,
  hasMessage = false,
  hasSpacer = false,
}: FilterRowDemoProps) => {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-muted-foreground">{title}</span>
      <div
        className={cn(
          "grid gap-4 rounded-lg border border-dashed p-4 @xl/examples:grid-cols-[1fr_1fr_auto]",
          isAlignedEnd && "items-end",
        )}
      >
        <Field>
          <FieldLabel htmlFor={`${idPrefix}-keyword`}>Search term</FieldLabel>
          <Input id={`${idPrefix}-keyword`} placeholder="Customer name or code" />
          {hasMessage && <FieldMessage description="Enter at least two characters." />}
        </Field>
        <Field>
          <FieldLabel htmlFor={`${idPrefix}-manager`}>Contact person</FieldLabel>
          <Input id={`${idPrefix}-manager`} />
          {hasMessage && <FieldMessage />}
        </Field>
        <Field>
          {hasSpacer && <FieldLabelSpacer />}
          <Button>Search</Button>
        </Field>
      </div>
      <FieldDescription>{description}</FieldDescription>
    </div>
  );
};
