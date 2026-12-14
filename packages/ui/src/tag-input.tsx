"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { cn } from "cn";
import { XIcon } from "lucide-react";
import { useState } from "react";

import { Badge } from "./badge.js";
import { Button } from "./button.js";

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
  ...props
}: TagInputProps) => {
  const [tags, setTags] = useControllableValue(value, defaultValue, onChange);
  const [text, setText] = useState("");
  const remove = (tag: string) => setTags(tags.filter((t) => t !== tag));
  return (
    <div
      data-slot="tag-input"
      className={cn(
        "flex min-h-9 flex-wrap items-center gap-1 rounded-md border border-input p-1 focus-within:ring-2 focus-within:ring-ring/50",
        className,
      )}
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
      <input
        className="min-w-20 flex-1 bg-transparent px-1.5 text-sm outline-none"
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
    </div>
  );
};
