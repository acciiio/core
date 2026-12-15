import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { useControllableValue } from "../src/use-controllable-value.js";
import { useIsMobile } from "../src/use-mobile.js";
import { useSingleSelection } from "../src/use-single-selection.js";

it("Accio! keeps uncontrolled changes across rerenders and uses the latest callback", () => {
  const change = vi.fn();
  const { result, rerender } = renderHook(
    ({ initial, notify }) => useControllableValue<number>(undefined, initial, notify),
    { initialProps: { initial: 1, notify: change } },
  );
  act(() => result.current[1](2));
  expect(change).toHaveBeenCalledExactlyOnceWith(2);
  const next = vi.fn();
  rerender({ initial: 10, notify: next });
  expect(result.current[0]).toBe(2);
  act(() => result.current[1](0));
  expect(result.current[0]).toBe(0);
  expect(next).toHaveBeenCalledExactlyOnceWith(0);
  expect(change).toHaveBeenCalledTimes(1);
});
it("Accio! treats null and zero as controlled values and waits for the parent", () => {
  const change = vi.fn();
  const { result, rerender } = renderHook(
    (value: number | null) => useControllableValue(value, 42, change),
    { initialProps: null as number | null },
  );
  expect(result.current[0]).toBeNull();
  act(() => result.current[1](0));
  expect(change).toHaveBeenCalledWith(0);
  expect(result.current[0]).toBeNull();
  rerender(0);
  expect(result.current[0]).toBe(0);
});

it("Accio! switches at 768px and removes the media listener on unmount", () => {
  const media = new EventTarget();
  const remove = vi.spyOn(media, "removeEventListener");
  const match = vi.fn(() => media);
  vi.stubGlobal("matchMedia", match);
  vi.stubGlobal("innerWidth", 767);
  const { result, unmount } = renderHook(useIsMobile);
  expect(match).toHaveBeenCalledWith("(max-width: 767px)");
  expect(result.current).toBe(true);
  vi.stubGlobal("innerWidth", 768);
  act(() => {
    media.dispatchEvent(new Event("change"));
  });
  expect(result.current).toBe(false);
  unmount();
  expect(remove).toHaveBeenCalledWith("change", expect.any(Function));
});

const OPTIONS = [{ value: "a" }, { value: "b" }];
it("Accio! resolves a selection when its options arrive or change", () => {
  const { result, rerender } = renderHook(
    (options: typeof OPTIONS) => useSingleSelection({ options, defaultValue: "b" }),
    { initialProps: [] as typeof OPTIONS },
  );
  expect(result.current.selectedOption).toBeNull();
  rerender(OPTIONS);
  expect(result.current.selectedOption).toBe(OPTIONS[1]);
  act(() => result.current.handleChange(""));
  expect(result.current.selectedOption).toBeNull();
  expect(result.current.isClearable).toBe(false);
});

interface SelectionProps {
  disabled?: boolean;
  onChange: (value: string) => void;
  onKeyDown: () => void;
}
const Selection = ({ disabled = false, onChange, onKeyDown }: SelectionProps) => {
  const { handleKeyDown, currentValue } = useSingleSelection({
    options: OPTIONS,
    defaultValue: "a",
    disabled,
    onChange,
    onKeyDown,
  });
  return (
    <button type="button" onKeyDown={handleKeyDown}>
      {currentValue}
    </button>
  );
};

it.each(["Delete", "Backspace"])("Accio! clears on %s only for an enabled selection", (key) => {
  const onChange = vi.fn();
  const onKeyDown = vi.fn();
  const { rerender } = render(<Selection onChange={onChange} onKeyDown={onKeyDown} disabled />);
  const trigger = screen.getByRole("button");
  expect(fireEvent.keyDown(trigger, { key })).toBe(true);
  rerender(<Selection onChange={onChange} onKeyDown={onKeyDown} />);
  expect(fireEvent.keyDown(trigger, { key: "ArrowLeft" })).toBe(true);
  expect(onChange).not.toHaveBeenCalled();
  expect(fireEvent.keyDown(trigger, { key })).toBe(false);
  expect(fireEvent.keyDown(trigger, { key })).toBe(true);
  expect(onChange).toHaveBeenCalledExactlyOnceWith("");
  expect(onKeyDown).toHaveBeenCalledTimes(4);
});

it("Accio! refreshes indexed selections when the option list changes", () => {
  const { result, rerender } = renderHook(
    (options: typeof OPTIONS) => useSingleSelection({ options, defaultValue: "a" }),
    { initialProps: OPTIONS },
  );
  act(() => result.current.handleChange("b"));
  expect(result.current.selectedOption).toBe(OPTIONS[1]);
  const replacement = { value: "b" };
  rerender([replacement]);
  expect(result.current.selectedOption).toBe(replacement);
  rerender([]);
  expect(result.current.selectedOption).toBeNull();
});

it("Accio! preserves the selection during composition and on cancelled keyboard events", () => {
  const changed = vi.fn();
  const { result } = renderHook(() =>
    useSingleSelection({
      options: OPTIONS,
      defaultValue: "a",
      onChange: changed,
      onKeyDown: (event) => {
        if (event.key === "Delete") event.preventDefault();
      },
    }),
  );
  render(
    <button type="button" onKeyDown={result.current.handleKeyDown}>
      Choice
    </button>,
  );
  const trigger = screen.getByRole("button");
  fireEvent.keyDown(trigger, { key: "Delete" });
  fireEvent.keyDown(trigger, { key: "Backspace", isComposing: true });
  expect(changed).not.toHaveBeenCalled();
});
