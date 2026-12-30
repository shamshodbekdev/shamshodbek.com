import { Badge } from "./Badge";
import { cn } from "@/lib/utils";

export type TimelineItem = {
  period: string;
  title: string;
  description: string;
  tags?: string[];
};

export function Timeline({
  items,
  className,
}: {
  items: TimelineItem[];
  className?: string;
}) {
  return (
    <ol className={cn("relative space-y-10 border-l border-border pl-6", className)}>
      {items.map((item) => (
        <li key={`${item.period}-${item.title}`} className="relative">
          <span
            className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-background"
            aria-hidden
          />
          <p className="text-xs uppercase tracking-widest text-muted">{item.period}</p>
          <h3 className="mt-1 text-lg font-medium tracking-tight">{item.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
          {item.tags && item.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
