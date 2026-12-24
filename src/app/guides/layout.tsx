import { GuideInArticleAds } from "@/components/ads/guide-in-article-ads";
import { GuideRailAd } from "@/components/ads/guide-rail-ad";
import { GUIDES } from "@/data/guides";
import { getAdSettings } from "@/lib/adsense";

export default function GuidesLayout({ children }: { children: React.ReactNode }) {
  const settings = getAdSettings();
  const paths = GUIDES.map((guide) => guide.path);
  return (
    <div className="guide-pages flex w-full min-w-0 flex-1 justify-center">
      <div className="flex w-full max-w-[1140px] gap-10 px-4">
        <div className="min-w-0 flex-1">{children}</div>
        {settings && (
          <GuideRailAd paths={paths} settings={{ publisher: settings.publisher, slot: settings.railSlot }} />
        )}
      </div>
      {settings && (
        <GuideInArticleAds paths={paths} settings={{ publisher: settings.publisher, slot: settings.guideSlot }} />
      )}
    </div>
  );
}
