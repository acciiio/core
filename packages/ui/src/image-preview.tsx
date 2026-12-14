"use client";

import { ChevronLeftIcon, ChevronRightIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "./button.js";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./dialog.js";

interface ImagePreviewProps {
  images: { src: string; alt: string }[];
  label?: string;
  children: React.ReactElement;
}

export const ImagePreview = ({ images, label = "Image preview", children }: ImagePreviewProps) => {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const position = index < images.length ? index : 0;
  const current = images[position];
  if (!current) return null;
  const move = (offset: number) => {
    setIndex((position + offset + images.length) % images.length);
    setZoom(false);
  };
  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) {
          setZoom(false);
          setIndex(0);
        }
      }}
    >
      <DialogTrigger render={children} />
      <DialogContent
        className="gap-3 sm:max-w-4xl"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <DialogTitle className="pr-8">{label}</DialogTitle>
        <div className="min-h-0 overflow-auto rounded-lg bg-muted">
          <img
            className={zoom ? "w-[200%] max-w-none" : "max-h-[65dvh] w-full object-contain"}
            src={current.src}
            alt={current.alt}
          />
        </div>
        <div className="flex items-center justify-center gap-3">
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            aria-label="Previous image"
            disabled={images.length === 1}
            onClick={() => move(-1)}
          >
            <ChevronLeftIcon />
          </Button>
          <span aria-live="polite" className="text-sm tabular-nums">
            {position + 1} / {images.length}
          </span>
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            aria-label="Next image"
            disabled={images.length === 1}
            onClick={() => move(1)}
          >
            <ChevronRightIcon />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label={zoom ? "Zoom out" : "Zoom in"}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOutIcon /> : <ZoomInIcon />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
