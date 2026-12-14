import type { SelectOption } from "@acciiio/ui/select";
import type { ToastOptions } from "@acciiio/ui/sonner";

export type ToastType = "default" | "success" | "info" | "warning" | "error" | "loading";
export type ToastStylePreset = "default" | "accent" | "pill" | "large";

export const TOAST_POSITION_OPTIONS: SelectOption[] = [
  { value: "top-left", label: "왼쪽 위" },
  { value: "top-center", label: "상단 중앙" },
  { value: "top-right", label: "오른쪽 위" },
  { value: "bottom-left", label: "왼쪽 아래" },
  { value: "bottom-center", label: "하단 중앙" },
  { value: "bottom-right", label: "오른쪽 아래" },
];

export const TOAST_TYPE_OPTIONS: SelectOption[] = [
  { value: "default", label: "기본" },
  { value: "success", label: "성공" },
  { value: "info", label: "정보" },
  { value: "warning", label: "경고" },
  { value: "error", label: "오류" },
  { value: "loading", label: "로딩" },
];

export const TOAST_STYLE_OPTIONS: SelectOption[] = [
  { value: "default", label: "기본" },
  { value: "accent", label: "왼쪽 테두리" },
  { value: "pill", label: "둥근 모서리" },
  { value: "large", label: "큰 글씨" },
];

// sonner's own CSS uses attribute selectors, so Tailwind classes need `!` to win.
export const TOAST_STYLE_CLASSNAMES: Record<ToastStylePreset, ToastOptions["classNames"]> = {
  default: undefined,
  accent: { toast: "border-l-4! border-l-primary!" },
  pill: { toast: "rounded-full! px-6!" },
  large: { title: "text-base!", description: "text-sm!" },
};
