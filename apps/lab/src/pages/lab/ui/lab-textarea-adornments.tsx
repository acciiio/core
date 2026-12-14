import { Field, FieldLabel } from "@acciiio/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@acciiio/ui/input-group";
import { EraserIcon } from "lucide-react";
import { useState } from "react";

const MEMO_MAX_LENGTH = 100;

export const LabTextareaAdornments = () => {
  const [memo, setMemo] = useState("");

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="ta-adorn-count">글자 수</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="ta-adorn-count"
            value={memo}
            maxLength={MEMO_MAX_LENGTH}
            onChange={(event) => setMemo(event.target.value)}
            placeholder="메모"
          />
          <InputGroupAddon align="block-end">
            <InputGroupText className="ml-auto">
              {memo.length}/{MEMO_MAX_LENGTH}
            </InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="ta-adorn-toolbar">하단 도구 모음</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            id="ta-adorn-toolbar"
            value={memo}
            onChange={(event) => setMemo(event.target.value)}
            placeholder="메모를 입력하세요"
          />
          <InputGroupAddon align="block-end" className="border-t">
            <InputGroupText>{memo.split("\n").filter(Boolean).length}줄</InputGroupText>
            <InputGroupButton
              size="xs"
              className="ml-auto"
              disabled={!memo}
              onClick={() => setMemo("")}
            >
              <EraserIcon />
              지우기
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
  );
};
