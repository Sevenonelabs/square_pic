import { ResizeExample } from "@/components/guides/worked-example";
import { ResizeTool } from "../resize-tool";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, BookOpenTextIcon, CalculatorIcon, QuestionIcon } from "@phosphor-icons/react/dist/ssr";
import { PlatformIcon } from "@/components/platform-icon";
import presets from "@/data/social-presets.json";
import reference from "@/data/social-image-reference.json";
import { pageMetadata } from "@/lib/seo";
import { PLATFORM_SEO } from "@/data/platform-seo";
import { SITE_URL } from "@/lib/constants";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";

type Props = { params: Promise<{ platform: string }> };

const SLUG_MAP: Record<string, string> = {
  instagram: "instagram",
  facebook: "facebook",
  "x-twitter": "twitter",
  linkedin: "linkedin",
  tiktok: "tiktok",
  youtube: "youtube",
  pinterest: "pinterest",
  snapchat: "snapchat",
  whatsapp: "whatsapp",
  twitch: "twitch",
  reddit: "reddit",
  telegram: "telegram",
  discord: "discord",
};

type PresetType = { w: number; h: number; aspect: string; label: string };

const TIPS: Record<string, string> = {
  "instagram-profile": "Centering the subject in the square crop matters more than background detail.",
  "instagram-landscape": "Great for showing wide scenes like landscapes, cityscapes, and group shots.",
  "instagram-portrait": "A taller 4:5 preset. Check the feed and grid previews separately.",
  "instagram-square": "The classic Instagram format. Works well for all content types.",
  "instagram-stories": "Keep text away from account controls, captions, and stickers. Check the current Story or Reel preview.",
  "facebook-cover": "Keep the title clear of the profile photo and check the crop on a phone.",
  "facebook-profile": "Use a recognizable headshot or brand logo. The 320x320 crop is circular on profiles.",
  "facebook-landscape": "For a 1200 × 630 link image, enter custom dimensions instead of using this feed preset.",
  "youtube-thumbnail": "Check the title at a small preview size. Use custom dimensions for a larger 16:9 version.",
  "youtube-cover": "This is a display reference. Use Channel Art for the full banner upload.",
  "youtube-channelArt": "Keep channel names and logos near the center and check each device preview.",
  "youtube-profile": "The 800 px square is a working canvas. Check the image at a small display size.",
  "pinterest-pinStandard": "Place the product and headline inside the 2:3 frame and check readability at phone width.",
  "pinterest-profile": "Profile images appear in search results. Make them instantly recognizable.",
  "linkedin-cover": "Use the 1512 × 256 company Page cover preset. Keep key content central and check the mobile preview.",
  "linkedin-profile": "Keep the face or logo centered and leave room for a circular preview.",
  "linkedin-square": "A 1:1 post preset. Check that small text remains legible in the feed preview.",
  "reddit-banner": "Use a shallow strip of artwork and check how much width is visible on a phone.",
  "twitch-panel": "A 320-pixel-wide working canvas for an information panel. The 160-pixel height is our preset, not a required height.",
  "twitch-banner": "Profile banner artwork at the top of the channel page. Check how the header scales at different window widths.",
  "twitch-offlineBanner": "A separate still image for the video player when the channel is offline. This 1920 × 1080 canvas is a working preset.",
  "twitter-cover": "X recommends 1500 × 500 px for the profile banner. Keep text away from the edges and check the uploaded preview.",
  "twitter-profile": "Keep your face or logo centered in the square so it fits the circular profile preview.",
  "twitter-landscape": "Use this 16:9 preset for a wide post image and check the preview in X before posting.",
  "tiktok-profile": "TikTok profile photos are circular. Use a clear headshot or brand icon.",
  "tiktok-portrait": "Use this 9:16 canvas for still cover art. Preview captions and controls in the app.",
  "whatsapp-profile": "WhatsApp profile pictures appear very small on chat lists. Use high contrast.",
  "snapchat-profile": "Snapchat Bitmoji or profile photos display as circular icons.",
  "telegram-profile": "Check the icon at chat-list size. Fine lettering can disappear.",
  "discord-serverIcon": "Server icons display as circular images. Use a memorable symbol or letter.",
  "discord-serverBanner": "The channel-list banner uses 16:9 and normally requires Boost Level 2. Animated banners require Level 3.",
  "discord-serverSplash": "The invite background uses 1920 × 1080 JPG or PNG at Boost Level 1. Upload it separately from the channel-list banner.",
};

// Worked examples use the editor's centered crop and working canvases.
const CROP_QUESTIONS: Record<keyof typeof presets, string> = {
  instagram: "Will a portrait headline survive a square crop?",
  facebook: "Which part of a link image fits inside a Page cover?",
  twitter: "Where should the subject sit in a wide X header?",
  linkedin: "Can I reuse a personal banner for a company Page?",
  tiktok: "How much of a square image fits inside a vertical post?",
  youtube: "Can a thumbnail double as channel art?",
  pinterest: "Should I crop or pad a square product shot for a Pin?",
  snapchat: "Where will a Story sticker land in a profile picture?",
  whatsapp: "How do I keep everyone in a group profile photo?",
  twitch: "Will my banner lettering fit inside a panel?",
  reddit: "How much of a post image survives a community banner crop?",
  telegram: "Will fine strokes survive the smaller channel preset?",
  discord: "Can one background work for server banners and invites?",
};

const EXAMPLES: Record<keyof typeof presets, string> = {
  instagram: "A 1080 × 1350 portrait loses 135 px at the top and bottom in a square crop. If a headline sits in that strip, use Solid at zero padding to keep it. The photo will occupy 864 × 1080 px inside the square.",
  facebook: "Try a 1200 × 630 link image as an 851 × 315 Page cover. A centered crop keeps about 444 of the original 630 rows. A title in the top 90 rows will disappear. Move it toward the center before checking the mobile preview.",
  twitter: "A 1500 × 500 header made from a 1500 × 1000 photo keeps only the middle 500 rows in Crop mode. Use that strip for the main subject and leave room at the lower left for the profile photo.",
  linkedin: "A 1584 × 396 personal banner is too tall for the 1512 × 256 company cover. Cropping it keeps about 268 original rows. Move contact details out of the top and bottom 64 rows, then preview the company Page.",
  tiktok: "A 1080 px square fills only 1080 of the 1920 vertical pixels in the portrait preset at zero padding. Blur fills 420 px above and below it. Crop instead removes about 236 px from each side of the source, which can cut off captions.",
  youtube: "A video thumbnail and channel art can both be 16:9. Enlarging a 1280 × 720 thumbnail to 2560 × 1440 doubles each edge but adds no detail. Use the original artwork for Channel Art and keep the channel name in the center for narrower displays.",
  pinterest: "For a 1000 × 1500 Pin made from a square product photo, fitting at zero padding leaves 250 px above and below. Crop removes one sixth of the original width from each side. Keep the padding if the handles or packaging reach the edges.",
  snapchat: "Turning a 1080 × 1920 Story into a square profile photo keeps the middle 1080 rows in Crop mode. A sticker near the bottom will disappear. Use a clean copy of the photo and check the face at avatar size.",
  whatsapp: "A 1200 × 800 group photo cropped to a square loses 200 px from each side. For a 500 × 500 profile picture, fit it at zero padding to retain a 500 × 333 photo instead. Check faces near the corners in the circular preview.",
  twitch: "A 1200 × 480 profile banner is wider than the 320 × 160 panel. Filling the panel trims 120 px from each end of that banner. Export a separate panel with fewer words and inspect the lettering at 320 px wide.",
  reddit: "The 4000 × 128 banner preset is a narrow strip. A centered crop from a 1200 × 675 post keeps just 38 source rows and enlarges them. Start with a wide background and keep the community name close to the vertical center.",
  telegram: "The 500 × 500 profile and 320 × 320 channel presets share the same shape. A 5 px stroke in the larger image becomes about 3 px on the smaller canvas. Check fine lines on the smaller export before using the same mark for both.",
  discord: "Server Banner and Server Splash are both 16:9. Starting with a 1920 × 1080 invite background lets you halve both dimensions for the channel list without cropping. Check each upload separately because the two settings control different surfaces.",
};

export async function generateStaticParams() {
  return Object.keys(presets).map((key) => ({
    platform: Object.entries(SLUG_MAP).find(([, v]) => v === key)?.[0] || key,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { platform } = await params;
  const key = SLUG_MAP[platform];
  if (!key || !presets[key as keyof typeof presets]) return {};
  const copy = PLATFORM_SEO[key];
  return pageMetadata({
    title: copy.title,
    description: copy.description,
    path: `/resize/${platform}`,
    image: "/og/og-social-media-image-sizes.png",
  });
}

export default async function PlatformPage({ params }: Props) {
  const { platform } = await params;
  const key = SLUG_MAP[platform];
  if (!key || !presets[key as keyof typeof presets]) notFound();

  const p = presets[key as keyof typeof presets];
  const types = Object.entries(p.types);
  const source = reference.platforms.find((entry) => entry.tool === platform);

  const siteUrl = SITE_URL;
  const pageUrl = `${siteUrl}/resize/${platform}`;


  const faqQuestions = [
    ...(key === "twitter" ? [{
      question: "What is the recommended Twitter profile picture size?",
      answer: "X recommends 400 × 400 pixels for a profile picture. Choose the Profile Picture preset in SquarePic, center your subject for the circular preview, then download a JPG or PNG.",
    }] : []),
    {
      question: CROP_QUESTIONS[key as keyof typeof presets],
      answer: EXAMPLES[key as keyof typeof presets],
    },
  ];

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: siteUrl }, { name: `${p.label} Image Sizes`, url: pageUrl }]} />
      <WebAppSchema name={`SquarePic - ${p.label} Image Sizes`} url={pageUrl} description={`Resize still images with ${p.label} presets, preview and download on this page.`} dateModified="2026-12-26" />
      <FAQPageSchema questions={faqQuestions} />
      <div id="resizer">
        <ResizeTool
          key={key}
          platform={key}
          title={PLATFORM_SEO[key].h1}
          description={PLATFORM_SEO[key].description}
        />
      </div>

      <div className="max-w-[920px] w-full mx-auto px-5 py-8">

      <ResizeExample platform={key} />
      {key === "discord" && (
        <section className="mb-8 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
          <h2 className="text-[1.2rem] font-extrabold text-[var(--text-primary)] mb-3">Choose a server banner or invite background</h2>
          <p>Use the Server Banner preset for a 960 × 540 channel-list image. Server Splash creates a 1920 × 1080 invite background.
            Both are 16:9. Use the <a href="#resizer" className="text-[var(--accent)] hover:underline">Discord editor above</a> to choose the matching preset.</p>
          <p className="mt-3">Fit with Solid or Blur at 100% zoom to retain the full photo, or use Crop to fill the frame.
            Export invite artwork as JPG or PNG. The server&apos;s Boost access and upload placement determine where it appears.</p>
          <p className="mt-3">Read the <Link href="/guides/discord-image-sizes-2027" className="text-[var(--accent)] hover:underline">Discord banner and missing-splash guide</Link> for current requirements and preview checks.</p>
        </section>
      )}

      {(key === "instagram" || key === "linkedin") && (
        <section className="mb-8 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
          <h2 className="text-[1.2rem] font-extrabold text-[var(--text-primary)] mb-3">{key === "linkedin" ? "What aspect ratio is 1200 × 627?" : "How to make a full photo fit an Instagram square"}</h2>
          {key === "linkedin" ? <>
            <p>A 1200 × 627 image is approximately 1.914:1, a landscape shape. Its exact reduced ratio is 400:209.
              LinkedIn&apos;s <a href="https://www.linkedin.com/help/linkedin/answer/a563309/image-specifications-for-your-linkedin-pages-and-career-pages" className="text-[var(--accent)] hover:underline">Pages image specifications</a> list this size for updates with a custom image.
              A 1200 × 628 image is a similar shape but has one extra row of pixels; use 1200 × 627 when matching this preset.</p>
            <p className="mt-3">For a square post, choose 1200 × 1200. The 1512 × 256 cover preset here is for a company Page, not a personal profile banner.
              See the <Link href="/guides/linkedin-image-sizes-2027" className="text-[var(--accent)] hover:underline">LinkedIn banner, profile, and post guide</Link> to distinguish the placements.</p>
          </> : <>
            <p>Choose the 1080 × 1080 square preset and use Blur or Solid to add background around a portrait or landscape photo.
              Keep Zoom at 100% so the full picture fits. Crop fills the frame by trimming the edges instead.</p>
            <p className="mt-3">Other editor presets include 1080 × 1350 portrait, 1080 × 566 landscape, and 1080 × 1920 Stories/Reels artwork.
              A square file and a profile-grid preview can have different visible areas. Review the destination&apos;s preview before posting.</p>
          </>}
          <p className="mt-3">Use the <a href="#resizer" className="text-[var(--accent)] hover:underline">{p.label} editor above</a> to select the preset, preview the fit or crop, and download.
            {key === "linkedin" && " Official Pages guidance checked October 8, 2026. The 1200 × 627 recommendation applies to Page posts with a URL and custom image."}</p>
          <p className="mt-3">Need to keep every edge? Follow our <Link href="/guides/make-image-square-without-cropping" className="text-[var(--accent)] hover:underline">guide to fitting a full photo in a square</Link>.
            For dimensions in another ratio, use the <Link href="/image-size-calculator" className="text-[var(--accent)] hover:underline">aspect ratio calculator</Link>.</p>
        </section>
      )}

      {key === "twitch" && (
        <section className="mb-8 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
          <h2 className="text-[1.2rem] font-extrabold text-[var(--text-primary)] mb-3">Choose the Twitch asset before resizing</h2>
          <p>The Profile Picture preset is a 300 × 300 working square. The Profile Banner preset is 1200 × 480,
            which Twitch recommends for the channel header. Video Player Banner uses our 1920 × 1080 working canvas
            for the image shown while the channel is offline. These are separate uploads.</p>
          <p className="mt-3">Panel uses a 320 × 160 canvas for information below the stream. The width is 320 pixels;
            160 is a practical preset height. Keep text readable at that width. Fit with Blur or Solid to retain the
            whole source, or use Crop to trim its edges.</p>
          <p className="mt-3">Official references reviewed October 8, 2026:
            {" "}<a href="https://help.twitch.tv/s/article/channel-page-setup?language=en_US" className="text-[var(--accent)] hover:underline">Twitch channel setup</a> and
            {" "}<a href="https://help.twitch.tv/s/article/how-to-edit-info-panels?language=en_US" className="text-[var(--accent)] hover:underline">panel editing</a>.
            Indexed versions disagree on panel height and byte limits, so confirm those in the current upload screen.</p>
        </section>
      )}

      <div className="flex items-center gap-2 mb-4">
        <PlatformIcon platform={key} size={20} className="shrink-0" />
        <h2 className="text-[1rem] font-extrabold text-[var(--text-primary)]">{p.label} editor presets</h2>
      </div>

      <div className="flex flex-col gap-3 mb-8">
        {types.map(([typeKey, type]: [string, PresetType]) => {
          const header = type.label;
          const tip = TIPS[`${key}-${typeKey}`];
          return (
            <div
              key={typeKey}
              className="flex items-start gap-4 p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg transition-all duration-300 hover:bg-[var(--hover)] hover:border-[var(--border)]"
            >
              {tip && <div className="w-[3px] shrink-0 self-stretch bg-[var(--accent)] opacity-40 rounded-full" />}
              <div className="flex-1 min-w-0">
                <h3 className="text-[0.875rem] font-bold text-[var(--text-primary)] mb-0.5">
                  {header}: <span style={{ color: "var(--accent)" }}>{type.w} x {type.h} px</span>
                </h3>
                <p className="text-base text-[var(--text-tertiary)] leading-relaxed">Aspect ratio: {type.aspect}</p>
                {tip && <p className="text-base text-[var(--text-tertiary)] mt-1.5 leading-relaxed">{tip}</p>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 mb-4">
        <QuestionIcon size={19} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <h2 className="text-[1rem] font-extrabold text-[var(--text-primary)]">Frequently Asked Questions</h2>
      </div>

      <div className="space-y-5 mb-8">
        {faqQuestions.map(({ question, answer }) => (
          <div className="faq-item" key={question}>
            <h3 className="mb-1 font-bold text-[var(--text-primary)]">{question}</h3>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">{answer}</p>
          </div>
        ))}
        {source && <section>
          <h3 className="mb-1 font-bold text-[var(--text-primary)]">What to check on {p.label}</h3>
          <p className="mb-2 text-base text-[var(--text-secondary)]">
            The editor uses working sizes. Check the{" "}
            <Link href={`/guides/social-media-image-sizes-2027#${source.id}`} className="text-[var(--accent)] underline">{p.label} reference table</Link>
            {" "}for documented dimensions and limits. Source review from October 9, 2026.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            {source.sources.map(({ label, url, status }) => <li key={url}>
              <a href={url} className="text-[var(--accent)] underline">{label}</a> · {status}
            </li>)}
          </ul>
        </section>}
      </div>

      <div className="flex items-center gap-2 mb-4">
        <BookOpenTextIcon size={19} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <h2 className="text-[1rem] font-extrabold text-[var(--text-primary)]">Related Resources</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
        {source?.guide && !["discord", "instagram", "linkedin"].includes(key) && (
          <Link href={`/guides/${source.guide}-2027`} className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] p-4 text-[var(--accent)] no-underline hover:bg-[var(--hover)]">
            <PlatformIcon platform={key} size={18} className="shrink-0" />
            <span>Compare {p.label} placements and calculate your crop</span>
          </Link>
        )}
        {key === "discord" && <Link href="/guides/discord-image-sizes-2027" className="flex items-center gap-2.5 border border-[var(--border)] rounded-xl p-4 text-[var(--accent)] no-underline hover:bg-[var(--hover)]">
          <PlatformIcon platform="discord" size={18} className="shrink-0" />
          <span>Discord server banner dimensions and invite splash troubleshooting</span>
        </Link>}
        {(key === "instagram" || key === "linkedin") && (
          <Link href={key === "instagram" ? "/guides/instagram-reels-stories-guide" : "/guides/linkedin-image-sizes-2027"}
            className="flex items-center gap-2.5 border border-[var(--border)] rounded-xl p-4 text-[var(--accent)] no-underline hover:bg-[var(--hover)]">
            <PlatformIcon platform={key} size={18} className="shrink-0" />
            <span>{key === "instagram" ? "Reels vs Stories: dimensions and text placement" : "LinkedIn banners, profiles, and posts: detailed guide"}</span>
          </Link>
        )}
        {key === "instagram" && <Link href="/guides/instagram-feed-sizes-2027" className="flex items-center gap-2.5 border border-[var(--border)] rounded-xl p-4 text-[var(--accent)] no-underline hover:bg-[var(--hover)]">
          <PlatformIcon platform="instagram" size={18} className="shrink-0" />
          <span>Instagram feed, portrait and profile image sizes</span>
        </Link>}
        <Link href="/guides/social-media-image-sizes-2027" className="group flex items-start gap-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4 no-underline transition-all duration-300 hover:bg-[var(--hover)] hover:border-[var(--border)] hover:-translate-y-0.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
            <BookOpenTextIcon size={17} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent)] transition-colors">
              {p.label} Image Sizes - Complete Guide
            </h3>
            <p className="text-base text-[var(--text-tertiary)] leading-relaxed m-0">
              Compare crop loss and padding for your photo across 13 platforms.
            </p>
          </div>
        </Link>
        <Link href="/image-size-calculator" className="group flex items-start gap-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4 no-underline transition-all duration-300 hover:bg-[var(--hover)] hover:border-[var(--border)] hover:-translate-y-0.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
            <CalculatorIcon size={17} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent)] transition-colors">
              Image Size Calculator
            </h3>
            <p className="text-base text-[var(--text-tertiary)] leading-relaxed m-0">
              Calculate aspect ratios, megapixels, and proportional resize dimensions from width and height.
            </p>
          </div>
        </Link>
      </div>

      <div className="text-center py-4">
        <a href="#resizer" className="inline-flex items-center gap-3 bg-[var(--primary)] text-[var(--primary-fg)] px-8 py-3.5 rounded-md text-base font-extrabold no-underline transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 shadow-[var(--shadow-sm)]">
          Resize Your {p.label} Image Free
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-black/15 transition-transform duration-300">
            <ArrowRightIcon size={14} weight="bold" aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
    </>
  );
}
