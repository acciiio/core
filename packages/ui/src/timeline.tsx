import { cn } from "cn";

interface TimelineProps {
  items: { id: string; title: React.ReactNode; description?: React.ReactNode; dateTime?: string }[];
  className?: string;
}

export const Timeline = ({ items, className }: TimelineProps) => (
  <ol data-slot="timeline" className={cn("ml-2 text-sm", className)}>
    {items.map((item) => (
      <li key={item.id} className="relative border-l pb-6 pl-5 last:border-transparent last:pb-0">
        <span
          aria-hidden
          className="absolute top-1 -left-1.5 size-3 rounded-full border-2 border-background bg-primary ring-1 ring-border"
        />
        <div className="font-medium">{item.title}</div>
        {item.dateTime && (
          <time dateTime={item.dateTime} className="text-xs text-muted-foreground">
            {item.dateTime}
          </time>
        )}
        {item.description && <div className="mt-1 text-muted-foreground">{item.description}</div>}
      </li>
    ))}
  </ol>
);
