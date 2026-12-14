import { Button } from "@acciiio/ui/button";

export const LabButtonVariants = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>저장</Button>
      <Button variant="secondary">임시 저장</Button>
      <Button variant="outline">취소</Button>
      <Button variant="ghost">더 보기</Button>
      <Button variant="destructive">삭제</Button>
      <Button variant="link">자세히</Button>
    </div>
  );
};
