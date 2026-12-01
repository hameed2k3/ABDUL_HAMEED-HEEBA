export type IntroVariant = "tall" | "portrait" | "wide";
export type IntroViewport = {
  width: number;
  height: number;
  variant: IntroVariant;
};
export const introMedia = {
  tall: {
    src: "/assets/media/rich-intro-tall-v1.mp4",
    poster: "/assets/images/rich-intro-tall-v1.webp",
    width: 1080,
    height: 2340,
  },
  portrait: {
    src: "/assets/media/rich-intro-portrait-v1.mp4",
    poster: "/assets/images/rich-intro-portrait-v1.webp",
    width: 1080,
    height: 1920,
  },
  wide: {
    src: "/assets/media/rich-intro-wide-v1.mp4",
    poster: "/assets/images/rich-intro-wide-v1.webp",
    width: 1920,
    height: 1080,
  },
} as const;
export function selectIntroVariant(
  width: number,
  height: number,
): IntroVariant {
  return width >= height ? "wide" : height / width > 1.95 ? "tall" : "portrait";
}
