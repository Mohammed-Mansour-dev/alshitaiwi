import type { LocalizedText } from "./localization";

export interface Category {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  /** Optional accent used for gradient fallbacks if the image is missing. */
  accent?: string;
  /** Pseudo-categories (e.g. best-sellers) are driven by product flags. */
  isPseudo?: boolean;
  sortOrder: number;
}

export interface Collection {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  accent?: string;
  productIds: string[];
}
