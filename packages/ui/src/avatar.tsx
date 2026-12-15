"use client";

import { Avatar as Primitive } from "@base-ui/react/avatar";
import { cn } from "cn";

interface AvatarProps {
  name: string;
  src?: string;
  fallback?: React.ReactNode;
  className?: string;
  size?: "sm" | "default" | "lg";
}

export const Avatar = ({ name, src, fallback, className, size = "default" }: AvatarProps) => (
  <Primitive.Root
    data-slot="avatar"
    role="img"
    aria-label={name}
    className={cn(
      "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary font-medium text-secondary-foreground",
      { sm: "size-7 text-xs", default: "size-9 text-sm", lg: "size-12 text-base" }[size],
      className,
    )}
  >
    {src && <Primitive.Image alt="" src={src} className="size-full object-cover" />}
    <Primitive.Fallback>
      {fallback ??
        name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((word) => Array.from(word)[0])
          .join("")
          .toUpperCase()}
    </Primitive.Fallback>
  </Primitive.Root>
);

export const AvatarGroup = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="avatar-group"
    className={cn("flex -space-x-2 *:ring-2 *:ring-background", className)}
    {...props}
  />
);
