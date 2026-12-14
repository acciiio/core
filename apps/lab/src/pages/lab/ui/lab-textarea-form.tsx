import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@acciiio/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@acciiio/ui/input-group";
import { Textarea } from "@acciiio/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import {
  type LabTextareaFormValues,
  labTextareaFormSchema,
  REASON_MAX_LENGTH,
} from "../model/lab-textarea-form-schema";

export const LabTextareaForm = () => {
  const [submitted, setSubmitted] = useState<LabTextareaFormValues | null>(null);
  const form = useForm({
    resolver: zodResolver(labTextareaFormSchema),
    defaultValues: { reason: "", note: "" },
  });

  const handleSave = (values: LabTextareaFormValues) => setSubmitted(values);

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form noValidate onSubmit={form.handleSubmit(handleSave)} className="flex flex-col gap-6">
        <FieldGroup>
          <Controller
            name="reason"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Reason for cancellation
                </FieldLabel>
                <InputGroup>
                  <InputGroupTextarea
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    aria-required
                  />
                  <InputGroupAddon align="block-end">
                    <InputGroupText className="ml-auto">
                      {field.value.length}/{REASON_MAX_LENGTH}
                    </InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="note"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Comments</FieldLabel>
                <Textarea {...field} id={field.name} aria-invalid={fieldState.invalid} />
                <FieldDescription>
                  Leading and trailing spaces are trimmed on save.
                </FieldDescription>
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
        <pre className="min-h-32 overflow-auto rounded-md bg-muted p-4 text-xs whitespace-pre-wrap">
          {submitted ? JSON.stringify(submitted, null, 2) : "No submission yet"}
        </pre>
      </div>
    </div>
  );
};
