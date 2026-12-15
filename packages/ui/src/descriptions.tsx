import { cn } from "cn";

interface DescriptionsProps {
  items: { label: string; value: React.ReactNode }[];
  className?: string;
}

export const Descriptions = ({ items, className }: DescriptionsProps) => (
  <dl
    data-slot="descriptions"
    className={cn("@container divide-y rounded-lg border px-4 text-sm", className)}
  >
    {items.map((item) => (
      <div
        key={item.label}
        className="grid gap-1 py-3 @sm:grid-cols-[minmax(7rem,1fr)_2fr] @sm:gap-4"
      >
        <dt className="font-medium text-muted-foreground">{item.label}</dt>
        <dd className="min-w-0 wrap-anywhere">{item.value}</dd>
      </div>
    ))}
  </dl>
);
