import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { DeferredGoogleAnalytics } from "@/components/layout/deferred-google-analytics";
import { PostExportAd } from "@/components/ads/post-export-ad";
import { AdConsentBanner } from "@/components/ads/ad-consent-banner";
import { AdSenseLoader } from "@/components/ads/adsense-loader";
import { OrgSchema } from "@/components/schema-scripts";
import { SITE_URL } from "@/lib/constants";
import { getAdPublisher, getAdSettings } from "@/lib/adsense";
import { pageMetadata } from "@/lib/seo";

const HOME_TITLE = "Make a Square Image Without Cropping";

const themeInitScript = `(function(){try{var key='squarepic-theme';var mode=localStorage.getItem(key)||'system';var dark=mode==='dark'||(mode==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.mode=dark?'dark':'light';var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute('content',dark?'#0b0e17':'#ffffff');}catch(e){document.documentElement.dataset.mode='light';}})();`;

const sidebarInitScript = `(function(){try{if(localStorage.getItem('squarepic-sidebar-hidden')==='hidden')document.documentElement.dataset.sidebar='hidden';}catch(e){}})();`;

export const metadata: Metadata = {
  ...pageMetadata({
    title: HOME_TITLE,
    description: "Make any image square online with blur or a solid background. Keep the full photo without cropping, or crop to fill. Free PNG, JPG and WebP downloads.",
    path: "/",
  }),
  title: {
    default: `${HOME_TITLE} | SquarePic`,
    template: "%s | SquarePic",
  },
  icons: {
    icon: [
      { url: "/images/favicon.svg", type: "image/svg+xml" },
      { url: "/images/logo-48.png", sizes: "48x48", type: "image/png" },
      { url: "/images/logo-256.png", sizes: "256x256", type: "image/png" },
    ],
    apple: [{ url: "/images/logo-256.png", sizes: "256x256" }],
  },
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "google-adsense-account": getAdPublisher(),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const ads = getAdSettings();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#ffffff" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: sidebarInitScript }} />
      </head>
      <body className="min-h-dvh">
        <DeferredGoogleAnalytics />
        <Script id="ga-config" strategy="afterInteractive" dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-9TTBK0ZDM5',{allow_google_signals:false,allow_ad_personalization_signals:false});`,
        }} />
        <OrgSchema />
        <a href="#main-content" className="skip-link">Skip to image tools and content</a>
        <Navbar />
        <div className="app-main">
          <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col min-w-0">
            {children}
            {ads ? <PostExportAd settings={{ publisher: ads.publisher, slot: ads.exportSlot }} /> : null}
          </main>
          <Footer />
        </div>
        {ads ? <AdSenseLoader publisher={ads.publisher} /> : null}
        {ads ? <AdConsentBanner /> : null}
        {process.env.VERCEL === "1" && <Analytics />}
        {process.env.VERCEL === "1" && <SpeedInsights />}
      </body>
    </html>
  );
}

