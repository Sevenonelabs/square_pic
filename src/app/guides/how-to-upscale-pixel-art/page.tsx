import { WorkedExample } from "@/components/guides/worked-example";
import Link from "next/link";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-upscale-pixel-art";
const TITLE = "How to Upscale Pixel Art Without Blur (Integer Scaling Guide)";
const DESCRIPTION = "Upscale pixel art, 8-bit sprites, and Minecraft textures without blur using nearest-neighbor integer scaling for Unity, Godot, and the web.";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";
const codeBlock = "bg-black/50 border border-[var(--border)] rounded-xl p-3.5 font-mono text-xs text-[var(--text-secondary)] overflow-x-auto my-3";

export const metadata = pageMetadata({
  title: "How to Upscale Pixel Art Without Blur",
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-home.png",
  article: true,
  publishedTime: "2026-11-28", modifiedTime: "2026-12-24",
});

export default function UpscalePixelArtGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Upscale Pixel Art", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-home.png`}
        datePublished="2026-11-28"
        dateModified="2026-12-24"
        authorName="SevenOneLabs"
        authorUrl={`${SITE_URL}/author/sevenonelabs`}
      />
      <article className="max-w-[680px] w-full mx-auto px-4 py-8 text-base text-[var(--text-tertiary)] leading-relaxed">
        <Link href="/guides" className={`inline-flex min-h-11 items-center ${link}`}>
          &larr; All guides
        </Link>
        <h1 className="text-[1.8rem] font-extrabold text-[var(--text-primary)] tracking-tight mt-4 mb-3">
          {TITLE}
        </h1>
        <p className="mb-6">
          Published November 28, 2026 · Updated December 24, 2026 · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link>
        </p>

        <p className="mb-6">
          Whether you are developing an indie 2D retro game in Unity or Godot, designing custom Minecraft textures, or converting classic 16×16 sprites into high-resolution avatars, enlarging pixel art with traditional photo tools creates an unpleasant blurry smudge.
        </p>
        <p className="mb-6">
          In this guide, you will learn why standard upscalers fail on pixel art, what <strong>nearest-neighbor point sampling</strong> does under the hood, and how to scale your sprites by 2x, 4x, 8x, or 16x while keeping razor-sharp pixel edges.
        </p>

        <TableOfContents
          items={[
            { id: "why-photo-upscalers-fail", label: "Why Photo Upscalers Ruin Pixel Art", level: 2 },
            { id: "nearest-neighbor-magic", label: "The Solution: Nearest-Neighbor Point Sampling", level: 2 },
            { id: "integer-scaling-rule", label: "The Golden Rule of Integer Scaling", level: 2 },
            { id: "game-engine-import", label: "Preparing Sprites for Unity, Godot & Web", level: 2 },
            { id: "palette-inspection", label: "Inspecting Sprite Palettes & Asset Packs", level: 2 },
            { id: "step-by-step-upscale", label: "How to Upscale Pixel Art Free with SquarePic", level: 2 },
            { id: "common-mistakes", label: "Common mistakes when scaling sprites", level: 2 },
            { id: "sharing-and-print", label: "Using upscaled sprites on the web and in print", level: 2 },
          ]}
        />

        <h2 id="why-photo-upscalers-fail" className={heading}>Why Photo Upscalers Ruin Pixel Art</h2>
        <p className="mb-4">
          Most image editing applications default to <strong>bilinear</strong> or <strong>bicubic interpolation</strong>. In real-world camera photos, these algorithms calculate weighted averages between neighboring pixels to smooth out harsh transitions.
        </p>
        <p className="mb-4">
          However, pixel art relies on strict mathematical contrasts. When a bicubic algorithm blends a black 1px outline with a bright neon green tunic, it introduces muddy intermediate gray and olive tones. The crisp retro silhouette melts into a blurry halo.
        </p>

        <h2 id="nearest-neighbor-magic" className={heading}>The Solution: Nearest-Neighbor Point Sampling</h2>
        <p className="mb-4">
          Nearest-neighbor scaling duplicates the exact color of the original pixel without calculating any color averages. Instead of interpolating, it turns each 1×1 pixel block into an exact 2×2, 4×4, 8×8, or 16×16 square block.
        </p>
        <p className="mb-4">
          In web programming, this is achieved by setting `imageSmoothingEnabled = false` on an HTML5 canvas, and applying `image-rendering: pixelated;` in CSS.
        </p>

        <h2 id="integer-scaling-rule" className={heading}>The Golden Rule of Integer Scaling</h2>
        <p className="mb-4">
          To prevent uneven pixel shimmer (where some pixel columns are 3 pixels wide while others are 4 pixels wide), always scale pixel art by <strong>whole integer multiples</strong>:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>2x Scale:</strong> 16×16 px becomes 32×32 px (subtle magnification)</li>
          <li><strong>4x Scale:</strong> 16×16 px becomes 64×64 px (standard retro icon)</li>
          <li><strong>8x Scale:</strong> 32×32 px becomes 256×256 px (crisp high-DPI web avatar)</li>
          <li><strong>16x Scale:</strong> 32×32 px becomes 512×512 px (hero art & poster asset)</li>
        </ul>

        <h2 id="game-engine-import" className={heading}>Preparing Sprites for Unity, Godot & Web</h2>
        <p className="mb-4">
          When importing pixel art spritesheets into game engines, verify these project settings:
        </p>
        <div className="space-y-4 my-4">
          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">🎮 Unity Settings</h3>
            <div className={codeBlock}>
              Texture Type: Sprite (2D and UI)<br />
              Filter Mode: Point (no filter)<br />
              Compression: None
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">🚀 Godot 4 Settings</h3>
            <div className={codeBlock}>
              FileSystem &gt; Select Texture &gt; Import Tab<br />
              Texture Filter: Nearest<br />
              Compress &gt; Mode: Lossless
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">🌐 CSS Image Rendering</h3>
            <div className={codeBlock}>
              img.sprite &#123;<br />
              &nbsp;&nbsp;image-rendering: pixelated;<br />
              &nbsp;&nbsp;image-rendering: crisp-edges;<br />
              &#125;
            </div>
          </div>
        </div>

        <h2 id="palette-inspection" className={heading}>Inspecting Sprite Palettes & Asset Packs</h2>
        <p className="mb-4">
          Pixel art masters work with restricted color palettes (e.g., Pico-8 16 colors, Game Boy 4 shades, or NES 54 colors). When upscaling sprites for game production, use SquarePic&apos;s <strong>Palette Inspector</strong> to verify color counts and copy exact hex codes.
        </p>
        <p className="mb-4">
          Furthermore, using the <em>Asset Pack (ZIP)</em> button exports your sprite in 1x, 2x, 4x, 8x, and 16x sizes simultaneously, saving hours of manual asset prep.
        </p>

        <h2 id="step-by-step-upscale" className={heading}>How to Upscale Pixel Art Free with SquarePic</h2>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>Open the free <Link href="/pixel-art-upscaler" className={link}>Pixel Art & Sprite Upscaler</Link>.</li>
          <li>Upload your PNG, WebP, or GIF sprite (or click <em>Try With Sample Sprite</em>).</li>
          <li>Select your target magnification preset (2x, 4x, 8x, or 16x).</li>
          <li>Use the split-screen comparison slider to verify that no pixel blur has occurred.</li>
          <li>Click <em>Download Upscaled Sprite</em> or export an <em>Asset Pack (ZIP)</em> preserving full alpha transparency.</li>
        </ol>

        <h2 id="common-mistakes" className={heading}>Common mistakes when scaling sprites</h2>
        <p className="mb-4">
          The most frequent mistake is scaling by a non-integer factor such as 1.5x or 2.5x. Nearest-neighbor sampling can only repeat whole pixels evenly when the multiplier is an integer; fractional scaling forces some source pixels to occupy one more output pixel than their neighbors, creating uneven stripe widths and shimmering edges. If you need a final size that is not an integer multiple, export at a larger integer scale and let the destination display it at the smaller size with pixelated rendering, or choose a different canvas where the math works cleanly.
        </p>
        <p className="mb-4">
          Another trap is saving a sprite as lossy JPEG. JPEG compression introduces ringing and color smearing around sharp pixel boundaries, which defeats the purpose of nearest-neighbor scaling. Use PNG or lossless WebP for sprites, especially when transparency is present. WebP can keep alpha transparency too, but some game pipelines and older tools still prefer PNG. Check what your engine or store accepts before batch-exporting.
        </p>
        <p className="mb-4">
          Avoid running an AI upscaler or a photo sharpener over pixel art. Those tools try to infer continuous edges and will round off intentional stair steps, blur dithering patterns and alter the palette. Rotation is another operation to keep separate: rotating a sprite by a non-right angle requires resampling and breaks the pixel grid. If a rotated animation is needed, draw or render it at the target game resolution and use point filtering in the engine.
        </p>

        <h2 id="sharing-and-print" className={heading}>Using upscaled sprites on the web and in print</h2>
        <p className="mb-4">
          For web pages, a small 32x32 or 64x64 source sprite upscaled to 256x256 or 512x512 is useful for avatars, store icons and press kits. Pair the image with CSS that preserves crisp edges, and supply a normal 1x or 2x file for the actual display density so the browser does not use blurry automatic scaling. A 512x512 PNG is also convenient for social profiles, where the platform may downscale it or crop it into a circle, so keep important details near the center and preserve a transparent margin.
        </p>
        <p className="mb-4">
          For print or merchandise, think in physical size as well as pixels. A 16x16 sprite at 16x scale is 256 pixels wide; printed at 300 DPI that is less than an inch across. A larger export or a vector redraw may be needed for a poster. Upscaling keeps the retro look, but a print shop may ask for a specific DPI tag. Set density separately with the <Link href="/guides/how-to-convert-image-to-300-dpi" className={link}>300 DPI guide</Link> after exporting the sprite at its final size.
        </p>
        <p className="mb-4">
          Keep a clean master copy of each sprite at its native resolution and store exports in obvious folders such as 2x, 4x, 8x and 16x. When a project changes palette or silhouette, edit the master and re-export the pack rather than editing the enlarged copy. That workflow keeps pixel boundaries consistent and makes future updates much faster. If you need to turn a simple monochrome sprite or icon into smooth scalable curves instead, see the <Link href="/guides/how-to-vectorize-image-to-svg" className={link}>SVG vectorization guide</Link>; that is a different process from preserving a pixel grid.
        </p>

        <WorkedExample tool="pixel-art-upscaler" tutorial />
        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
