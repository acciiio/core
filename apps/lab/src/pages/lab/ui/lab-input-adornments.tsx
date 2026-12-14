import { Field, FieldLabel } from "@acciiio/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@acciiio/ui/input-group";
import { PasswordInput } from "@acciiio/ui/password-input";
import { SearchIcon, XIcon } from "lucide-react";
import { useState } from "react";

const MEMO_MAX_LENGTH = 30;

export const LabInputAdornments = () => {
  const [keyword, setKeyword] = useState("Seoul Station");
  const [memo, setMemo] = useState("");

  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="adorn-prefix">Currency symbol</FieldLabel>
        <InputGroup>
          <InputGroupInput id="adorn-prefix" inputMode="numeric" placeholder="0" />
          <InputGroupAddon>
            <InputGroupText>₩</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="adorn-suffix">Email domain</FieldLabel>
        <InputGroup>
          <InputGroupInput id="adorn-suffix" placeholder="Username" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>@example.com</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="adorn-icon">Icon</FieldLabel>
        <InputGroup>
          <InputGroupInput id="adorn-icon" type="search" placeholder="Search" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="adorn-clear">Clear button</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="adorn-clear"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
          {keyword && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="Clear" onClick={() => setKeyword("")}>
                <XIcon />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="adorn-password">Password</FieldLabel>
        <PasswordInput id="adorn-password" defaultValue="secret123" autoComplete="off" />
      </Field>
      <Field>
        <FieldLabel htmlFor="adorn-count">Character count</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="adorn-count"
            maxLength={MEMO_MAX_LENGTH}
            value={memo}
            onChange={(event) => setMemo(event.target.value)}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupText>
              {memo.length}/{MEMO_MAX_LENGTH}
            </InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
  );
};
