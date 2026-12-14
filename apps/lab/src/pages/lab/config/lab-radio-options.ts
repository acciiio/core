import type { RadioOption } from "@acciiio/ui/radio-group";

export const SERVICE_OPTIONS: RadioOption[] = [
  { value: "standard", label: "일반", description: "도착까지 1~2일 걸립니다." },
  { value: "express", label: "긴급", description: "당일 배송에는 추가 요금이 붙습니다." },
  { value: "scheduled", label: "예약", description: "배송일을 직접 지정합니다." },
];

export const PAYMENT_OPTIONS: RadioOption[] = [
  { value: "prepaid", label: "선불" },
  { value: "cod", label: "착불" },
  { value: "credit", label: "신용 (월말 정산)", disabled: true },
];

export const PERIOD_OPTIONS: RadioOption[] = [
  { value: "day", label: "일" },
  { value: "week", label: "주" },
  { value: "month", label: "월" },
];
