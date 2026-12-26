import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  "title": "Image Size Calculator: Aspect Ratio and Resizing",
  "description": "Enter width and height in pixels to calculate aspect ratio and megapixels. Set a new width to find the matching height without stretching your photo.",
  "path": "/image-size-calculator",
  "image": "/og/og-social-media-image-sizes.png"
});

export default function ImageSizeCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
