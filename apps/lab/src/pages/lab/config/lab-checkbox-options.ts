import type { CheckboxOption } from "@acciiio/ui/checkbox-group";

export const CHANNEL_OPTIONS: CheckboxOption[] = [
  { value: "sms", label: "문자", description: "배차와 도착 소식을 문자로 받습니다." },
  { value: "email", label: "이메일", description: "정산서와 월간 보고서를 받습니다." },
  { value: "push", label: "앱 푸시", description: "앱 설치가 필요합니다.", disabled: true },
];

export const CARGO_OPTIONS: CheckboxOption[] = [
  { value: "general", label: "일반" },
  { value: "refrigerated", label: "냉장" },
  { value: "frozen", label: "냉동" },
  { value: "fragile", label: "파손 주의" },
  { value: "hazardous", label: "위험물" },
];
