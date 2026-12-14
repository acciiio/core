import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { Textarea } from "@acciiio/ui/textarea";

const LONG_TEXT = Array.from({ length: 12 }, (_, index) => `Line ${index + 1}`).join("\n");

export const LabTextareaSizing = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="ta-size-auto">Auto height (default)</FieldLabel>
        <Textarea id="ta-size-auto" placeholder="Enter several lines" />
        <FieldDescription>The height adjusts to the number of lines.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-size-max">Maximum height</FieldLabel>
        <Textarea id="ta-size-max" defaultValue={LONG_TEXT} className="max-h-40" />
        <FieldDescription>Scroll when the content exceeds the maximum height.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-size-fixed">Fixed height</FieldLabel>
        <Textarea
          id="ta-size-fixed"
          defaultValue={LONG_TEXT}
          rows={4}
          className="field-sizing-fixed resize-none"
        />
        <FieldDescription>The field stays four lines tall as you type.</FieldDescription>
      </Field>
    </div>
  );
};
