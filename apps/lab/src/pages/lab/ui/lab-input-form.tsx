import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@acciiio/ui/field";
import { Input } from "@acciiio/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@acciiio/ui/input-group";
import { PasswordInput } from "@acciiio/ui/password-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { XIcon } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import {
  type LabInputFormValues,
  labInputFormSchema,
  NAME_MAX_LENGTH,
} from "../model/lab-input-form-schema";

export const LabInputForm = () => {
  const [submitted, setSubmitted] = useState<Omit<LabInputFormValues, "password"> | null>(null);
  const form = useForm({
    resolver: zodResolver(labInputFormSchema),
    defaultValues: { name: "", email: "", password: "", memo: "" },
  });

  // Never keep or display the password once it has been submitted.
  const handleSave = ({ password: _password, ...values }: LabInputFormValues) => {
    setSubmitted(values);
    form.resetField("password");
  };

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form
        method="post"
        noValidate
        onSubmit={form.handleSubmit(handleSave)}
        className="flex flex-col gap-6"
      >
        <FieldGroup>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Name
                </FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    aria-required
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupText>
                      {field.value.length}/{NAME_MAX_LENGTH}
                    </InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Email
                </FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="email"
                  autoComplete="email"
                  aria-invalid={fieldState.invalid}
                  aria-required
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  Password
                </FieldLabel>
                {/* The demo validates locally. Omit the password from native form submissions. */}
                <PasswordInput
                  {...field}
                  name={undefined}
                  id={field.name}
                  autoComplete="new-password"
                  aria-invalid={fieldState.invalid}
                  aria-required
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="memo"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Notes</FieldLabel>
                <InputGroup>
                  <InputGroupInput {...field} id={field.name} aria-invalid={fieldState.invalid} />
                  {field.value && (
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        size="icon-xs"
                        aria-label="Clear"
                        onClick={() => field.onChange("")}
                      >
                        <XIcon />
                      </InputGroupButton>
                    </InputGroupAddon>
                  )}
                </InputGroup>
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
        <pre className="min-h-32 overflow-auto rounded-md bg-muted p-4 text-xs">
          {submitted ? JSON.stringify(submitted, null, 2) : "No submission yet"}
        </pre>
      </div>
    </div>
  );
};
