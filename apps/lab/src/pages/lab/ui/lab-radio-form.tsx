import { Button } from "@acciiio/ui/button";
import { FieldError, FieldGroup, FieldLegend, FieldSet } from "@acciiio/ui/field";
import { RadioGroup } from "@acciiio/ui/radio-group";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { PAYMENT_OPTIONS, SERVICE_OPTIONS } from "../config/lab-radio-options";
import { type LabRadioFormValues, labRadioFormSchema } from "../model/lab-radio-form-schema";

export const LabRadioForm = () => {
  const [submitted, setSubmitted] = useState<LabRadioFormValues | null>(null);
  const form = useForm({
    resolver: zodResolver(labRadioFormSchema),
    defaultValues: { service: "standard", payment: "" },
  });

  const handleSave = (values: LabRadioFormValues) => setSubmitted(values);

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form noValidate onSubmit={form.handleSubmit(handleSave)} className="flex flex-col gap-6">
        <FieldGroup>
          <Controller
            name="service"
            control={form.control}
            render={({ field, fieldState }) => (
              <FieldSet data-invalid={fieldState.invalid}>
                <FieldLegend variant="label">Shipping method</FieldLegend>
                <RadioGroup
                  {...field}
                  options={SERVICE_OPTIONS}
                  variant="card"
                  aria-invalid={fieldState.invalid}
                />

                <FieldError errors={[fieldState.error]} />
              </FieldSet>
            )}
          />
          <Controller
            name="payment"
            control={form.control}
            render={({ field, fieldState }) => (
              <FieldSet data-invalid={fieldState.invalid}>
                <FieldLegend variant="label">
                  Payment method <span className="text-destructive">*</span>
                </FieldLegend>
                <RadioGroup
                  {...field}
                  options={PAYMENT_OPTIONS}
                  orientation="horizontal"
                  aria-invalid={fieldState.invalid}
                />

                <FieldError errors={[fieldState.error]} />
              </FieldSet>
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
