import { cn } from "cn";
import { CheckIcon } from "lucide-react";

interface StepsProps {
  steps: {
    label: string;
    description?: string;
  }[];
  /** Zero-based current step. Set to steps.length when finished. */
  current: number;
  className?: string;
}

export const Steps = ({ steps, current, className }: StepsProps) => (
  <ol data-slot="steps" className={cn("@container flex flex-wrap gap-4", className)}>
    {steps.map(({ label, description }, i) => (
      <li
        className="flex min-w-28 flex-1 items-start gap-2"
        key={label}
        aria-current={i === current ? "step" : undefined}
      >
        <span
          className={cn(
            "grid size-7 shrink-0 place-items-center rounded-full border text-xs",
            i <= current ? "bg-primary text-primary-foreground" : "text-muted-foreground",
          )}
        >
          {i < current ? (
            <>
              <CheckIcon className="size-4" />
              <span className="sr-only">Completed</span>
            </>
          ) : (
            i + 1
          )}
        </span>
        <div className="pt-1 text-sm font-medium">
          {label}
          {description && (
            <p className="text-xs font-normal text-muted-foreground">{description}</p>
          )}
        </div>
      </li>
    ))}
  </ol>
);
