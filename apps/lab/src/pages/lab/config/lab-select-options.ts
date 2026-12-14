import type { SelectOption } from "@acciiio/ui/select";

export const STATUS_OPTIONS: SelectOption[] = [
  { value: "received", label: "접수" },
  { value: "dispatched", label: "배차" },
  { value: "in-transit", label: "운송 중" },
  { value: "delivered", label: "완료" },
  { value: "canceled", label: "취소", disabled: true },
];

export const PRIORITY_OPTIONS: SelectOption[] = [
  { value: "high", label: "높음" },
  { value: "normal", label: "보통" },
  { value: "low", label: "낮음" },
];
