import type { LocalizedText } from "./localization";

export interface Testimonial {
  id: string;
  author: LocalizedText;
  location: LocalizedText;
  rating: number;
  comment: LocalizedText;
  /** Demonstration content — never presented as real customer reviews. */
  isDemo: true;
}
