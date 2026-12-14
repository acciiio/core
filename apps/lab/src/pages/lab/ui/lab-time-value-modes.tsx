import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import {
  EMPTY_TIME_RANGE,
  TimeInput,
  TimeRangeInput,
  type TimeRangeValue,
} from "@acciiio/ui/time-input";
import { type FormEvent, useState } from "react";

export const LabTimeValueModes = () => {
  const [readValue, setReadValue] = useState("");
  const [time, setTime] = useState("");
  const [shift, setShift] = useState<TimeRangeValue>(EMPTY_TIME_RANGE);

  const handleRead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setReadValue(JSON.stringify({ time: data.get("time"), shift: data.getAll("shift") }));
  };

  return (
    <div className="grid gap-8 @3xl/examples:grid-cols-2">
      <form onSubmit={handleRead} className="flex flex-col gap-4">
        <span className="text-sm font-medium">Uncontrolled</span>
        <Field>
          <FieldLabel htmlFor="time-mode-uncontrolled">시간</FieldLabel>
          <TimeInput id="time-mode-uncontrolled" name="time" defaultValue="14:30" />
        </Field>
        <Field>
          <FieldLabel htmlFor="time-range-mode-uncontrolled">근무 시간</FieldLabel>
          <TimeRangeInput
            id="time-range-mode-uncontrolled"
            name="shift"
            defaultValue={{ from: "09:00", to: "18:00" }}
          />
          <FieldDescription>getAll("shift")로 시작과 종료 시각을 함께 읽습니다.</FieldDescription>
        </Field>
        <div>
          <Button type="submit" variant="outline">
            값 확인
          </Button>
        </div>
        <pre className="overflow-auto rounded-md bg-muted p-3 text-xs">{readValue || "-"}</pre>
      </form>
      <div className="flex flex-col gap-4">
        <span className="text-sm font-medium">Controlled</span>
        <Field>
          <FieldLabel htmlFor="time-mode-controlled">시간</FieldLabel>
          <div className="flex gap-2 @max-sm/examples:flex-wrap">
            <TimeInput id="time-mode-controlled" value={time} onChange={setTime} />
            <Button variant="outline" onClick={() => setTime("12:00")}>
              정오
            </Button>
            <Button variant="outline" onClick={() => setTime("")}>
              비우기
            </Button>
          </div>
          <FieldDescription>14:30에서 분을 지우면 ‘14:’가 남습니다.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="time-range-mode-controlled">근무 시간</FieldLabel>
          <div className="flex gap-2 @max-sm/examples:flex-wrap">
            <TimeRangeInput id="time-range-mode-controlled" value={shift} onChange={setShift} />
            <Button variant="outline" onClick={() => setShift(EMPTY_TIME_RANGE)}>
              비우기
            </Button>
          </div>
        </Field>
        <pre className="overflow-auto rounded-md bg-muted p-3 text-xs">
          {JSON.stringify({ time, shift }, null, 2)}
        </pre>
      </div>
    </div>
  );
};
