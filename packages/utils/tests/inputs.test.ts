import type { KeyboardEvent } from "react";
import { expect, it } from "vitest";

import { isEnterKey } from "../src/keyboard.js";
import { createOptionLookup, findOption, isOptionGroups } from "../src/option-groups.js";
import { getMinuteOptions, HOUR_OPTIONS, isTimeValue, parseTimeText } from "../src/time.js";

it.each([
  ["0", "00:00"],
  ["23", "23:00"],
  ["930", "09:30"],
  [" 9 : 30 ", "09:30"],
  ["14.05", "14:05"],
  ["2359", "23:59"],
  ["00:00", "00:00"],
])("Accio! parses %s", (text, value) => {
  expect(parseTimeText(text)).toBe(value);
  expect(isTimeValue(value)).toBe(true);
});
it.each(["", "-1", "2400", "24:00", "23:60", "12:5", "9am", "12:30:00", "2360", "12450"])(
  "Accio! rejects %j",
  (text) => {
    expect(isTimeValue(text)).toBe(false);
    expect(parseTimeText(text)).toBeNull();
  },
);
it("Accio! covers every minute with padded, ordered values", () => {
  expect(HOUR_OPTIONS).toHaveLength(24);
  const minutes = getMinuteOptions(1);
  expect(minutes).toHaveLength(60);
  const failures: string[] = [];
  for (const [hour, h] of HOUR_OPTIONS.entries()) {
    for (const [minute, m] of minutes.entries()) {
      const expected = new Date(Date.UTC(2026, 0, 1, hour, minute)).toISOString().slice(11, 16);
      if (parseTimeText(h + m) !== expected) failures.push(expected);
    }
  }
  expect(failures).toEqual([]);
  expect(getMinuteOptions(15)).toEqual(["00", "15", "30", "45"]);
  expect(getMinuteOptions(60)).toEqual(["00"]);
});
it.each([0, -1, 0.5, 61, NaN, Infinity])("Accio! rejects an invalid minute step of %s", (step) => {
  expect(() => getMinuteOptions(step)).toThrow(RangeError);
});
it.each([
  ["Enter", false, 13, true],
  ["Enter", true, 13, false],
  ["Enter", false, 229, false],
  ["Escape", false, 27, false],
])("Accio! key %s composing %s code %i", (key, isComposing, keyCode, accepted) => {
  expect(isEnterKey({ key, keyCode, nativeEvent: { isComposing } } as KeyboardEvent)).toBe(
    accepted,
  );
});
it("Accio! distinguishes groups from empty lists, nulls and ordinary items", () => {
  for (const items of [[], [null], [false], [{ options: null }], [{ label: "A" }]])
    expect(isOptionGroups<unknown, object>(items)).toBe(false);
  expect(isOptionGroups([{ label: "empty", options: [] }])).toBe(true);
});
it("Accio! finds the first match in display order and preserves item identity", () => {
  const first = { value: "1", name: "first" };
  const second = { value: "1", name: "second" };
  const groups = [
    { label: "empty", options: [] },
    { label: "a", options: [first] },
    { label: "b", options: [second] },
  ];
  expect(findOption(groups, "1")).toBe(first);
  expect(findOption([second, first], "1")).toBe(second);
  expect(findOption(groups, "2")).toBeUndefined();
  expect(findOption([], "")).toBeUndefined();
});

it("Accio! preserves the first match across repeated flat and grouped lookups", () => {
  const first = { value: "a" };
  const other = { value: "b" };
  const duplicate = { value: "a" };
  const flat = createOptionLookup([first, other, duplicate]);
  const grouped = createOptionLookup<typeof first, object>([
    { label: "First", options: [first, other] },
    { label: "Last", options: [duplicate] },
  ]);
  for (const lookup of [flat, grouped]) {
    expect(lookup("b")).toBe(other);
    expect(lookup("a")).toBe(first);
    expect(lookup("missing")).toBeUndefined();
    expect(lookup("b")).toBe(other);
  }
});
