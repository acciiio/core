import { Button } from "@acciiio/ui/button";
import { Checkbox } from "@acciiio/ui/checkbox";
import { CheckboxGroup } from "@acciiio/ui/checkbox-group";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@acciiio/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { CARGO_OPTIONS, CHANNEL_OPTIONS } from "../config/lab-checkbox-options";
import {
  type LabCheckboxFormValues,
  labCheckboxFormSchema,
} from "../model/lab-checkbox-form-schema";

export const LabCheckboxForm = () => {
  const [submitted, setSubmitted] = useState<LabCheckboxFormValues | null>(null);
  const form = useForm({
    resolver: zodResolver(labCheckboxFormSchema),
    defaultValues: { agree: false, channels: [], cargo: [], saveAsDefault: true },
  });

  const handleSave = (values: LabCheckboxFormValues) => setSubmitted(values);

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form noValidate onSubmit={form.handleSubmit(handleSave)} className="flex flex-col gap-6">
        <FieldGroup>
          <Controller
            name="channels"
            control={form.control}
            render={({ field, fieldState }) => (
              <FieldSet data-invalid={fieldState.invalid}>
                <FieldLegend variant="label">
                  Notification methods <span className="text-destructive">*</span>
                </FieldLegend>
                <CheckboxGroup
                  {...field}
                  options={CHANNEL_OPTIONS}
                  aria-invalid={fieldState.invalid}
                />
                <FieldError errors={[fieldState.error]} />
              </FieldSet>
            )}
          />
          <Controller
            name="cargo"
            control={form.control}
            render={({ field }) => (
              <FieldSet>
                <FieldLegend variant="label">Cargo types (optional)</FieldLegend>
                <CheckboxGroup
                  {...field}
                  options={CARGO_OPTIONS}
                  orientation="horizontal"
                  showSelectAll
                />
              </FieldSet>
            )}
          />
          <Controller
            name="saveAsDefault"
            control={form.control}
            render={({ field }) => (
              <Field orientation="horizontal">
                <Checkbox
                  ref={field.ref}
                  id={field.name}
                  name={field.name}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  onBlur={field.onBlur}
                />
                <FieldLabel htmlFor={field.name}>Save these settings as defaults</FieldLabel>
              </Field>
            )}
          />
          <Controller
            name="agree"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field orientation="horizontal" data-invalid={fieldState.invalid}>
                <Checkbox
                  ref={field.ref}
                  id={field.name}
                  name={field.name}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  onBlur={field.onBlur}
                  aria-invalid={fieldState.invalid}
                />
                <FieldContent>
                  <FieldLabel htmlFor={field.name} required>
                    I agree to the shipping terms
                  </FieldLabel>
                  <FieldError errors={[fieldState.error]} />
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>
        <div className="flex gap-2">
          <Button type="submit">Save</Button>
          <Button type="button" variant="outline" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </form>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Submitted values</span>
        <pre className="min-h-32 overflow-auto rounded-md bg-muted p-4 text-xs">
          {submitted ? JSON.stringify(submitted, null, 2) : "No submission yet"}
        </pre>
      </div>
    </div>
  );
};
