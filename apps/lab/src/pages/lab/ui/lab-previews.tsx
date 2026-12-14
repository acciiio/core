import {
  CalendarDaysIcon,
  CheckIcon,
  ChevronDownIcon,
  CircleCheckIcon,
  ClockIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import type { LAB_GROUPS } from "@/shared/config";

type LabRoute = (typeof LAB_GROUPS)[number]["items"][number]["to"];

const FIELD =
  "flex h-8 w-40 items-center gap-2 rounded-md border border-input bg-background px-2.5 font-medium shadow-xs";
const ACTION =
  "flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 font-medium text-primary-foreground shadow-xs";

// Static previews keep each card a single link with a single focus target.
export const LAB_PREVIEWS: Record<LabRoute, ReactNode> = {
  "/lab/input": (
    <span className={FIELD}>
      <span className="border-r border-foreground pr-0.5">홍길동</span>
    </span>
  ),
  "/lab/textarea": (
    <span className="flex h-14 w-40 flex-col gap-1.5 rounded-md border border-input bg-background p-2.5 shadow-xs">
      배송 요청 사항
      <span className="h-1 w-full rounded-full bg-muted" />
      <span className="h-1 w-2/3 rounded-full bg-muted" />
    </span>
  ),
  "/lab/number": (
    <span className={FIELD}>
      <MinusIcon className="size-3.5" />
      <span className="flex-1 text-center tabular-nums">1,200</span>
      <PlusIcon className="size-3.5" />
    </span>
  ),
  "/lab/select": (
    <span className={FIELD}>
      배송 중<ChevronDownIcon className="ml-auto size-4" />
    </span>
  ),
  "/lab/autocomplete": (
    <span className={FIELD}>
      <SearchIcon className="size-3.5 text-muted-foreground" />
      서울
      <XIcon className="ml-auto size-3.5 text-muted-foreground" />
    </span>
  ),
  "/lab/checkbox": (
    <>
      <span className="grid size-4 place-items-center rounded bg-primary text-primary-foreground">
        <CheckIcon className="size-3.5" />
      </span>
      이메일
      <span className="ml-2 size-4 rounded border border-input bg-background" />
      문자
    </>
  ),
  "/lab/radio-group": (
    <>
      <span className="grid size-4 place-items-center rounded-full bg-primary">
        <span className="size-2 rounded-full bg-primary-foreground" />
      </span>
      일반
      <span className="ml-2 size-4 rounded-full border border-input bg-background" />
      긴급
    </>
  ),
  "/lab/switch": (
    <>
      <span className="flex w-9 justify-end rounded-full bg-primary p-0.5">
        <span className="size-4 rounded-full bg-primary-foreground" />
      </span>
      알림 받기
    </>
  ),
  "/lab/date": (
    <span className={FIELD}>
      2026-12-14
      <CalendarDaysIcon className="ml-auto size-3.5" />
    </span>
  ),
  "/lab/time": (
    <span className={FIELD}>
      09:30 <span className="text-muted-foreground">~</span> 18:00
      <ClockIcon className="ml-auto size-3.5" />
    </span>
  ),
  "/lab/button": (
    <>
      <span className="rounded-md border bg-background px-3 py-2 font-medium shadow-xs">취소</span>
      <span className={ACTION}>
        <PlusIcon className="size-3.5" />
        추가
      </span>
    </>
  ),
  "/lab/toast": (
    <span className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2.5 shadow-sm">
      <CircleCheckIcon className="size-4" />
      저장했습니다
      <XIcon className="ml-4 size-3 text-muted-foreground" />
    </span>
  ),
  "/lab/modal": (
    <span className="flex w-40 flex-col gap-2 rounded-lg border bg-background p-2.5 shadow-sm">
      <span className="font-medium">저장할까요?</span>
      <span className="flex items-center justify-end gap-3 text-[10px]">
        취소<span className="rounded bg-primary px-2 py-1 text-primary-foreground">확인</span>
      </span>
    </span>
  ),
};
