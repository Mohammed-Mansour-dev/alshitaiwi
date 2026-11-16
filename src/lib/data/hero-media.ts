/**
 * Hero media configuration.
 *
 * `/videos/hero.mp4` is an optional placeholder campaign video. When the
 * file is missing or fails to load, the hero falls back to its poster image
 * with a slow cinematic zoom — the design stays beautiful either way.
 * Both files should be replaced with official brand assets.
 */
export const HERO_MEDIA = {
  videoSrc: "/videos/hero.mp4",
  posterSrc: "/images/banners/hero-poster.jpg",
  isPlaceholder: true,
} as const;
