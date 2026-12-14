import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@acciiio/ui/field";
import { NumberInput } from "@acciiio/ui/number-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { type LabNumberFormValues, labNumberFormSchema } from "../model/lab-number-form-schema";

export const LabNumberForm = () => {
  const [submitted, setSubmitted] = useState<LabNumberFormValues | null>(null);
  const form = useForm({
    resolver: zodResolver(labNumberFormSchema),
    defaultValues: { quantity: null, weight: null, price: null },
  });

  const handleSave = (values: LabNumberFormValues) => setSubmitted(values);

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form noValidate onSubmit={form.handleSubmit(handleSave)} className="flex flex-col gap-6">
        <FieldGroup>
          <Controller
            name="quantity"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Quantity
                </FieldLabel>
                <NumberInput
                  {...field}
                  id={field.name}
                  suffix="units"
                  showStepper
                  min={0}
                  aria-invalid={fieldState.invalid}
                  aria-required
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="weight"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Weight</FieldLabel>
                <NumberInput
                  {...field}
                  id={field.name}
                  suffix="kg"
                  format={{ maximumFractionDigits: 1 }}
                  aria-invalid={fieldState.invalid}
                />
                <FieldDescription>Enter up to 25,000 kg with one decimal place.</FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="price"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Freight charge</FieldLabel>
                <NumberInput
                  {...field}
                  id={field.name}
                  prefix="₩"
                  aria-invalid={fieldState.invalid}
                />
                <FieldDescription>An empty field is saved as null.</FieldDescription>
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
