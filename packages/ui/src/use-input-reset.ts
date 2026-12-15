"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import {
  type Ref,
  type RefObject,
  useEffectEvent,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";

const owner = (node: HTMLElement | null) =>
  node instanceof HTMLInputElement ? node.form : node?.closest("form");

// React controls the native value even when the composite field is uncontrolled.
export const useFormReset = (
  target: RefObject<HTMLElement | null>,
  reset: () => void,
  formId?: string,
) => {
  const restore = useEffectEvent(reset);
  // biome-ignore lint/correctness/useExhaustiveDependencies: changing form can change the input's owner.
  useLayoutEffect(() => {
    const form = owner(target.current);
    if (!form) return;
    const handleReset = (event: Event) =>
      queueMicrotask(() => {
        if (!event.defaultPrevented && owner(target.current) === form) restore();
      });
    form.addEventListener("reset", handleReset);
    return () => form.removeEventListener("reset", handleReset);
  }, [target, formId]);
};

export const useInputValue = <T>(
  value: T | undefined,
  defaultValue: T,
  onChange: ((value: T) => void) | undefined,
  { ref, form, onReset }: { ref?: Ref<HTMLInputElement>; form?: string; onReset?: () => void },
) => {
  const [current, setCurrent] = useControllableValue(value, defaultValue, onChange);
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current as HTMLInputElement, []);
  useFormReset(
    input,
    () => {
      onReset?.();
      if (value === undefined && current !== defaultValue) setCurrent(defaultValue);
    },
    form,
  );
  return [current, setCurrent, input] as const;
};
