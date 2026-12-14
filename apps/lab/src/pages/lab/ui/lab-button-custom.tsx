import { Button } from "@acciiio/ui/button";
import { ArrowRightIcon, HeartIcon, TruckIcon } from "lucide-react";

export const LabButtonCustom = () => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {/* Shape */}
        <Button className="rounded-full">둥근 버튼</Button>
        <Button variant="outline" size="icon" className="rounded-full" aria-label="관심 등록">
          <HeartIcon />
        </Button>

        {/* Colors: tokens only, never palette colors (conventions 6.4) */}
        <Button className="bg-chart-2 text-primary-foreground hover:bg-chart-2/80">차트 색</Button>
        <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
          강조 테두리
        </Button>

        {/* Icon color only */}
        <Button variant="outline">
          <TruckIcon data-icon="inline-start" className="text-primary" />
          배차
        </Button>
      </div>

      {/* Full width, and a taller call to action */}
      <Button className="w-full">전체 너비</Button>
      <Button size="lg" className="h-12 w-full justify-between px-4 text-base">
        다음 단계로
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </div>
  );
};
