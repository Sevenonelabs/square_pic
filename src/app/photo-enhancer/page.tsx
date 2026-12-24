import { WorkedExample } from "@/components/guides/worked-example";
import { pageMetadata } from "@/lib/seo";
import { PhotoEnhancerTool } from "@/components/enhancer/photo-enhancer-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";

export const metadata = pageMetadata({
  title: "Non-AI Photo Enhancer: Enhance Quality Free",
  description: "Enhance photo clarity, contrast, and colors online free without AI. Improve image quality locally in your browser with zero hallucinations and no watermarks.",
  path: "/photo-enhancer",
  image: "/og/og-photo-enhancer.png",
});

const heading = "text-[1.25rem] font-extrabold text-[var(--text-primary)] mt-10 mb-3";
const subHeading = "text-[1.05rem] font-bold text-[var(--text-primary)] mt-6 mb-2";

const questions = [
  {
    question: "What is a non-AI photo enhancer?",
    answer: "A non-AI photo enhancer uses algorithmic image processing—such as dynamic range auto-levels, unsharp masking, and color balance curves—to improve contrast, texture clarity, and color richness without generating synthetic AI artifacts or hallucinated details.",
  },
  {
    question: "Why should I enhance photos without AI?",
    answer: "Generative AI enhancers often alter authentic facial features, turn skin plastic and waxy, garble legible text or logos, and send your private photos to remote cloud servers. SquarePic enhances photos 100% locally on your computer with complete photographic fidelity and strict privacy.",
  },
  {
    question: "Does this photo enhancer change image dimensions?",
    answer: "No. Unlike image upscalers that multiply resolution, the photo enhancer retains your exact original width and height while boosting micro-contrast, edge sharpness, and tonal clarity. If you do want to increase resolution to 4K, use our 4K Image Upscaler.",
  },
  {
    question: "Are my photos uploaded to a server?",
    answer: "Never. All adjustments and pixel processing execute locally in your web browser using HTML5 Canvas. Your photos never leave your device.",
  },
  {
    question: "Can I export as lossless PNG or high-res JPG?",
    answer: "Yes. You can export your enhanced image as a lossless PNG, a compressed WebP, or an optimized JPEG with customizable compression quality.",
  },
  {
    question: "Is this photo enhancer free?",
    answer: "Yes, it is 100% free with unlimited uses, no account registration, and no watermarks.",
  },
];

export default function PhotoEnhancerPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Photo Enhancer", url: `${SITE}/photo-enhancer` }]} />
      <WebAppSchema
        name="SquarePic - Non-AI Photo Enhancer"
        url={`${SITE}/photo-enhancer`}
        description="Enhance photo quality, clarity, and colors free without AI. Fast, private client-side image enhancement."
        dateModified="2026-12-12"
      />
      <FAQPageSchema questions={questions} />

      <PhotoEnhancerTool />
      <WorkedExample tool="photo-enhancer" />

      <ToolSynergyBanner current="/photo-enhancer" />

      <ToolLinks current="/photo-enhancer" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
        <h2 className={heading}>How to enhance photo quality without AI</h2>
        <p>
          SquarePic Non-AI Photo Enhancer provides professional-grade optical enhancement right in your web browser. Rather than replacing your pixels with synthetic AI approximations, it extracts the maximum visual depth and sharpness already present in your original photograph.
        </p>

        <ol className="list-decimal pl-5 space-y-2 mt-4">
          <li><strong>Upload your image:</strong> Drag and drop any JPG, PNG, or WebP photo up to 30 MB.</li>
          <li><strong>Select an Enhancement Preset:</strong> Choose from <em>Auto Enhance</em> (ideal for general photography), <em>High Clarity</em> (amplifies edge textures and lettering), <em>Vivid & Punchy</em> (enriches flat colors), or <em>Subtle Retouch</em>.</li>
          <li><strong>Fine-Tune (Optional):</strong> Open the fine-tune drawer to adjust auto-levels tone stretch, micro-clarity, contrast, brightness, saturation, and subtle noise smoothing.</li>
          <li><strong>Inspect & Download:</strong> Use the interactive split comparison slider to evaluate before-and-after fidelity, then save in PNG, JPEG, or WebP.</li>
        </ol>

        <h2 className={heading}>Comparison: Non-AI Photo Enhancement vs AI Diffusion Filters</h2>
        <p>
          Generative AI enhancers use machine learning models trained on millions of internet images to guess what your photo should look like. While this can look sharp at a glance, it fundamentally changes your image:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-[var(--bg-surface)] border border-[var(--accent)]/20 rounded-xl p-4">
            <h3 className="text-base font-bold text-[var(--accent)] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              SquarePic Non-AI Enhancer
            </h3>
            <ul className="list-none space-y-1.5 text-[0.85rem] text-[var(--text-secondary)]">
              <li>✓ <strong>100% Photographic Authenticity:</strong> Never alters faces, text, textures, or geometry.</li>
              <li>✓ <strong>Zero Server Uploads:</strong> Runs locally on your GPU/CPU via Web Canvas for strict privacy.</li>
              <li>✓ <strong>No Plastic Skin:</strong> Preserves authentic skin pores and natural grain.</li>
              <li>✓ <strong>Instant & Free:</strong> No processing queues, waitlists, or token credits.</li>
            </ul>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="text-base font-bold text-[var(--danger)] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--danger)]" />
              Cloud Generative AI Enhancers
            </h3>
            <ul className="list-none space-y-1.5 text-[0.85rem] text-[var(--text-tertiary)]">
              <li>✗ <strong>Hallucinates Details:</strong> Invents fake facial features, changes eye color, or garbles lettering.</li>
              <li>✗ <strong>Privacy Exposure:</strong> Requires uploading sensitive personal pictures to remote servers.</li>
              <li>✗ <strong>Uncanny Valley:</strong> Tends to over-smooth skin, creating an artificial wax doll look.</li>
              <li>✗ <strong>Paywalls & Watermarks:</strong> Often locks high-resolution exports behind subscriptions.</li>
            </ul>
          </div>
        </div>

        <h2 className={heading}>Key photo enhancement techniques</h2>
        <h3 className={subHeading}>Dynamic Range Auto-Levels</h3>
        <p>
          Photos taken under overcast skies or poor lighting often look washed out because their darkest shadows and brightest highlights don&apos;t reach the edges of the color spectrum. Auto-levels normalizes the luminance histogram, expanding dark tones to pure black and highlights to crisp white without clipping critical details.
        </p>

        <h3 className={subHeading}>Micro-Clarity & High-Pass Filtering</h3>
        <p>
          Clarity targets the mid-tone frequency bands where human eyes perceive sharpness and depth. By boosting edge contrast across fine textures (like fabric weaves, foliage, and text outlines), images appear remarkably sharper without introducing harsh ringing halos.
        </p>

        <h3 className={subHeading}>Color Saturation & Vibrance</h3>
        <p>
          Proper saturation tuning brings out rich hues in landscapes, sunsets, and product photography while preventing oversaturation and color blowout in skin tones.
        </p>
      </section>
    </>
  );
}
