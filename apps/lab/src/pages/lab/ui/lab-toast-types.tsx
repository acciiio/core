import { Button } from "@acciiio/ui/button";
import { toast } from "@acciiio/ui/sonner";

export const LabToastTypes = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast("메모를 남겼습니다")}>
        기본
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.success("저장했습니다", { description: "주문 ORD-2026-0142" })}
      >
        성공
      </Button>
      <Button variant="outline" onClick={() => toast.info("배차 기사가 바뀌었습니다")}>
        정보
      </Button>
      <Button variant="outline" onClick={() => toast.warning("상차 가능 시간이 30분 남았습니다")}>
        경고
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("저장하지 못했습니다", { description: "네트워크 연결을 확인하세요." })
        }
      >
        오류
      </Button>
      <Button variant="outline" onClick={() => toast.loading("불러오는 중…", { duration: 2000 })}>
        로딩
      </Button>
    </div>
  );
};
