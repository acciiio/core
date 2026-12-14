import { cn } from "cn";

import { Badge } from "./badge.js";

interface StatisticProps {
  label: string;
  value: React.ReactNode;
  /** Signed percentage change, e.g. 12 displays as +12%. */
  change?: number;
  lowerIsBetter?: boolean;
  className?: string;
}

export const Statistic = ({
  label,
  value,
  change,
  lowerIsBetter = false,
  className,
}: StatisticProps) => (
  <dl
    data-slot="statistic"
    className={cn("space-y-2 rounded-xl border bg-card p-4 text-card-foreground", className)}
  >
    <dt className="text-sm text-muted-foreground">{label}</dt>
    <dd className="flex flex-wrap items-center gap-2 text-2xl font-semibold tabular-nums">
      {value}
      {change !== undefined && (
        <Badge
          variant={
            change === 0 ? "secondary" : change > 0 !== lowerIsBetter ? "success" : "destructive"
          }
        >
          {change > 0 ? "+" : ""}
          {change}%
        </Badge>
      )}
    </dd>
  </dl>
);
