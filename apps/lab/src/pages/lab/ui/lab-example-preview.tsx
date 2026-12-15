"use client";

import { Button } from "@acciiio/ui/button";
import { ImagePreview } from "@acciiio/ui/image-preview";

export const LabExamplePreview = () => {
  const images = ["Dawn", "Dusk"].map((alt, i) => {
    const art = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="420" viewBox="0 0 720 420"><rect width="720" height="420" fill="${i ? "#243063" : "#fee1ac"}"/><circle cx="${i ? 510 : 210}" cy="156" r="74" fill="${i ? "#fef2c3" : "#f36736"}"/><path d="M0 290 Q200 95 460 260 T720 220 V420 H0" fill="${i ? "#555ba5" : "#e68759"}"/><path d="M0 320 Q280 410 500 275 T720 310 V420 H0" fill="${i ? "#111b43" : "#973a38"}"/></svg>`;
    return { alt, src: `data:image/svg+xml,${encodeURIComponent(art)}` };
  });
  return (
    <ImagePreview images={images}>
      <Button variant="outline">Preview collection</Button>
    </ImagePreview>
  );
};
