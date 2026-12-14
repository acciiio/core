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
          <Input id="mode-uncontrolled" ref={inputRef} defaultValue="초기값" />
          <Button variant="outline" onClick={() => setReadValue(inputRef.current?.value ?? "")}>
            값 확인
          </Button>
        </div>
        <FieldDescription>ref 값: {readValue || "-"}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="mode-controlled">Controlled</FieldLabel>
        <Input
          id="mode-controlled"
          value={controlledValue}
          onChange={(event) => setControlledValue(event.target.value)}
          placeholder="내용을 입력하세요"
        />
        <FieldDescription>현재 값: {controlledValue || "-"}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="mode-ime-naive">Enter만 확인 (event.key)</FieldLabel>
        <Input
          id="mode-ime-naive"
          value={naiveDraft}
          onChange={(event) => setNaiveDraft(event.target.value)}
          onKeyDown={handleNaiveKeyDown}
          placeholder="한글 입력 후 Enter"
        />
        <FieldDescription>입력 목록: {naiveItems.join(", ") || "-"}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="mode-ime-safe">한글 조합 확인 (isEnterKey)</FieldLabel>
        <Input
          id="mode-ime-safe"
          value={safeDraft}
          onChange={(event) => setSafeDraft(event.target.value)}
          onKeyDown={handleSafeKeyDown}
          placeholder="한글 입력 후 Enter"
        />
        <FieldDescription>입력 목록: {safeItems.join(", ") || "-"}</FieldDescription>
      </Field>
    </div>
  );
};
