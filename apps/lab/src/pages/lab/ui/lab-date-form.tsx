import { Button } from "@acciiio/ui/button";
import { DateInput, DateRangeInput, EMPTY_DATE_RANGE } from "@acciiio/ui/date-input";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@acciiio/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { type LabDateFormValues, labDateFormSchema } from "../model/lab-date-form-schema";

export const LabDateForm = () => {
  const [submitted, setSubmitted] = useState<LabDateFormValues | null>(null);
  const form = useForm({
    resolver: zodResolver(labDateFormSchema),
    defaultValues: { shipDate: "", dueDate: "", period: EMPTY_DATE_RANGE },
  });

  const handleSave = (values: LabDateFormValues) => setSubmitted(values);

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form noValidate onSubmit={form.handleSubmit(handleSave)} className="flex flex-col gap-6">
        <FieldGroup>
          <Controller
            name="shipDate"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Shipping date
                </FieldLabel>
                <DateInput
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  aria-required
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="dueDate"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Due date</FieldLabel>
                <DateInput {...field} id={field.name} aria-invalid={fieldState.invalid} />
                <FieldDescription>An empty field submits an empty string.</FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="period"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Date range
                </FieldLabel>
                <DateRangeInput
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  aria-required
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
