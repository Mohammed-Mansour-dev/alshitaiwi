import type { LocalizedText } from "./localization";

export interface Branch {
  id: string;
  slug: string;
  name: LocalizedText;
  city: LocalizedText;
  address: LocalizedText;
  phone: string;
  hours: LocalizedText;
  /** Google Maps search URL for the branch/city. */
  mapUrl: string;
  image?: string;
  accent?: string;
  /** All branch details are placeholders until the business confirms them. */
  isPlaceholder: true | false;
}
