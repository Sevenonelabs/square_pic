import { OutputExample } from "@/components/guides/output-example";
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

const PIXEL_KNIGHT_FILES = [
  { src: "/examples/guides/pixel-knight-1x.png", label: "Original sprite (1×)", width: 24, height: 24, size: "0.5 KiB", alt: "Original 24 by 24 pixel-art knight sprite with sword and shield" },
  { src: "/examples/guides/pixel-knight-bilinear-8x.png", label: "Smooth / Bilinear 8×", width: 192, height: 192, size: "28.4 KiB", alt: "Same knight sprite blurred and smudged by standard smooth interpolation at 8x" },
  { src: "/examples/guides/pixel-knight-nearest-8x.png", label: "Nearest-neighbor 8×", width: 192, height: 192, size: "1.9 KiB", alt: "Same knight sprite scaled 8x cleanly with nearest-neighbor point sampling" },
];

export const metadata = pageMetadata({
  title: "How to Upscale Pixel Art Without Blur",
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-home.png",
  article: true,
  publishedTime: "2026-11-28", modifiedTime: "2026-12-26",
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
        dateModified="2026-12-26"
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
          Published November 28, 2026 · Updated December 26, 2026 · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link>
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
        <OutputExample files={PIXEL_KNIGHT_FILES} showTransparency>
          SquarePic&apos;s built-in 24 × 24 Knight sprite scaled to 192 × 192 px. Smooth interpolation balloons the PNG to <strong>28.4 KiB</strong> of blended smudges, while nearest-neighbor keeps every pixel razor sharp at just <strong>1.9 KiB</strong>. The checkerboard shows transparency.{" "}
          <Link href="/pixel-art-upscaler" className={link}>Try this sprite in the Pixel Art Upscaler</Link>.
        </OutputExample>

        <h2 id="nearest-neighbor-magic" className={heading}>The Solution: Nearest-Neighbor Point Sampling</h2>
        <p className="mb-4">
          Nearest-neighbor scaling duplicates the exact color of the original pixel without calculating any color averages. Instead of interpolating, it turns each 1×1 pixel block into an exact 2×2, 4×4, 8×8, or 16×16 square block.
        </p>
        <p className="mb-4">
          In web programming, nearest-neighbor rendering uses <code>imageSmoothingEnabled = false</code> on an HTML5 canvas and <code>image-rendering: pixelated;</code> in CSS.
        </p>

        <h2 id="integer-scaling-rule" className={heading}>The rule of integer scaling</h2>
        <p className="mb-4">
          To prevent uneven pixel shimmer (where some columns are 3 pixels wide and others are 4), always scale pixel art by whole integer multiples:
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">Output dimensions for common sprite sizes</caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Scale</th>
                <th scope="col" className="py-2 pr-3">From 16 × 16</th>
                <th scope="col" className="py-2 pr-3">From 32 × 32</th>
                <th scope="col" className="py-2">Common use</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["2×", "32 × 32 px", "64 × 64 px", "Subtle preview scaling"],
                ["4×", "64 × 64 px", "128 × 128 px", "Retro UI icon or tile"],
                ["8×", "128 × 128 px", "256 × 256 px", "High-DPI avatar or store card"],
                ["16×", "256 × 256 px", "512 × 512 px", "Hero sprite or social profile"],
              ].map(([scale, s16, s32, use]) => (
                <tr key={scale} className="border-b border-[var(--border-subtle)]">
                  <th scope="row" className="py-2 pr-3 font-semibold text-[var(--text-primary)]">{scale}</th>
                  <td className="py-2 pr-3">{s16}</td>
                  <td className="py-2 pr-3">{s32}</td>
                  <td className="py-2">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="game-engine-import" className={heading}>Preparing Sprites for Unity, Godot & Web</h2>
        <p className="mb-4">
          When importing pixel art spritesheets into game engines, verify these project settings:
        </p>
        <div className="space-y-4 my-4">
          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">Unity settings</h3>
            <div className={codeBlock}>
              Texture Type: Sprite (2D and UI)<br />
              Filter Mode: Point (no filter)<br />
              Compression: None
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">Godot 4 settings</h3>
            <div className={codeBlock}>
              FileSystem &gt; Select Texture &gt; Import Tab<br />
              Texture Filter: Nearest<br />
              Compress &gt; Mode: Lossless
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">CSS image rendering</h3>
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

        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
