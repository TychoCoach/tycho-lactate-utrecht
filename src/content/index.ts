import { nl } from "./nl";
import type { PageContent } from "./types";

export type Locale = "nl";

const dictionaries: Record<Locale, PageContent> = {
  nl,
};

export const defaultLocale: Locale = "nl";

/**
 * Single entry point for page copy.
 *
 * To add English: create `src/content/en.ts` exporting a `PageContent`, widen
 * `Locale` to `"nl" | "en"`, register it above, and route on the locale. Every
 * component already reads its strings from here.
 */
export function getContent(locale: Locale = defaultLocale): PageContent {
  return dictionaries[locale];
}

export type { PageContent, PriceOption } from "./types";
