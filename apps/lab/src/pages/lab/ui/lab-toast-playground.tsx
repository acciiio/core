import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldLabel, FieldLegend, FieldSet } from "@acciiio/ui/field";
import { Input } from "@acciiio/ui/input";
import { NumberInput } from "@acciiio/ui/number-input";
import { Select } from "@acciiio/ui/select";
import { Toaster, type ToasterProps, type ToastOptions, toast } from "@acciiio/ui/sonner";
import { Switch } from "@acciiio/ui/switch";
import { useState } from "react";

import {
  TOAST_POSITION_OPTIONS,
  TOAST_STYLE_CLASSNAMES,
  TOAST_STYLE_OPTIONS,
  TOAST_TYPE_OPTIONS,
  type ToastStylePreset,
  type ToastType,
} from "../config/lab-toast-options";
import {
  buildToastCode,
  DEFAULT_TOAST_PLAYGROUND_SETTINGS,
  type ToastPlaygroundSettings,
} from "../lib/lab-toast-code";

// The playground has its own Toaster, so its settings never change the app's toasts.
const LAB_TOASTER_ID = "lab-playground";

type BooleanSetting = {
  [K in keyof ToastPlaygroundSettings]: ToastPlaygroundSettings[K] extends boolean ? K : never;
}[keyof ToastPlaygroundSettings];

const SWITCHES: { key: BooleanSetting; label: string }[] = [
  { key: "closeButton", label: "닫기 아이콘" },
  { key: "richColors", label: "종류별 배경색" },
  { key: "invert", label: "색 반전" },
  { key: "dismissible", label: "스와이프로 닫기" },
  { key: "hasAction", label: "실행 취소 버튼" },
  { key: "hasCancel", label: "닫기 버튼" },
];

export const LabToastPlayground = () => {
  const [settings, setSettings] = useState(DEFAULT_TOAST_PLAYGROUND_SETTINGS);

  const update = <K extends keyof ToastPlaygroundSettings>(
    key: K,
    value: ToastPlaygroundSettings[K],
  ) => setSettings((current) => ({ ...current, [key]: value }));

  const handleShow = () => {
    const options: ToastOptions = {
      toasterId: LAB_TOASTER_ID,
      description: settings.description || undefined,
      duration: settings.isPersistent ? Number.POSITIVE_INFINITY : (settings.duration ?? undefined),
      closeButton: settings.closeButton,
      richColors: settings.richColors,
      invert: settings.invert,
      dismissible: settings.dismissible,
      action: settings.hasAction
        ? {
            label: "실행 취소",
            onClick: () => toast("실행을 취소했습니다", { toasterId: LAB_TOASTER_ID }),
          }
        : undefined,
      cancel: settings.hasCancel ? { label: "닫기", onClick: () => {} } : undefined,
      classNames: TOAST_STYLE_CLASSNAMES[settings.stylePreset],
    };
    if (settings.type === "default") {
      toast(settings.title, options);
    } else {
      toast[settings.type](settings.title, options);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 @5xl/examples:grid-cols-2">
      <div className="flex flex-col gap-6">
        <FieldSet>
          <FieldLegend variant="label">공통 설정</FieldLegend>
          <div className="grid gap-4 @lg/examples:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="toast-position">위치</FieldLabel>
              <Select
                id="toast-position"
                options={TOAST_POSITION_OPTIONS}
                value={settings.position}
                onChange={(value) => update("position", value || "bottom-right")}
              />
            </Field>
            <Field orientation="horizontal" className="self-end">
              <Switch
                id="toast-expand"
                checked={settings.expand}
                onCheckedChange={(checked) => update("expand", checked)}
              />
              <FieldLabel htmlFor="toast-expand">항상 펼치기</FieldLabel>
            </Field>
            <Field>
              <FieldLabel htmlFor="toast-visible">한 번에 표시할 개수</FieldLabel>
              <NumberInput
                id="toast-visible"
                min={1}
                max={10}
                showStepper
                placeholder="3 (기본)"
                value={settings.visibleToasts}
                onChange={(value) => update("visibleToasts", value)}
              />
              <FieldDescription>개수를 넘으면 오래된 알림부터 숨깁니다.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="toast-gap">간격</FieldLabel>
              <NumberInput
                id="toast-gap"
                min={0}
                max={40}
                suffix="px"
                placeholder="14 (기본)"
                value={settings.gap}
                onChange={(value) => update("gap", value)}
              />
              <FieldDescription>알림을 펼쳤을 때의 간격입니다.</FieldDescription>
            </Field>
          </div>
        </FieldSet>
        <FieldSet>
          <FieldLegend variant="label">개별 알림</FieldLegend>
          <div className="grid gap-4 @lg/examples:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="toast-type">종류</FieldLabel>
              <Select
                id="toast-type"
                options={TOAST_TYPE_OPTIONS}
                value={settings.type}
                onChange={(value) => update("type", (value || "default") as ToastType)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="toast-style">스타일</FieldLabel>
              <Select
                id="toast-style"
                options={TOAST_STYLE_OPTIONS}
                value={settings.stylePreset}
                onChange={(value) =>
                  update("stylePreset", (value || "default") as ToastStylePreset)
                }
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="toast-title">제목</FieldLabel>
              <Input
                id="toast-title"
                value={settings.title}
                onChange={(event) => update("title", event.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="toast-description">설명</FieldLabel>
              <Input
                id="toast-description"
                placeholder="없음"
                value={settings.description}
                onChange={(event) => update("description", event.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="toast-duration">표시 시간</FieldLabel>
              <NumberInput
                id="toast-duration"
                min={500}
                step={500}
                suffix="ms"
                placeholder="4,000 (기본)"
                disabled={settings.isPersistent}
                value={settings.duration}
                onChange={(value) => update("duration", value)}
              />
            </Field>
            <Field orientation="horizontal" className="self-end">
              <Switch
                id="toast-persistent"
                checked={settings.isPersistent}
                onCheckedChange={(checked) => update("isPersistent", checked)}
              />
              <FieldLabel htmlFor="toast-persistent">직접 닫을 때까지 표시</FieldLabel>
            </Field>
            {SWITCHES.map(({ key, label }) => (
              <Field key={key} orientation="horizontal">
                <Switch
                  id={`toast-${key}`}
                  checked={settings[key]}
                  onCheckedChange={(checked) => update(key, checked)}
                />
                <FieldLabel htmlFor={`toast-${key}`}>{label}</FieldLabel>
              </Field>
            ))}
          </div>
        </FieldSet>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          <Button onClick={handleShow}>미리보기</Button>
          <Button variant="outline" onClick={() => toast.dismiss()}>
            모두 닫기
          </Button>
          <Button variant="outline" onClick={() => setSettings(DEFAULT_TOAST_PLAYGROUND_SETTINGS)}>
            설정 초기화
          </Button>
        </div>
        <span className="text-sm font-medium">예제 코드</span>
        <pre className="overflow-auto rounded-md bg-muted p-4 text-xs">
          {buildToastCode(settings)}
        </pre>
        <p className="text-xs text-muted-foreground">
          toast()에 지정한 옵션이 Toaster의 기본 설정보다 우선합니다.
        </p>
      </div>
      <Toaster
        id={LAB_TOASTER_ID}
        position={settings.position as ToasterProps["position"]}
        expand={settings.expand}
        visibleToasts={settings.visibleToasts ?? undefined}
        gap={settings.gap ?? undefined}
      />
    </div>
  );
};
