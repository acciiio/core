"use client";

import { Slider } from "@acciiio/ui/slider";

export const LabExampleSlider = () => {
  return (
    <div className="grid gap-3">
      <Slider label="Volume" defaultValue={60} />
      <Slider label="Price" defaultValue={[20, 75]} />
    </div>
  );
};
