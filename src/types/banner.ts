import type { LocalizedText } from "./localization";

export type BannerPlacement =
  | "editorial-row"
  | "mega-menu"
  | "home-section"
  | "collection-hero";

export interface Banner {
  id: string;
  placement: BannerPlacement;
  image: string;
  /** Optional text overlay (Arabic-first copy). */
  title?: LocalizedText;
  subtitle?: LocalizedText;
  cta?: LocalizedText;
  href?: string;
  accent?: string;
}
