import Link from "next/link";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-upscale-pixel-art";
const TITLE = "How to Upscale Pixel Art Without Blur";
const DESCRIPTION = "Learn how to upscale retro pixel art, 8-bit game sprites, and Minecraft textures without blur. Nearest-neighbor integer scaling guide for Unity and Godot.";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[#e6edf5] mt-8 mb-3";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-home.png",
  article: true,
  publishedTime: "2026-11-28",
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
        dateModified="2026-11-28"
        authorName="SevenOneLabs"
        authorUrl={`${SITE_URL}/author/sevenonelabs`}
      />
      <article className="max-w-[680px] w-full mx-auto px-4 py-8 text-base text-[#8d9aaa] leading-relaxed">
        <Link href="/guides" className={`inline-flex min-h-11 items-center ${link}`}>
          &larr; All guides
        </Link>
        <h1 className="text-[1.8rem] font-extrabold text-[#e6edf5] tracking-tight mt-4 mb-3">
          {TITLE}
        </h1>
        <p className="mb-6">
          Published November 28, 2026 · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link>
        </p>

        <p className="mb-6">
          Whether you are developing an indie 2D retro game in Unity or Godot, designing Minecraft skin textures, or converting classic 16×16 sprites into high-resolution avatars, enlarging pixel art with traditional photo tools creates an unpleasant blurry smudge.
        </p>
        <p className="mb-6">
          In this guide, you will learn why normal upscalers fail on pixel art, what <strong>nearest-neighbor point sampling</strong> does, and how to scale your sprites by 2x, 4x, 8x, or 16x while keeping razor-sharp pixel edges.
        </p>

        <TableOfContents
          items={[
            { id: "why-photo-upscalers-fail", label: "Why Photo Upscalers Ruin Pixel Art", level: 2 },
            { id: "nearest-neighbor-magic", label: "The Solution: Nearest-Neighbor Point Sampling", level: 2 },
            { id: "integer-scaling-rule", label: "The Golden Rule of Integer Scaling", level: 2 },
            { id: "game-engine-import", label: "Preparing Sprites for Unity, Godot & Web", level: 2 },
            { id: "step-by-step-upscale", label: "How to Upscale Pixel Art Free with SquarePic", level: 2 },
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
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>Unity:</strong> In Texture Import Settings, change <em>Filter Mode</em> from <code>Bilinear</code> to <code>Point (no filter)</code>, and set <em>Compression</em> to <code>None</code>.</li>
          <li><strong>Godot:</strong> In the Texture Import tab, set <em>Filter</em> to <code>Nearest</code> (Texture2D Filter: Nearest).</li>
          <li><strong>CSS / Web:</strong> Add <code>image-rendering: pixelated;</code> and <code>image-rendering: crisp-edges;</code> to your image elements.</li>
        </ul>

        <h2 id="step-by-step-upscale" className={heading}>How to Upscale Pixel Art Free with SquarePic</h2>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>Open the free <Link href="/pixel-art-upscaler" className={link}>Pixel Art & Sprite Upscaler</Link>.</li>
          <li>Upload your PNG, WebP, or GIF sprite (or click <em>Try With Sample Sprite</em>).</li>
          <li>Select your target magnification preset (2x, 4x, 8x, or 16x).</li>
          <li>Use the split-screen comparison slider to verify that no pixel blur has occurred.</li>
          <li>Click <em>Download Upscaled Sprite</em> to export a crisp, lossless PNG preserving full alpha transparency.</li>
        </ol>

        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
