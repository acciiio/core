import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { Switch } from "@acciiio/ui/switch";
import { type FormEvent, useState } from "react";

export const LabSwitchValueModes = () => {
  const [readValue, setReadValue] = useState("");
  const [isOn, setIsOn] = useState(false);

  const handleRead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReadValue(JSON.stringify(new FormData(event.currentTarget).get("darkMap")));
  };

  return (
    <div className="grid gap-8 @3xl/examples:grid-cols-2">
      <form onSubmit={handleRead} className="flex flex-col gap-4">
        <span className="text-sm font-medium">Uncontrolled</span>
        <Field orientation="horizontal">
          <Switch id="sw-mode-uncontrolled" name="darkMap" defaultChecked />
          <FieldLabel htmlFor="sw-mode-uncontrolled">지도 다크 모드</FieldLabel>
        </Field>
        <div>
          <Button type="submit" variant="outline">
            값 확인
          </Button>
        </div>
        <FieldDescription>폼 값: {readValue || "-"}</FieldDescription>
      </form>
      <div className="flex flex-col gap-4">
        <span className="text-sm font-medium">Controlled</span>
        <Field orientation="horizontal">
          <Switch id="sw-mode-controlled" checked={isOn} onCheckedChange={setIsOn} />
          <FieldLabel htmlFor="sw-mode-controlled">지도 다크 모드</FieldLabel>
        </Field>
        <div>
          <Button variant="outline" onClick={() => setIsOn((prev) => !prev)}>
            {isOn ? "다크 모드 끄기" : "다크 모드 켜기"}
          </Button>
        </div>
        <FieldDescription>현재 값: {String(isOn)}</FieldDescription>
      </div>
    </div>
  );
};
