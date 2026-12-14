import { Button } from "@acciiio/ui/button";
import type { DialogPosition } from "@acciiio/ui/dialog";
import { Field, FieldLabel } from "@acciiio/ui/field";
import { ModalButton, type ModalFixed, ModalLayout, openModal } from "@acciiio/ui/modal";
import { Select } from "@acciiio/ui/select";
import { Switch } from "@acciiio/ui/switch";
import { useState } from "react";

import {
  LONG_CONTENT_LINES,
  MODAL_FIXED_OPTIONS,
  MODAL_FOOTER_CLASS_OPTIONS,
  MODAL_POSITION_OPTIONS,
  MODAL_WIDTH_CLASS_OPTIONS,
} from "../config/lab-modal-options";

interface PlaygroundSettings {
  position: DialogPosition;
  fixed: ModalFixed;
  footerClass: string;
  widthClass: string;
  showCloseButton: boolean;
  isLong: boolean;
}

const DEFAULT_SETTINGS: PlaygroundSettings = {
  position: "center",
  fixed: "both",
  footerClass: "sm:justify-end",
  widthClass: "sm:max-w-md",
  showCloseButton: true,
  isLong: true,
};

const buildCode = (settings: PlaygroundSettings) => {
  const props = [
    settings.position !== "center" && `position="${settings.position}"`,
    settings.fixed !== "both" && `fixed="${settings.fixed}"`,
    settings.widthClass !== "sm:max-w-md" && `className="${settings.widthClass}"`,
    settings.footerClass !== "sm:justify-end" &&
      `classNames={{ footer: "${settings.footerClass}" }}`,
    !settings.showCloseButton && "showCloseButton={false}",
  ].filter(Boolean);
  return `await openModal(({ close }) => (
  <ModalLayout
    title="운송 약관"
    description="…"${props.map((prop) => `\n    ${prop}`).join("")}
    footer={<>
      <ModalButton variant="outline">닫기</ModalButton>
      <ModalButton value>동의</ModalButton>
    </>}
  >
    {/* 내용 */}
  </ModalLayout>
));`;
};

export const LabModalPlayground = () => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  const update = <K extends keyof PlaygroundSettings>(key: K, value: PlaygroundSettings[K]) =>
    setSettings((current) => ({ ...current, [key]: value }));

  const handleOpen = () => {
    openModal(() => (
      <ModalLayout
        title="운송 약관"
        description="스크롤하면 고정한 영역은 그대로 남습니다."
        position={settings.position}
        fixed={settings.fixed}
        className={settings.widthClass}
        classNames={{ footer: settings.footerClass }}
        showCloseButton={settings.showCloseButton}
        footer={
          <>
            {settings.footerClass === "sm:*:first:mr-auto" && <Button variant="ghost">인쇄</Button>}
            <ModalButton variant="outline">닫기</ModalButton>
            <ModalButton value>동의</ModalButton>
          </>
        }
      >
        <div className="flex flex-col gap-3">
          {(settings.isLong ? LONG_CONTENT_LINES : LONG_CONTENT_LINES.slice(0, 3)).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </ModalLayout>
    ));
  };

  return (
    <div className="grid grid-cols-1 gap-8 @5xl/examples:grid-cols-2">
      <div className="grid content-start gap-4 @lg/examples:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="modal-position">위치</FieldLabel>
          <Select
            id="modal-position"
            options={MODAL_POSITION_OPTIONS}
            value={settings.position}
            onChange={(value) => update("position", (value || "center") as DialogPosition)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="modal-fixed">스크롤할 때 고정할 영역</FieldLabel>
          <Select
            id="modal-fixed"
            options={MODAL_FIXED_OPTIONS}
            value={settings.fixed}
            onChange={(value) => update("fixed", (value || "both") as ModalFixed)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="modal-footer-class">버튼 배치</FieldLabel>
          <Select
            id="modal-footer-class"
            options={MODAL_FOOTER_CLASS_OPTIONS}
            value={settings.footerClass}
            onChange={(value) => update("footerClass", value || "sm:justify-end")}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="modal-width-class">너비</FieldLabel>
          <Select
            id="modal-width-class"
            options={MODAL_WIDTH_CLASS_OPTIONS}
            value={settings.widthClass}
            onChange={(value) => update("widthClass", value || "sm:max-w-md")}
          />
        </Field>
        <Field orientation="horizontal">
          <Switch
            id="modal-close"
            checked={settings.showCloseButton}
            onCheckedChange={(checked) => update("showCloseButton", checked)}
          />
          <FieldLabel htmlFor="modal-close">닫기 버튼 표시</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Switch
            id="modal-long"
            checked={settings.isLong}
            onCheckedChange={(checked) => update("isLong", checked)}
          />
          <FieldLabel htmlFor="modal-long">긴 약관 보기</FieldLabel>
        </Field>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          <Button onClick={handleOpen}>미리보기</Button>
          <Button variant="outline" onClick={() => setSettings(DEFAULT_SETTINGS)}>
            설정 초기화
          </Button>
        </div>
        <pre className="overflow-auto rounded-md bg-muted p-4 text-xs">{buildCode(settings)}</pre>
      </div>
    </div>
  );
};
