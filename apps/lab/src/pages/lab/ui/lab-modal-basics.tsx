import { Button } from "@acciiio/ui/button";
import { ModalButton, ModalLayout, openModal } from "@acciiio/ui/modal";
import { toast } from "@acciiio/ui/sonner";
import { useState } from "react";

import { wait } from "../lib/wait";

const failSettlement = async () => {
  await wait(1200);
  toast.error("정산하지 못했습니다", { description: "잠시 후 다시 시도하세요." });
  throw new Error("settle failed");
};

export const LabModalBasics = () => {
  const [result, setResult] = useState("-");

  const show = (label: string, value: unknown) => setResult(`${label}: ${JSON.stringify(value)}`);

  const handleAlert = async () => {
    await openModal(() => (
      <ModalLayout
        title="배차가 확정됐습니다"
        description="기사에게 알림을 보냈습니다."
        footer={<ModalButton data-autofocus>확인</ModalButton>}
      />
    ));
    show("알림", "닫힘");
  };

  // A question: alertdialog (outside clicks do not close it), focus on Cancel.
  const handleQuestion = async (isDestructive: boolean) => {
    const isConfirmed = await openModal<boolean>(
      () => (
        <ModalLayout
          title={isDestructive ? "주문을 삭제할까요?" : "배차를 확정할까요?"}
          description={isDestructive ? "삭제하면 되돌릴 수 없습니다." : undefined}
          showCloseButton={false}
          footer={
            <>
              <ModalButton variant="outline" data-autofocus>
                취소
              </ModalButton>
              <ModalButton variant={isDestructive ? "destructive" : "default"} value>
                {isDestructive ? "삭제" : "확정"}
              </ModalButton>
            </>
          }
        />
      ),
      { role: "alertdialog" },
    );
    show(isDestructive ? "삭제" : "확정", isConfirmed);
  };

  const handlePending = async (shouldFail: boolean) => {
    const isSettled = await openModal<boolean>(
      () => (
        <ModalLayout
          title="운임을 정산할까요?"
          description={
            shouldFail
              ? "정산에 실패하면 창이 닫히지 않습니다."
              : "정산 중에는 창을 닫을 수 없습니다."
          }
          showCloseButton={false}
          footer={
            <>
              <ModalButton variant="outline" data-autofocus>
                취소
              </ModalButton>
              <ModalButton value onClick={shouldFail ? failSettlement : () => wait(1200)}>
                정산
              </ModalButton>
            </>
          }
        />
      ),
      { role: "alertdialog" },
    );
    show("정산", isSettled);
  };

  const handleStretch = async () => {
    const isAccepted = await openModal<boolean>(() => (
      <ModalLayout
        title="배차 요청이 왔습니다"
        description="서울 → 부산 · 5톤 윙바디"
        position="bottom-center"
        showCloseButton={false}
        // 5:5, edge to edge: plain Tailwind on the footer.
        classNames={{ footer: "*:flex-1" }}
        footer={
          <>
            <ModalButton variant="outline">거절</ModalButton>
            <ModalButton value data-autofocus>
              수락
            </ModalButton>
          </>
        }
      />
    ));
    show("배차 요청", isAccepted);
  };

  const handleThreeButtons = async () => {
    const choice = await openModal<"save" | "discard">(
      () => (
        <ModalLayout
          title="변경 내용을 저장할까요?"
          showCloseButton={false}
          classNames={{ footer: "sm:*:first:mr-auto" }}
          footer={
            <>
              <ModalButton variant="ghost" value="discard">
                저장 안 함
              </ModalButton>
              <ModalButton variant="outline" data-autofocus>
                취소
              </ModalButton>
              <ModalButton value="save" onClick={() => wait(800)}>
                저장
              </ModalButton>
            </>
          }
        />
      ),
      { role: "alertdialog" },
    );
    show("저장 여부", choice ?? "취소");
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={handleAlert}>
          배차 알림
        </Button>
        <Button variant="outline" onClick={() => handleQuestion(false)}>
          배차 확정
        </Button>
        <Button variant="outline" onClick={() => handleQuestion(true)}>
          주문 삭제
        </Button>
        <Button variant="outline" onClick={() => handlePending(false)}>
          정산 성공
        </Button>
        <Button variant="outline" onClick={() => handlePending(true)}>
          정산 실패
        </Button>
        <Button variant="outline" onClick={handleStretch}>
          배차 수락·거절
        </Button>
        <Button variant="outline" onClick={handleThreeButtons}>
          저장 여부 확인
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        결과: <span className="font-medium text-foreground">{result}</span>
      </p>
    </div>
  );
};
