import type { Route } from "next";

interface LabGroup {
  id: string;
  title: string;
  items: { title: string; description: string; to: Route }[];
}

export const LAB_GROUPS = [
  {
    id: "input",
    title: "텍스트와 숫자",
    items: [
      { title: "Input", description: "한 줄 입력과 비밀번호", to: "/lab/input" },
      { title: "Textarea", description: "여러 줄 입력과 글자 수", to: "/lab/textarea" },
      { title: "Number", description: "금액과 수량 입력", to: "/lab/number" },
    ],
  },
  {
    id: "list",
    title: "목록 선택",
    items: [
      { title: "Select", description: "목록에서 하나 선택", to: "/lab/select" },
      { title: "Autocomplete", description: "검색과 다중 선택", to: "/lab/autocomplete" },
    ],
  },
  {
    id: "controls",
    title: "선택과 설정",
    items: [
      { title: "Checkbox", description: "약관 동의와 전체 선택", to: "/lab/checkbox" },
      {
        title: "Radio Group",
        description: "한눈에 비교하고 하나 선택",
        to: "/lab/radio-group",
      },
      { title: "Switch", description: "설정 켜기·끄기", to: "/lab/switch" },
    ],
  },
  {
    id: "datetime",
    title: "날짜와 시간",
    items: [
      { title: "Date", description: "날짜와 기간 선택", to: "/lab/date" },
      { title: "Time", description: "시각과 시간 범위 설정", to: "/lab/time" },
    ],
  },
  {
    id: "actions",
    title: "버튼과 알림",
    items: [
      { title: "Button", description: "버튼 종류와 크기", to: "/lab/button" },
      { title: "Toast", description: "알림 위치와 표시 시간", to: "/lab/toast" },
      { title: "Modal", description: "확인 창과 주문 편집", to: "/lab/modal" },
    ],
  },
] as const satisfies LabGroup[];
