"use client";

import { cn } from "cn";
import { XIcon } from "lucide-react";
import { useState } from "react";

import { Badge } from "./badge.js";
import { Button } from "./button.js";
import { InputGroup, InputGroupInput } from "./input-group.js";
import { useInputValue } from "./use-input-reset.js";

type TagInputProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type"
> & { value?: string[]; defaultValue?: string[]; onChange?: (tags: string[]) => void };

export const TagInput = ({
  value,
  defaultValue = [],
  onChange,
  name,
  className,
  onKeyDown,
  disabled,
  readOnly,
  ref,
  ...props
}: TagInputProps) => {
  const [text, setText] = useState("");
  const [tags, setTags, input] = useInputValue(value, defaultValue, onChange, {
    ref,
    form: props.form,
    onReset: () => setText(""),
  });
  const remove = (tag: string) => setTags(tags.filter((t) => t !== tag));
  return (
    <InputGroup
      data-slot="tag-input"
      className={cn("h-auto min-h-9 flex-wrap gap-1 p-1", className)}
    >
      {tags.map((tag) => (
        <Badge variant="secondary" key={tag} className="max-w-full">
          <span className="truncate">{tag}</span>
          {!readOnly && (
            <Button
              type="button"
              disabled={disabled}
              size="icon-xs"
              className="size-5"
              variant="ghost"
              aria-label={`Remove ${tag}`}
              onClick={() => remove(tag)}
            >
              <XIcon />
            </Button>
          )}
          {name && (
            <input type="hidden" name={name} form={props.form} disabled={disabled} value={tag} />
          )}
        </Badge>
      ))}
      <InputGroupInput
        ref={input}
        className="h-auto w-auto min-w-20 px-1.5 py-0 text-sm"
        disabled={disabled}
        readOnly={readOnly}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented || e.nativeEvent.isComposing || readOnly) return;
          if (e.key === "Backspace" && !text && tags.length) remove(tags[tags.length - 1]);
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            const tag = text.trim();
            if (tag && !tags.includes(tag)) setTags([...tags, tag]);
            setText("");
          }
        }}
        {...props}
      />
    </InputGroup>
  );
};
