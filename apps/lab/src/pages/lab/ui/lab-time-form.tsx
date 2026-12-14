import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@acciiio/ui/field";
import { EMPTY_TIME_RANGE, TimeInput, TimeRangeInput } from "@acciiio/ui/time-input";
import { isTimeValue } from "@acciiio/utils/time";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { type LabTimeFormValues, labTimeFormSchema } from "../model/lab-time-form-schema";

export const LabTimeForm = () => {
  const [submitted, setSubmitted] = useState<LabTimeFormValues | null>(null);
  const form = useForm({
    resolver: zodResolver(labTimeFormSchema),
    defaultValues: {
      departure: "",
      arrival: "",
      shift: EMPTY_TIME_RANGE,
      loadingWindow: EMPTY_TIME_RANGE,
    },
  });

  const handleSave = (values: LabTimeFormValues) => setSubmitted(values);

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form noValidate onSubmit={form.handleSubmit(handleSave)} className="flex flex-col gap-6">
        <FieldGroup>
          <Controller
            name="departure"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Departure time
                </FieldLabel>
                <TimeInput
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
            name="arrival"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Estimated arrival</FieldLabel>
                <TimeInput {...field} id={field.name} aria-invalid={fieldState.invalid} />
                <FieldDescription>An empty field submits an empty string.</FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="shift"
            control={form.control}
            render={({ field, fieldState }) => {
              const { from, to } = field.value;
              const isOvernight = isTimeValue(from) && isTimeValue(to) && to <= from;
              return (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} required>
                    Work hours
                  </FieldLabel>
                  <TimeRangeInput
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    aria-required
                  />
                  <FieldDescription>
                    {isOvernight
                      ? `${from} to ${to} the next day (night shift)`
                      : "An earlier end time falls on the next day."}
                  </FieldDescription>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              );
            }}
          />
          <Controller
            name="loadingWindow"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Loading window
                </FieldLabel>
                <TimeRangeInput
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  aria-required
                />
                <FieldDescription>Loading must finish on the same day.</FieldDescription>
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
