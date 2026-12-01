import type { Metadata } from "next";
import { SITE_URL } from "./constants";

type PageMetadata = {
  title: string;
  appendBrand?: boolean;
  description: string;
  path: string;
  image?: string;
  article?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
};

// Next replaces nested metadata objects rather than merging their fields.
// Give each page complete social metadata so root images are never lost.
export function pageMetadata({
  title,
  appendBrand = true,
  description,
  path,
  image = "/og/og-home.png",
  article = false,
  publishedTime,
  modifiedTime,
}: PageMetadata): Metadata {
  const socialTitle = appendBrand ? `${title} | SquarePic` : title;
  const url = path === "/" ? new URL(SITE_URL).origin : new URL(path, SITE_URL).href;
  return {
    title: appendBrand ? title : { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: "SquarePic",
      locale: "en_US",
      type: article ? "article" : "website",
      ...(article && publishedTime ? { publishedTime } : {}),
      ...(article && modifiedTime ? { modifiedTime } : {}),
      images: [{ url: image, width: 1200, height: 630, alt: socialTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: image, alt: socialTitle }],
    },
  };
}
