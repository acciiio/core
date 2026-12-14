import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";
import { Textarea } from "@acciiio/ui/textarea";

export const LabTextareaStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="ta-default">Default</FieldLabel>
        <Textarea id="ta-default" placeholder="Enter text" />
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-description">Delivery instructions</FieldLabel>
        <Textarea id="ta-description" placeholder="For example, leave it at the door" />
        <FieldDescription>The driver will receive these instructions.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-required" required>
          Required
        </FieldLabel>
        <Textarea id="ta-required" aria-required />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="ta-invalid">Error</FieldLabel>
        <Textarea id="ta-invalid" defaultValue="Too short" aria-invalid />
        <FieldError>Enter at least 10 characters.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="ta-disabled">Disabled</FieldLabel>
        <Textarea id="ta-disabled" defaultValue="Read-only" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-readonly">Read-only</FieldLabel>
        <Textarea
          id="ta-readonly"
          defaultValue={"Leave it at the door.\nPlease do not ring the bell."}
          readOnly
        />
      </Field>
    </div>
  );
};
