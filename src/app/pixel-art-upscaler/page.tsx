import { WorkedExample } from "@/components/guides/worked-example";
import { pageMetadata } from "@/lib/seo";
import { PixelArtTool } from "@/components/pixel-art/pixel-art-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";

export const metadata = pageMetadata({
  title: "Pixel Art Upscaler Without Blur",
  description: "Upscale pixel art, retro sprites, and Minecraft textures without blur. Use nearest-neighbor scaling at 2x, 4x, 8x, or 16x and export an asset ZIP.",
  path: "/pixel-art-upscaler",
  image: "/og/og-home.png",
});

const heading = "text-[1.25rem] font-extrabold text-[var(--text-primary)] mt-10 mb-3";
const codeBlock = "bg-black/50 border border-[var(--border)] rounded-xl p-3.5 font-mono text-xs text-[var(--text-secondary)] overflow-x-auto my-3";

const questions = [
  {
    question: "Why do standard image upscalers blur pixel art and game sprites?",
    answer: "Standard upscalers (and typical photo editors) apply bilinear or bicubic filtering to blend adjacent pixels into smooth photographic gradients. For pixel art, retro sprites, and Minecraft textures, this blending erases deliberate block boundaries, producing muddy, smeared colors and blurry halos.",
  },
  {
    question: "What is nearest-neighbor scaling?",
    answer: "Nearest-neighbor scaling is a point-sampling algorithm that maps each output pixel to the single closest pixel in the original source graphic. Because it never computes color averages between adjacent pixels, every original pixel expands into a crisp, razor-sharp square with 100% color integrity.",
  },
  {
    question: "What scaling presets are best for retro game sprites?",
    answer: "Whole integer multiples like 2x, 4x, 8x, and 16x are required. Non-integer scaling (such as 1.5x or 2.7x) causes pixel shimmering, where some pixel columns render 2px wide while neighboring columns render 3px wide. Integer multiples ensure every pixel remains identical in proportion.",
  },
  {
    question: "Does this upscaler preserve transparent PNG backgrounds?",
    answer: "Yes. Alpha transparency channels are preserved losslessly. When you upscale a character sprite, item icon, or tileset with a transparent background, the output retains crisp alpha cutouts without edge bleeding.",
  },
  {
    question: "What is the Multi-Size Asset Pack (ZIP) export?",
    answer: "The Asset Pack feature exports all standard game engine and web icon resolutions (1x, 2x, 4x, 8x, 16x) packed into a single zip file. This allows indie developers to immediately populate mipmaps, high-DPI retina displays, and web favicons without manual resizing.",
  },
  {
    question: "What does the Palette Inspector do?",
    answer: "The palette inspector analyzes the uploaded sprite, detects every unique color in the graphic, calculates pixel frequency percentages, and allows one-click copying of exact hexadecimal color codes directly to your clipboard.",
  },
  {
    question: "Are my game sprites uploaded to any remote server?",
    answer: "No. All scaling algorithms, palette extraction, and ZIP compression execute locally in your web browser using HTML5 Canvas and JavaScript. Your intellectual property, game prototypes, and unreleased sprites never leave your machine.",
  },
];

export default function PixelArtUpscalerPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE },
          { name: "Pixel Art Upscaler", url: `${SITE}/pixel-art-upscaler` },
        ]}
      />
      <WebAppSchema
        name="SquarePic - Pixel Art & Sprite Upscaler"
        url={`${SITE}/pixel-art-upscaler`}
        description="Upscale pixel art, game sprites, and retro textures using nearest-neighbor scaling with 2x, 4x, 8x, and 16x integer presets and ZIP asset pack export."
        dateModified="2026-12-12"
      />
      <FAQPageSchema questions={questions} />

      <PixelArtTool />
      <WorkedExample tool="pixel-art-upscaler" />

      <ToolSynergyBanner current="/pixel-art-upscaler" />

      <ToolLinks current="/pixel-art-upscaler" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
        <h2 className={heading}>Why Nearest-Neighbor is Critical for Pixel Art & Game Sprites</h2>
        <p>
          In photographic enlargement, algorithms calculate weighted color averages between neighboring pixels to eliminate harsh jagged edges. In pixel art, however, <strong>the pixel grid is the art form itself</strong>. Every individual colored square represents an intentional creative choice.
        </p>
        <p className="mt-3">
          When a 16×16 retro sprite or 32×32 Minecraft texture is resized through standard photo tools, the algorithm attempts to smooth out the steps, producing muddy smears, color bleeding, and soft halos. SquarePic&apos;s Pixel Art Upscaler disables image smoothing (`imageSmoothingEnabled = false`) and executes true nearest-neighbor point sampling, ensuring that your retro aesthetic remains crisp at any display resolution.
        </p>

        {/* Comparison Table */}
        <h2 className={heading}>Pixel Art Integer Scaling Reference Table</h2>
        <div className="overflow-x-auto my-4 border border-[var(--border)] rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[var(--hover)] border-b border-[var(--border)] text-[var(--text-primary)]">
                <th className="p-3 font-bold">Original Size</th>
                <th className="p-3 font-bold">2x Scale</th>
                <th className="p-3 font-bold">4x Scale</th>
                <th className="p-3 font-bold">8x Scale</th>
                <th className="p-3 font-bold">16x Scale</th>
                <th className="p-3 font-bold">Best Use Case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">16 × 16 px</td>
                <td className="p-3">32 × 32 px</td>
                <td className="p-3">64 × 64 px</td>
                <td className="p-3">128 × 128 px</td>
                <td className="p-3 text-[var(--accent)] font-semibold">256 × 256 px</td>
                <td className="p-3">NES sprites, Minecraft items & favicons</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">24 × 24 px</td>
                <td className="p-3">48 × 48 px</td>
                <td className="p-3">96 × 96 px</td>
                <td className="p-3">192 × 192 px</td>
                <td className="p-3 text-[var(--accent)] font-semibold">384 × 384 px</td>
                <td className="p-3">Game Boy Color & micro RPG heroes</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">32 × 32 px</td>
                <td className="p-3">64 × 64 px</td>
                <td className="p-3">128 × 128 px</td>
                <td className="p-3">256 × 256 px</td>
                <td className="p-3 text-[var(--accent)] font-semibold">512 × 512 px</td>
                <td className="p-3">SNES, Genesis & standard game tiles</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">48 × 48 px</td>
                <td className="p-3">96 × 96 px</td>
                <td className="p-3">192 × 192 px</td>
                <td className="p-3">384 × 384 px</td>
                <td className="p-3 text-[var(--accent)] font-semibold">768 × 768 px</td>
                <td className="p-3">RPG Maker MV / MZ character sprites</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">64 × 64 px</td>
                <td className="p-3">128 × 128 px</td>
                <td className="p-3">256 × 256 px</td>
                <td className="p-3">512 × 512 px</td>
                <td className="p-3 text-[var(--accent)] font-semibold">1024 × 1024 px</td>
                <td className="p-3">Detailed bosses, avatars & Discord emotes</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Engine Snippets */}
        <h2 className={heading}>Game Engine & Web Import Settings</h2>
        <p>
          To ensure your upscaled sprites remain razor-sharp in your game projects and web apps, apply these configuration settings:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">🎮 Unity Engine</h3>
            <p className="text-xs text-[var(--text-tertiary)] mb-2">Select your sprite in the Project window and set Inspector properties:</p>
            <div className={codeBlock}>
              Texture Type: Sprite (2D and UI)<br />
              Sprite Mode: Single / Multiple<br />
              Filter Mode: Point (no filter)<br />
              Compression: None
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">🚀 Godot Engine 4</h3>
            <p className="text-xs text-[var(--text-tertiary)] mb-2">Select the imported texture file in the FileSystem tab:</p>
            <div className={codeBlock}>
              Import Tab &gt; Default Texture Filter<br />
              Texture Filter: Nearest<br />
              Compress &gt; Mode: Lossless<br />
              Reimport
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">🌐 CSS / Web Frontends</h3>
            <p className="text-xs text-[var(--text-tertiary)] mb-2">Prevent browser bilinear smoothing on HTML img or canvas elements:</p>
            <div className={codeBlock}>
              img.pixel-art &#123;<br />
              &nbsp;&nbsp;image-rendering: pixelated;<br />
              &nbsp;&nbsp;image-rendering: crisp-edges;<br />
              &#125;
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">🐍 Pygame / SDL</h3>
            <p className="text-xs text-[var(--text-tertiary)] mb-2">Scale surfaces using pygame.transform without bilinear filtering:</p>
            <div className={codeBlock}>
              # Use scale instead of smoothscale<br />
              scaled_sprite = pygame.transform.scale(<br />
              &nbsp;&nbsp;sprite, (w * 8, h * 8)<br />
              )
            </div>
          </div>
        </div>

        <h2 className={heading}>Step-by-Step: How to Upscale Pixel Art</h2>
        <ol className="list-decimal pl-5 space-y-2 mt-3">
          <li><strong>Upload your sprite:</strong> Drop any PNG, WebP, GIF, or JPG pixel art image into the canvas area (or try one of the 3 built-in demo sprites).</li>
          <li><strong>Select integer multiplier:</strong> Choose 2x, 4x, 8x, or 16x. Integer multiples prevent pixel distortion and irregular line widths.</li>
          <li><strong>Inspect Palette & Grid:</strong> Review the extracted sprite color palette or toggle the 1px cell grid overlay to verify sprite geometry.</li>
          <li><strong>Compare with Split Slider:</strong> Drag the interactive comparison slider to verify how nearest-neighbor maintains razor-sharp edges compared to blurry bicubic filtering.</li>
          <li><strong>Download Lossless PNG or Asset Pack:</strong> Click <em>Download Upscaled Sprite</em> or click <em>Asset Pack (ZIP)</em> to export a multi-resolution package for your game engine.</li>
        </ol>
      </section>
    </>
  );
}
