import { Button } from "@acciiio/ui/button";
import { toast } from "@acciiio/ui/sonner";
import type { ReactNode } from "react";

import { wait } from "../lib/wait";

const handleUndo = () => {
  toast("주문 3건을 삭제했습니다", {
    action: { label: "실행 취소", onClick: () => toast.success("주문 3건을 복구했습니다") },
  });
};

const handleSave = (shouldFail: boolean) => {
  toast.promise(wait(1500, shouldFail), {
    loading: "저장하는 중…",
    success: "저장했습니다",
    error: "저장하지 못했습니다",
  });
};

const handleUpload = () => {
  const id = toast.loading("파일 올리는 중… (1/3)");
  setTimeout(() => toast.loading("파일 올리는 중… (2/3)", { id }), 700);
  setTimeout(() => toast.success("파일 3개를 올렸습니다", { id }), 1400);
};

const handlePersistentError = () => {
  toast.error("서버에 연결할 수 없습니다", {
    description: "잠시 후 다시 시도하세요.",
    duration: Number.POSITIVE_INFINITY,
    closeButton: true,
  });
};

// The same id updates one toast instead of stacking a new one on every click.
const handleSameId = () => {
  toast.info(`새 배차 요청 (${new Date().toLocaleTimeString("ko-KR")})`, { id: "dispatch" });
};

const handleCustom = () => {
  toast.custom((id) => (
    <div className="flex w-[356px] items-start gap-3 rounded-md border bg-popover p-4 text-sm text-popover-foreground shadow-md">
      <div className="flex flex-1 flex-col gap-1">
        <span className="font-medium">김민수 기사님이 배차를 수락했습니다</span>
        <span className="text-muted-foreground">서울 → 부산 · 5톤 윙바디</span>
      </div>
      <Button size="sm" variant="outline" onClick={() => toast.dismiss(id)}>
        확인
      </Button>
    </div>
  ));
};

const handlePosition = () => {
  toast("왼쪽 아래에 표시한 알림입니다", { position: "bottom-left" });
};

export const LabToastRecipes = () => {
  return (
    <div className="grid gap-x-6 gap-y-4 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Recipe title="실행 취소" description="알림에서 삭제한 주문을 복구할 수 있습니다.">
        <Button variant="outline" onClick={handleUndo}>
          주문 삭제
        </Button>
      </Recipe>
      <Recipe title="저장 결과" description="저장이 끝나면 같은 알림에 결과가 표시됩니다.">
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleSave(false)}>
            성공
          </Button>
          <Button variant="outline" onClick={() => handleSave(true)}>
            실패
          </Button>
        </div>
      </Recipe>
      <Recipe title="업로드 진행률" description="파일을 올릴 때마다 개수가 바뀝니다.">
        <Button variant="outline" onClick={handleUpload}>
          파일 올리기
        </Button>
      </Recipe>
      <Recipe title="오류 알림 유지" description="직접 닫을 때까지 알림이 남습니다.">
        <Button variant="outline" onClick={handlePersistentError}>
          연결 실패
        </Button>
      </Recipe>
      <Recipe title="중복 방지" description="같은 id를 쓰면 알림이 쌓이지 않습니다.">
        <Button variant="outline" onClick={handleSameId}>
          배차 요청 알림
        </Button>
      </Recipe>
      <Recipe title="맞춤 알림" description="toast.custom으로 확인 버튼을 넣었습니다.">
        <Button variant="outline" onClick={handleCustom}>
          배차 수락 알림
        </Button>
      </Recipe>
      <Recipe title="위치 변경" description="이 알림에만 다른 위치를 지정합니다.">
        <Button variant="outline" onClick={handlePosition}>
          왼쪽 아래
        </Button>
      </Recipe>
      <Recipe title="모두 닫기" description="toast.dismiss(id)로 특정 알림만 닫을 수도 있습니다.">
        <Button variant="outline" onClick={() => toast.dismiss()}>
          모두 닫기
        </Button>
      </Recipe>
    </div>
  );
};

interface RecipeProps {
  title: string;
  description: string;
  children: ReactNode;
}

const Recipe = ({ title, description, children }: RecipeProps) => {
  return (
    <div className="flex flex-col gap-2 rounded-md border p-4">
      <span className="text-sm font-medium">{title}</span>
      <span className="text-xs text-muted-foreground">{description}</span>
      <div className="mt-auto pt-2">{children}</div>
    </div>
  );
};
