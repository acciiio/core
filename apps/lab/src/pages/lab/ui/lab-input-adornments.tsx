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
  const [keyword, setKeyword] = useState("서울역");
  const [memo, setMemo] = useState("");

  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="adorn-prefix">통화 기호</FieldLabel>
        <InputGroup>
          <InputGroupInput id="adorn-prefix" inputMode="numeric" placeholder="0" />
          <InputGroupAddon>
            <InputGroupText>₩</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="adorn-suffix">이메일 도메인</FieldLabel>
        <InputGroup>
          <InputGroupInput id="adorn-suffix" placeholder="아이디" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>@example.com</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="adorn-icon">아이콘</FieldLabel>
        <InputGroup>
          <InputGroupInput id="adorn-icon" type="search" placeholder="검색" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="adorn-clear">지우기 버튼</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="adorn-clear"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
          {keyword && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="지우기" onClick={() => setKeyword("")}>
                <XIcon />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="adorn-password">비밀번호</FieldLabel>
        <PasswordInput id="adorn-password" defaultValue="secret123" autoComplete="off" />
      </Field>
      <Field>
        <FieldLabel htmlFor="adorn-count">글자 수</FieldLabel>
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
