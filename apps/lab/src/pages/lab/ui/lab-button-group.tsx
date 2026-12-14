"use client";

import { Button } from "@acciiio/ui/button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@acciiio/ui/button-group";
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";
import { useState } from "react";

const ALIGNS = [
  { value: "left", label: "왼쪽 정렬", icon: AlignLeftIcon },
  { value: "center", label: "가운데 정렬", icon: AlignCenterIcon },
  { value: "right", label: "오른쪽 정렬", icon: AlignRightIcon },
];

export const LabButtonGroup = () => {
  const [align, setAlign] = useState("left");

  return (
    <div className="flex flex-wrap items-start gap-6">
      {/* Joined buttons */}
      <ButtonGroup>
        <Button variant="outline">일</Button>
        <Button variant="outline">주</Button>
        <Button variant="outline">월</Button>
      </ButtonGroup>

      {/* One choice out of several: aria-pressed marks the current one */}
      <ButtonGroup aria-label="정렬">
        {ALIGNS.map(({ value, label, icon: Icon }) => (
          <Button
            key={value}
            variant={align === value ? "secondary" : "outline"}
            size="icon"
            aria-label={label}
            aria-pressed={align === value}
            onClick={() => setAlign(value)}
          >
            <Icon />
          </Button>
        ))}
      </ButtonGroup>

      {/* Paging with text in between */}
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label="이전 페이지">
          <ChevronLeftIcon />
        </Button>
        <ButtonGroupText>3 / 12</ButtonGroupText>
        <Button variant="outline" size="icon" aria-label="다음 페이지">
          <ChevronRightIcon />
        </Button>
      </ButtonGroup>

      {/* Split button: the main action and a menu trigger */}
      <ButtonGroup>
        <Button>저장</Button>
        <ButtonGroupSeparator />
        <Button size="icon" aria-label="저장 옵션">
          <ChevronDownIcon />
        </Button>
      </ButtonGroup>

      {/* Vertical */}
      <ButtonGroup orientation="vertical">
        <Button variant="outline">위로</Button>
        <Button variant="outline">아래로</Button>
      </ButtonGroup>
    </div>
  );
};
