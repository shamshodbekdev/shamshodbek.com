import type { Block } from "@/content/types";

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="font-serif text-[1.125rem] leading-[1.8] text-foreground/90">
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p key={index} className="mt-6 first:mt-0">
              {block.text}
            </p>
          );
        }

        if (block.type === "heading") {
          if (block.level === 2) {
            return (
              <h2
                key={index}
                className="mt-12 mb-2 font-sans text-2xl font-semibold tracking-tight first:mt-0"
              >
                {block.text}
              </h2>
            );
          }

          return (
            <h3
              key={index}
              className="mt-8 mb-2 font-sans text-xl font-semibold tracking-tight"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="mt-8 border-l-2 border-accent pl-4 italic text-muted"
            >
              {block.text}
            </blockquote>
          );
        }

        const ListTag = block.ordered ? "ol" : "ul";

        return (
          <ListTag
            key={index}
            className={`mt-6 space-y-2 pl-5 ${block.ordered ? "list-decimal" : "list-disc"}`}
          >
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ListTag>
        );
      })}
    </div>
  );
}
