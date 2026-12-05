export function getGuideAdSettings() {
  const publisher = process.env.ADSENSE_PUBLISHER_ID?.trim();
  const slot = process.env.ADSENSE_GUIDE_SLOT_ID?.trim();

  if (!publisher || !/^ca-pub-\d{16}$/.test(publisher) || !slot || !/^\d+$/.test(slot)) return null;
  return { publisher, slot };
}
