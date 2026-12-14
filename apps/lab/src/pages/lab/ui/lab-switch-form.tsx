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
    label: "자동 배차",
    description: "가까운 기사에게 주문을 자동 배정합니다.",
  },
  { name: "notifyDelay", label: "지연 알림", description: "30분 이상 지연되면 알립니다." },
  {
    name: "shareLocation",
    label: "위치 공유",
    description: "고객에게 기사의 현재 위치를 보여줍니다.",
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
