import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Image Size Calculator: Aspect Ratio & DPI",
  description:
    "Calculate image aspect ratio, megapixels, proportional width or height, and 300 PPI print size in inches or cm. Browse presets for 13 social platforms.",
  path: "/image-size-calculator",
  image: "/og/og-social-media-image-sizes.png",
});

export default function ImageSizeCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
