import { GuideAd } from "@/components/guides/guide-ad";
import { GUIDES } from "@/data/guides";
import { getGuideAdSettings } from "@/lib/adsense";

export default function GuidesLayout({ children }: { children: React.ReactNode }) {
  const settings = getGuideAdSettings();
  return (
    <div className="guide-pages w-full min-w-0">
      {children}
      {settings && <GuideAd paths={GUIDES.map((guide) => guide.path)} settings={settings} />}
    </div>
  );
}
