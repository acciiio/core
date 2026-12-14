"use client";

import { cn } from "cn";
import { useLayoutEffect, useRef, useState } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip.js";

interface TruncatedTextProps {
  children: string;
  lines?: number;
  className?: string;
}

export const TruncatedText = ({ children, lines = 1, className }: TruncatedTextProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [clipped, setClipped] = useState(false);
  const [open, setOpen] = useState(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: overflow changes even when the box stays the same size.
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      const overflow = node.scrollWidth > node.clientWidth || node.scrollHeight > node.clientHeight;
      setClipped(overflow);
      if (!overflow) setOpen(false);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    document.fonts.addEventListener("loadingdone", measure);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, [children, lines, className]);
  return (
    <Tooltip disabled={!clipped} open={clipped && open} onOpenChange={setOpen}>
      <TooltipTrigger
        render={<span ref={ref} />}
        closeOnClick={false}
        data-slot="truncated-text"
        tabIndex={clipped ? 0 : undefined}
        onPointerUp={(event) => {
          if (clipped && event.pointerType === "touch") setOpen(true);
        }}
        className={cn(
          "min-w-0 focus-visible:ring-2 focus-visible:ring-ring",
          clipped && "cursor-help",
          lines > 1 ? "line-clamp-(--text-lines) wrap-anywhere" : "block truncate",
          className,
        )}
        style={{ "--text-lines": lines } as React.CSSProperties}
      >
        {children}
      </TooltipTrigger>
      <TooltipContent role="tooltip" className="max-w-[min(24rem,90vw)] wrap-anywhere">
        {children}
      </TooltipContent>
    </Tooltip>
  );
};
