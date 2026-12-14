import type { SelectOption } from "@acciiio/ui/select";

export const MODAL_POSITION_OPTIONS: SelectOption[] = [
  { value: "top-left", label: "왼쪽 위" },
  { value: "top-center", label: "상단 중앙" },
  { value: "top-right", label: "오른쪽 위" },
  { value: "center-left", label: "왼쪽 중앙" },
  { value: "center", label: "가운데 (기본)" },
  { value: "center-right", label: "오른쪽 중앙" },
  { value: "bottom-left", label: "왼쪽 아래" },
  { value: "bottom-center", label: "하단 중앙" },
  { value: "bottom-right", label: "오른쪽 아래" },
];

export const MODAL_FIXED_OPTIONS: SelectOption[] = [
  { value: "both", label: "제목과 버튼 (기본)" },
  { value: "header", label: "제목만" },
  { value: "footer", label: "버튼만" },
  { value: "none", label: "고정 안 함" },
];

// Footer layouts are plain Tailwind on `classNames.footer`, not options.
export const MODAL_FOOTER_CLASS_OPTIONS: SelectOption[] = [
  { value: "sm:justify-end", label: "오른쪽 (기본)" },
  { value: "sm:justify-center", label: "가운데 정렬" },
  { value: "sm:justify-start", label: "왼쪽 정렬" },
  { value: "*:flex-1", label: "같은 너비로 채우기" },
  { value: "sm:*:first:mr-auto", label: "첫 버튼만 왼쪽" },
];

// Widths are plain Tailwind on `className`.
export const MODAL_WIDTH_CLASS_OPTIONS: SelectOption[] = [
  { value: "sm:max-w-sm", label: "작게" },
  { value: "sm:max-w-md", label: "기본" },
  { value: "sm:max-w-lg", label: "크게" },
  { value: "sm:max-w-3xl", label: "아주 크게" },
];

export interface LabOrder {
  id: string;
  customer: string;
  quantity: number;
  memo: string;
}

export const LAB_ORDERS: LabOrder[] = [
  { id: "ORD-2026-0142", customer: "한빛물산", quantity: 12, memo: "" },
  { id: "ORD-2026-0143", customer: "대성유통", quantity: 4, memo: "오전 상차" },
  { id: "ORD-2026-0144", customer: "서해식품", quantity: 30, memo: "" },
  { id: "ORD-2026-0145", customer: "한빛상사", quantity: 8, memo: "냉장" },
];

export const LONG_CONTENT_LINES = Array.from(
  { length: 30 },
  (_, index) => `${index + 1}. 화물 인수와 배송에 관한 약관 예시입니다.`,
);
