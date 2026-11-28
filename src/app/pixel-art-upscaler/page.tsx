import { pageMetadata } from "@/lib/seo";
import { PixelArtTool } from "@/components/pixel-art/pixel-art-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";

export const metadata = pageMetadata({
  title: "Pixel Art Upscaler: Upscale Retro Sprites",
  description: "Upscale pixel art, retro 8-bit game sprites, and Minecraft textures without blur. Nearest-neighbor integer scaling with 2x, 4x, 8x, and 16x presets.",
  path: "/pixel-art-upscaler",
  image: "/og/og-home.png",
});

const heading = "text-[1.25rem] font-extrabold text-[#e6edf5] mt-10 mb-3";

const questions = [
  {
    question: "Why do standard image upscalers blur pixel art and game sprites?",
    answer: "Standard upscalers (and normal photo editors) use bilinear or bicubic interpolation to blend adjacent pixels into smooth photographic gradients. For pixel art, sprites, and retro game textures, this blending destroys intentional block boundaries, creating smudgy, muddy, or blurry edges.",
  },
  {
    question: "What is nearest-neighbor scaling?",
    answer: "Nearest-neighbor scaling is a point-sampling algorithm that maps each output pixel to the closest single pixel in the original sprite. Because it never calculates color averages between adjacent pixels, every pixel block scales up into a razor-sharp square with 100% color integrity.",
  },
  {
    question: "What scaling presets are best for retro game sprites?",
    answer: "Integer multiples like 2x, 4x, 8x, and 16x are optimal. For instance, scaling a classic 16×16 NES sprite by 16x creates an exact 256×256 px graphic where each original pixel becomes a crisp 16×16 pixel block without uneven distortion.",
  },
  {
    question: "Does this upscaler preserve transparent PNG backgrounds?",
    answer: "Yes. Alpha transparency channels are preserved losslessly. When you upscale a transparent character sprite, weapon icon, or tile, the output PNG retains its clean transparent background for game engines like Unity, Godot, or Unreal.",
  },
  {
    question: "What is the Pixel Grid Overlay feature?",
    answer: "The pixel grid overlay draws subtle 1px boundary lines around every original source pixel block. It helps game developers, pixel artists, and modders audit sprite resolution, check tile alignment, and verify collision boxes.",
  },
  {
    question: "Are my pixel art assets uploaded to any server?",
    answer: "No. All scaling algorithms execute client-side inside your browser canvas using JavaScript. Your game sprites, artwork, and private assets never leave your computer.",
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
        description="Upscale pixel art, game sprites, and retro textures using nearest-neighbor scaling with 2x, 4x, 8x, and 16x integer presets."
        dateModified="2026-11-28"
      />
      <FAQPageSchema questions={questions} />

      <PixelArtTool />

      <ToolSynergyBanner current="/pixel-art-upscaler" />

      <ToolLinks current="/pixel-art-upscaler" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[#8d9aaa] leading-relaxed">
        <h2 className={heading}>Why Nearest-Neighbor is Critical for Pixel Art & Game Sprites</h2>
        <p>
          In modern photographic enlargement, machine learning models and bicubic filters calculate weighted averages between neighboring color values to eliminate sharp pixelation. However, in pixel art, <strong>the pixel grid is the art form itself</strong>. Every individual colored square represents an intentional artistic choice.
        </p>
        <p className="mt-3">
          When a 32×32 pixel character or 16×16 tile is processed through standard photo resizing software, the algorithm attempts to smooth out the steps, producing muddy smears, color bleeding, and soft halos. SquarePic's Pixel Art Upscaler disables image smoothing (`imageSmoothingEnabled = false`) and executes true nearest-neighbor point sampling, ensuring that your retro aesthetic remains crisp at any display resolution.
        </p>

        <h2 className={heading}>Pixel Art Integer Scaling Reference Table</h2>
        <div className="overflow-x-auto my-4 border border-white/10 rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/10 text-[#e6edf5]">
                <th className="p-3 font-bold">Original Size</th>
                <th className="p-3 font-bold">2x Scale</th>
                <th className="p-3 font-bold">4x Scale</th>
                <th className="p-3 font-bold">8x Scale</th>
                <th className="p-3 font-bold">16x Scale</th>
                <th className="p-3 font-bold">Best Use Case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr>
                <td className="p-3 font-semibold text-[#e6edf5]">16 × 16 px</td>
                <td className="p-3">32 × 32 px</td>
                <td className="p-3">64 × 64 px</td>
                <td className="p-3">128 × 128 px</td>
                <td className="p-3 text-[var(--accent)] font-semibold">256 × 256 px</td>
                <td className="p-3">NES sprites, Minecraft items & favicons</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e6edf5]">24 × 24 px</td>
                <td className="p-3">48 × 48 px</td>
                <td className="p-3">96 × 96 px</td>
                <td className="p-3">192 × 192 px</td>
                <td className="p-3 text-[var(--accent)] font-semibold">384 × 384 px</td>
                <td className="p-3">Game Boy Color & micro RPG heroes</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e6edf5]">32 × 32 px</td>
                <td className="p-3">64 × 64 px</td>
                <td className="p-3">128 × 128 px</td>
                <td className="p-3">256 × 256 px</td>
                <td className="p-3 text-[var(--accent)] font-semibold">512 × 512 px</td>
                <td className="p-3">SNES, Genesis & standard game tiles</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e6edf5]">48 × 48 px</td>
                <td className="p-3">96 × 96 px</td>
                <td className="p-3">192 × 192 px</td>
                <td className="p-3">384 × 384 px</td>
                <td className="p-3 text-[var(--accent)] font-semibold">768 × 768 px</td>
                <td className="p-3">RPG Maker MV / MZ character sprites</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e6edf5]">64 × 64 px</td>
                <td className="p-3">128 × 128 px</td>
                <td className="p-3">256 × 256 px</td>
                <td className="p-3">512 × 512 px</td>
                <td className="p-3 text-[var(--accent)] font-semibold">1024 × 1024 px</td>
                <td className="p-3">Detailed bosses, avatars & Discord emotes</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className={heading}>Step-by-Step: How to Upscale Pixel Art</h2>
        <ol className="list-decimal pl-5 space-y-2 mt-3">
          <li><strong>Upload your sprite:</strong> Drop any PNG, WebP, GIF, or JPG pixel art image into the canvas area.</li>
          <li><strong>Select integer multiplier:</strong> Choose 2x, 4x, 8x, or 16x. Integer multiples ensure every pixel becomes a perfect square block without pixel distortion.</li>
          <li><strong>Compare with Split Slider:</strong> Drag the comparison slider to verify how nearest-neighbor maintains razor-sharp edges compared to blurry bicubic filtering.</li>
          <li><strong>Download Lossless PNG:</strong> Click <em>Download Upscaled Sprite</em> to export your enlarged asset with full alpha transparency preserved.</li>
        </ol>
      </section>
    </>
  );
}
