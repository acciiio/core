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
  { value: "left", label: "Left", icon: AlignLeftIcon },
  { value: "center", label: "Center", icon: AlignCenterIcon },
  { value: "right", label: "Align right", icon: AlignRightIcon },
];

export const LabButtonGroup = () => {
  const [align, setAlign] = useState("left");

  return (
    <div className="flex flex-wrap items-start gap-6">
      {/* Joined buttons */}
      <ButtonGroup>
        <Button variant="outline">Day</Button>
        <Button variant="outline">Week</Button>
        <Button variant="outline">Month</Button>
      </ButtonGroup>

      {/* One choice out of several: aria-pressed marks the current one */}
      <ButtonGroup aria-label="Alignment">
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
        <Button variant="outline" size="icon" aria-label="Previous page">
          <ChevronLeftIcon />
        </Button>
        <ButtonGroupText>3 / 12</ButtonGroupText>
        <Button variant="outline" size="icon" aria-label="Next page">
          <ChevronRightIcon />
        </Button>
      </ButtonGroup>

      {/* Split button: the main action and a menu trigger */}
      <ButtonGroup>
        <Button>Save</Button>
        <ButtonGroupSeparator />
        <Button size="icon" aria-label="Save options">
          <ChevronDownIcon />
        </Button>
      </ButtonGroup>

      {/* Vertical */}
      <ButtonGroup orientation="vertical">
        <Button variant="outline">Move up</Button>
        <Button variant="outline">Move down</Button>
      </ButtonGroup>
    </div>
  );
};
