import { Badge } from "./Badge";

export function ProjectCard({
  title,
  summary,
  tech,
  links,
  liveLabel,
  sourceLabel,
}: {
  title: string;
  summary: string;
  tech: string[];
  links?: { live?: string; repo?: string };
  liveLabel: string;
  sourceLabel: string;
}) {
  const hasLinks = Boolean(links?.live || links?.repo);

  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent/40">
      <h3 className="text-lg font-medium tracking-tight">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{summary}</p>

      {tech.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tech.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      )}

      {hasLinks && (
        <div className="mt-5 flex flex-wrap gap-4 border-t border-border pt-4 text-xs font-medium">
          {links?.live && (
            <a
              href={links.live}
              target="_blank"
              rel="noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              {liveLabel} ↗
            </a>
          )}
          {links?.repo && (
            <a
              href={links.repo}
              target="_blank"
              rel="noreferrer"
              className="text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              {sourceLabel} ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}
