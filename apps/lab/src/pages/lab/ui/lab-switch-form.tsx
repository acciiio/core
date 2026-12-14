import { Button } from "@acciiio/ui/button";
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@acciiio/ui/field";
import { Switch } from "@acciiio/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { type LabSwitchFormValues, labSwitchFormSchema } from "../model/lab-switch-form-schema";

const SETTINGS = [
  {
    name: "autoDispatch",
    label: "Auto dispatch",
    description: "Assign orders to nearby drivers automatically.",
  },
  {
    name: "notifyDelay",
    label: "Delay alerts",
    description: "Get notified of delays of 30 minutes or more.",
  },
  {
    name: "shareLocation",
    label: "Location sharing",
    description: "Show customers the driver’s current location.",
  },
] as const;

export const LabSwitchForm = () => {
  const [submitted, setSubmitted] = useState<LabSwitchFormValues | null>(null);
  const form = useForm({
    resolver: zodResolver(labSwitchFormSchema),
    defaultValues: { autoDispatch: true, notifyDelay: false, shareLocation: false },
  });

  const handleSave = (values: LabSwitchFormValues) => setSubmitted(values);

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form noValidate onSubmit={form.handleSubmit(handleSave)} className="flex flex-col gap-6">
        <FieldGroup className="gap-0 divide-y rounded-md border">
          {SETTINGS.map((setting) => (
            <Controller
              key={setting.name}
              name={setting.name}
              control={form.control}
              render={({ field }) => (
                <Field orientation="horizontal" className="p-3">
                  <FieldContent>
                    <FieldLabel htmlFor={field.name}>{setting.label}</FieldLabel>
                    <FieldDescription>{setting.description}</FieldDescription>
                  </FieldContent>
                  <Switch
                    ref={field.ref}
                    id={field.name}
                    name={field.name}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                </Field>
              )}
            />
          ))}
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
