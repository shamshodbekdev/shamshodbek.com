import type { Block, Locale } from "@/content/types";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function readingTime(blocks: Block[], locale: Locale): number {
  let words = 0;

  for (const block of blocks) {
    if (block.type === "paragraph" || block.type === "heading" || block.type === "quote") {
      words += countWords(block.text);
    } else if (block.type === "list") {
      for (const item of block.items) {
        words += countWords(item);
      }
    }
  }

  const wordsPerMinute = locale === "uz" ? 160 : 200;
  return Math.max(1, Math.round(words / wordsPerMinute));
}
