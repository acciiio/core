import { Button } from "@acciiio/ui/button";
import { Checkbox } from "@acciiio/ui/checkbox";
import { CheckboxGroup } from "@acciiio/ui/checkbox-group";
import { Field, FieldDescription, FieldLabel, FieldLegend, FieldSet } from "@acciiio/ui/field";
import { type FormEvent, useState } from "react";

import { CARGO_OPTIONS } from "../config/lab-checkbox-options";

export const LabCheckboxValueModes = () => {
  const [readValue, setReadValue] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [cargo, setCargo] = useState<string[]>([]);

  const handleRead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setReadValue(
      JSON.stringify({ agree: data.get("agree"), cargo: data.getAll("cargo").map(String) }),
    );
  };

  return (
    <div className="grid gap-8 @3xl/examples:grid-cols-2">
      <form onSubmit={handleRead} className="flex flex-col gap-4">
        <span className="text-sm font-medium">Uncontrolled</span>
        <Field orientation="horizontal">
          <Checkbox id="cb-mode-agree" name="agree" defaultChecked />
          <FieldLabel htmlFor="cb-mode-agree">약관 동의</FieldLabel>
        </Field>
        <CheckboxGroup
          name="cargo"
          options={CARGO_OPTIONS}
          orientation="horizontal"
          defaultValue={["general"]}
        />
        <div>
          <Button type="submit" variant="outline">
            값 확인
          </Button>
        </div>
        <FieldDescription>확인한 값: {readValue || "-"}</FieldDescription>
      </form>
      <div className="flex flex-col gap-4">
        <span className="text-sm font-medium">Controlled</span>
        <Field orientation="horizontal">
          <Checkbox id="cb-mode-controlled" checked={isChecked} onCheckedChange={setIsChecked} />
          <FieldLabel htmlFor="cb-mode-controlled">약관 동의</FieldLabel>
        </Field>
        <FieldSet>
          <FieldLegend variant="label">취급 품목</FieldLegend>
          <CheckboxGroup
            options={CARGO_OPTIONS}
            orientation="horizontal"
            value={cargo}
            onChange={setCargo}
          />
        </FieldSet>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setCargo(["frozen", "fragile"])}>
            냉동·파손 주의 선택
          </Button>
          <Button variant="outline" onClick={() => setCargo([])}>
            비우기
          </Button>
        </div>
        <FieldDescription>현재 값: {JSON.stringify({ isChecked, cargo })}</FieldDescription>
      </div>
    </div>
  );
};
