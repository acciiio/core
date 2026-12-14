import { Autocomplete } from "@acciiio/ui/autocomplete";
import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@acciiio/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { CARRIER_OPTIONS, CITY_OPTIONS } from "../config/lab-autocomplete-options";
import {
  type LabAutocompleteFormValues,
  labAutocompleteFormSchema,
} from "../model/lab-autocomplete-form-schema";

export const LabAutocompleteForm = () => {
  const [submitted, setSubmitted] = useState<LabAutocompleteFormValues | null>(null);
  const form = useForm({
    resolver: zodResolver(labAutocompleteFormSchema),
    defaultValues: { city: "", carrier: "", regions: [] },
  });

  const handleSave = (values: LabAutocompleteFormValues) => setSubmitted(values);

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form noValidate onSubmit={form.handleSubmit(handleSave)} className="flex flex-col gap-6">
        <FieldGroup>
          <Controller
            name="city"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  지역
                </FieldLabel>
                <Autocomplete
                  {...field}
                  id={field.name}
                  options={CITY_OPTIONS}
                  aria-invalid={fieldState.invalid}
                  aria-required
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="carrier"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>운송사</FieldLabel>
                <Autocomplete
                  {...field}
                  id={field.name}
                  options={CARRIER_OPTIONS}
                  searchPlaceholder="운송사명 검색"
                  aria-invalid={fieldState.invalid}
                />
                <FieldDescription>영문 이름으로도 검색할 수 있습니다.</FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="regions"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} required>
                  배송 지역
                </FieldLabel>
                <Autocomplete
                  {...field}
                  multiple
                  id={field.name}
                  options={CITY_OPTIONS}
                  aria-invalid={fieldState.invalid}
                  aria-required
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </FieldGroup>
        <div className="flex gap-2">
          <Button type="submit">저장</Button>
          <Button type="button" variant="outline" onClick={handleReset}>
            초기화
          </Button>
        </div>
      </form>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">제출 결과</span>
        <pre className="min-h-32 overflow-auto rounded-md bg-muted p-4 text-xs">
          {submitted ? JSON.stringify(submitted, null, 2) : "저장 전"}
        </pre>
      </div>
    </div>
  );
};
