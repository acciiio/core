import { Button } from "@acciiio/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@acciiio/ui/field";
import { Select } from "@acciiio/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { PRIORITY_OPTIONS, STATUS_OPTIONS } from "../config/lab-select-options";
import { type LabSelectFormValues, labSelectFormSchema } from "../model/lab-select-form-schema";

export const LabSelectForm = () => {
  const [submitted, setSubmitted] = useState<LabSelectFormValues | null>(null);
  const form = useForm({
    resolver: zodResolver(labSelectFormSchema),
    defaultValues: { status: "", priority: "" },
  });

  const handleSave = (values: LabSelectFormValues) => setSubmitted(values);

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form noValidate onSubmit={form.handleSubmit(handleSave)} className="flex flex-col gap-6">
        <FieldGroup>
          <Controller
            name="status"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Status
                </FieldLabel>
                <Select
                  {...field}
                  id={field.name}
                  options={STATUS_OPTIONS}
                  aria-invalid={fieldState.invalid}
                  aria-required
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="priority"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Priority (optional)</FieldLabel>
                <Select
                  {...field}
                  id={field.name}
                  options={PRIORITY_OPTIONS}
                  aria-invalid={fieldState.invalid}
                />

                <FieldError errors={[fieldState.error]} />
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
