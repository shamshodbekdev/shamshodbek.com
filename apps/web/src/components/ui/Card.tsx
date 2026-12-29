import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent/40",
        className
      )}
    >
      {children}
    </div>
  );
}
