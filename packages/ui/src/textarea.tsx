"use client";
import { cn } from "cn";
import type * as React from "react";
import { useEffect, useRef, useState } from "react";

type TextareaProps = React.ComponentProps<"textarea">;

export const Textarea = ({ className, ...props }: TextareaProps) => {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground read-only:bg-muted/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    />
  );
};

export const CountedTextarea = ({
  value,
  defaultValue = "",
  onChange,
  maxLength,
  ...props
}: TextareaProps) => {
  const [draft, setDraft] = useState(defaultValue);
  const container = useRef<HTMLDivElement>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: form can move the field to a different owner.
  useEffect(() => {
    const field = container.current?.querySelector("textarea");
    const form = field?.form;
    if (!form) return;
    const handleReset = () => queueMicrotask(() => setDraft(field.value));
    form.addEventListener("reset", handleReset);
    return () => form.removeEventListener("reset", handleReset);
  }, [props.form]);
  const count = String(value ?? draft).length;
  return (
    <div ref={container} data-slot="counted-textarea" className="grid gap-1">
      <Textarea
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        maxLength={maxLength}
        onChange={(event) => {
          setDraft(event.currentTarget.value);
          onChange?.(event);
        }}
        {...props}
      />
      <span className="text-right text-xs text-muted-foreground tabular-nums">
        {count}
        {maxLength !== undefined && `/${maxLength}`}
      </span>
    </div>
  );
};
