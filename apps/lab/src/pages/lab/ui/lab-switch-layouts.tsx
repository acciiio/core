import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@acciiio/ui/field";
import { Switch } from "@acciiio/ui/switch";

export const LabSwitchLayouts = () => {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">오른쪽 정렬</span>
        <div className="flex flex-col divide-y rounded-md border">
          <Field orientation="horizontal" className="p-3">
            <FieldContent>
              <FieldLabel htmlFor="sw-row-dispatch">자동 배차</FieldLabel>
              <FieldDescription>가까운 기사에게 주문을 자동 배정합니다.</FieldDescription>
            </FieldContent>
            <Switch id="sw-row-dispatch" defaultChecked />
          </Field>
          <Field orientation="horizontal" className="p-3">
            <FieldContent>
              <FieldLabel htmlFor="sw-row-notify">지연 알림</FieldLabel>
              <FieldDescription>30분 이상 지연되면 알립니다.</FieldDescription>
            </FieldContent>
            <Switch id="sw-row-notify" />
          </Field>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">왼쪽 정렬</span>
        <div className="flex flex-col gap-3">
          <Field orientation="horizontal">
            <Switch id="sw-left-map" defaultChecked />
            <FieldLabel htmlFor="sw-left-map">지도에 표시</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id="sw-left-done" />
            <FieldLabel htmlFor="sw-left-done">완료한 주문 숨기기</FieldLabel>
          </Field>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">카드형</span>
        <FieldLabel htmlFor="sw-card-location">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>위치 공유</FieldTitle>
              <FieldDescription>고객에게 기사의 현재 위치를 보여줍니다.</FieldDescription>
            </FieldContent>
            <Switch id="sw-card-location" />
          </Field>
        </FieldLabel>
      </div>
    </div>
  );
};
