import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { Input } from "@acciiio/ui/input";
import { isEnterKey } from "@acciiio/utils/keyboard";
import { type KeyboardEvent, useRef, useState } from "react";

export const LabInputValueModes = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [readValue, setReadValue] = useState("");
  const [controlledValue, setControlledValue] = useState("");
  const [naiveDraft, setNaiveDraft] = useState("");
  const [naiveItems, setNaiveItems] = useState<string[]>([]);
  const [safeDraft, setSafeDraft] = useState("");
  const [safeItems, setSafeItems] = useState<string[]>([]);

  const handleNaiveKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && naiveDraft) {
      setNaiveItems((prev) => [...prev, naiveDraft]);
      setNaiveDraft("");
    }
  };

  const handleSafeKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (isEnterKey(event) && safeDraft) {
      setSafeItems((prev) => [...prev, safeDraft]);
      setSafeDraft("");
    }
  };

  return (
    <div className="grid gap-6 @3xl/examples:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="mode-uncontrolled">Uncontrolled</FieldLabel>
        <div className="flex gap-2">
          <Input id="mode-uncontrolled" ref={inputRef} defaultValue="Initial value" />
          <Button variant="outline" onClick={() => setReadValue(inputRef.current?.value ?? "")}>
            Show values
          </Button>
        </div>
        <FieldDescription>Ref value {readValue || "-"}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="mode-controlled">Controlled</FieldLabel>
        <Input
          id="mode-controlled"
          value={controlledValue}
          onChange={(event) => setControlledValue(event.target.value)}
          placeholder="Enter text"
        />
        <FieldDescription>Current value {controlledValue || "-"}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="mode-ime-naive">Enter only (event.key)</FieldLabel>
        <Input
          id="mode-ime-naive"
          value={naiveDraft}
          onChange={(event) => setNaiveDraft(event.target.value)}
          onKeyDown={handleNaiveKeyDown}
          placeholder="Type with an IME and press Enter"
        />
        <FieldDescription>Entries {naiveItems.join(", ") || "-"}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="mode-ime-safe">Check IME composition (isEnterKey)</FieldLabel>
        <Input
          id="mode-ime-safe"
          value={safeDraft}
          onChange={(event) => setSafeDraft(event.target.value)}
          onKeyDown={handleSafeKeyDown}
          placeholder="Type with an IME and press Enter"
        />
        <FieldDescription>Entries {safeItems.join(", ") || "-"}</FieldDescription>
      </Field>
    </div>
  );
};
