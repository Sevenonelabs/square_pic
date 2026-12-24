export type AdSettings = {
  publisher: string;
  guideSlot: string;
  homeSlot: string;
  exportSlot: string;
  railSlot: string;
};

/**
 * The site's registered AdSense account, also published in /ads.txt.
 * Used for the `google-adsense-account` verification meta tag and to allow
 * Google's ad hosts in the CSP even before ad slot IDs are configured.
 */
export const ADSENSE_PUBLISHER_FALLBACK = "ca-pub-8781276406532259";

export function getAdPublisher(): string {
  const configured = process.env.ADSENSE_PUBLISHER_ID?.trim();
  if (configured && /^ca-pub-\d{16}$/.test(configured)) return configured;
  return ADSENSE_PUBLISHER_FALLBACK;
}

/**
 * AdSense settings are off by default. Ad units render only when a valid
 * publisher ID and `ADSENSE_GUIDE_SLOT_ID` are set. The homepage slot falls
 * back to the guide slot unless `ADSENSE_HOME_SLOT_ID` is provided separately
 * for cleaner reporting, as do the post-export (`ADSENSE_EXPORT_SLOT_ID`) and
 * guide rail (`ADSENSE_RAIL_SLOT_ID`) slots.
 */
export function getAdSettings(): AdSettings | null {
  const publisher = process.env.ADSENSE_PUBLISHER_ID?.trim();
  const guideSlot = process.env.ADSENSE_GUIDE_SLOT_ID?.trim();
  const homeSlot = process.env.ADSENSE_HOME_SLOT_ID?.trim() || guideSlot;
  const exportSlot = process.env.ADSENSE_EXPORT_SLOT_ID?.trim() || guideSlot;
  const railSlot = process.env.ADSENSE_RAIL_SLOT_ID?.trim() || guideSlot;

  if (!publisher || !/^ca-pub-\d{16}$/.test(publisher)) return null;
  if (!guideSlot || !/^\d+$/.test(guideSlot)) return null;
  if (!homeSlot || !/^\d+$/.test(homeSlot)) return null;
  if (!exportSlot || !/^\d+$/.test(exportSlot)) return null;
  if (!railSlot || !/^\d+$/.test(railSlot)) return null;

  return { publisher, guideSlot, homeSlot, exportSlot, railSlot };
}
