import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";
import { Input } from "@acciiio/ui/input";

export const LabInputStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="state-default">Default</FieldLabel>
        <Input id="state-default" placeholder="Enter text" />
      </Field>
      <Field>
        <FieldLabel htmlFor="state-description">Name</FieldLabel>
        <Input id="state-description" placeholder="Gildong Hong" />
        <FieldDescription>Include your last name.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="state-required" required>
          Required
        </FieldLabel>
        <Input id="state-required" aria-required />
        <FieldDescription>
          aria-required tells screen readers that the field is required.
        </FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="state-invalid">Error</FieldLabel>
        <Input id="state-invalid" defaultValue="user@" aria-invalid />
        <FieldError>Check the email address.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="state-disabled">Disabled</FieldLabel>
        <Input id="state-disabled" defaultValue="Read-only" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="state-readonly">Read-only</FieldLabel>
        <Input id="state-readonly" defaultValue="Text you can copy" readOnly />
      </Field>
    </div>
  );
};
