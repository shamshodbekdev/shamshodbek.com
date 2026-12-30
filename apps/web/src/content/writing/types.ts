import type { Block, Localized } from "../types";

export type Article = {
  slug: string;
  date: string;
  title: Localized<string>;
  excerpt: Localized<string>;
  tags: Localized<string[]>;
  body: Localized<Block[]>;
};
