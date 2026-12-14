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
          <FieldLabel htmlFor="sw-mode-uncontrolled">Dark map mode</FieldLabel>
        </Field>
        <div>
          <Button type="submit" variant="outline">
            Show values
          </Button>
        </div>
        <FieldDescription>Form value {readValue || "-"}</FieldDescription>
      </form>
      <div className="flex flex-col gap-4">
        <span className="text-sm font-medium">Controlled</span>
        <Field orientation="horizontal">
          <Switch id="sw-mode-controlled" checked={isOn} onCheckedChange={setIsOn} />
          <FieldLabel htmlFor="sw-mode-controlled">Dark map mode</FieldLabel>
        </Field>
        <div>
          <Button variant="outline" onClick={() => setIsOn((prev) => !prev)}>
            {isOn ? "Turn off dark mode" : "Turn on dark mode"}
          </Button>
        </div>
        <FieldDescription>Current value {String(isOn)}</FieldDescription>
      </div>
    </div>
  );
};
