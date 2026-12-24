export type AdSettings = {
  publisher: string;
  guideSlot: string;
  homeSlot: string;
  exportSlot: string;
  railSlot: string;
};

/**
 * AdSense settings are off by default. Ads render only when a valid
 * `ADSENSE_PUBLISHER_ID` (`ca-pub-…`) and `ADSENSE_GUIDE_SLOT_ID` are set.
 * The homepage slot falls back to the guide slot unless `ADSENSE_HOME_SLOT_ID`
 * is provided separately for cleaner reporting, as do the post-export
 * (`ADSENSE_EXPORT_SLOT_ID`) and guide rail (`ADSENSE_RAIL_SLOT_ID`) slots.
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
