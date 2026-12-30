import { Link } from "@/i18n/navigation";
import { Badge } from "./Badge";

export function ArticleCard({
  href,
  title,
  excerpt,
  dateLabel,
  isoDate,
  readingLabel,
  tags,
}: {
  href: string;
  title: string;
  excerpt: string;
  dateLabel: string;
  isoDate: string;
  readingLabel: string;
  tags?: string[];
}) {
  return (
    <article className="group border-b border-border pb-8 last:border-b-0 last:pb-0">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-widest text-muted">
        <time dateTime={isoDate}>{dateLabel}</time>
        <span aria-hidden>·</span>
        <span>{readingLabel}</span>
      </div>
      <h2 className="mt-3 text-xl font-semibold tracking-tight">
        <Link
          href={href}
          className="decoration-border underline-offset-4 group-hover:underline"
        >
          {title}
        </Link>
      </h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-muted">{excerpt}</p>
      {tags && tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      )}
    </article>
  );
}
