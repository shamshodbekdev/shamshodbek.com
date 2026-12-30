export type Locale = "en" | "uz";

export type Localized<T> = {
  en: T;
  uz: T;
};

export type Block =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean };

export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}
