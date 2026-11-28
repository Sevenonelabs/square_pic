import { pageMetadata } from "@/lib/seo";
import { SharpenTool } from "@/components/sharpen/sharpen-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";

export const metadata = pageMetadata({
  title: "Image Sharpen & Deblur Tool: Fix Blurry Photos Online Free",
  description: "Sharpen blurry photos and fix soft-focus images online free without AI. Restore edge clarity with unsharp masking and noise threshold control. 100% private, no watermarks.",
  path: "/sharpen-image",
  image: "/og/og-photo-enhancer.png",
});

const heading = "text-[1.25rem] font-extrabold text-[#e6edf5] mt-10 mb-3";
const subHeading = "text-[1.05rem] font-bold text-[#e6edf5] mt-6 mb-2";

const questions = [
  {
    question: "How do I sharpen a blurry photo online for free?",
    answer: "Upload your photo to SquarePic Image Sharpen & Deblur Tool. Select a preset such as 'Fix Camera Blur' or 'Text & Line Art', or adjust the Amount, Radius, and Threshold sliders. Preview the changes with the before/after comparison slider, then download as PNG, JPEG, or WebP.",
  },
  {
    question: "What is an Unsharp Mask and how does it fix blur?",
    answer: "Unsharp masking creates a slightly blurred replica of your photo and calculates the high-frequency differences between the blurred version and your original. By scaling these edge differences back into the image, boundaries and contours pop into crisp focus without generating artificial content.",
  },
  {
    question: "What does the Threshold slider do?",
    answer: "The Threshold setting serves as a noise gate. It tells the sharpening algorithm to ignore subtle tonal gradations (such as smooth skies or natural film grain) so only true edges and silhouettes are sharpened, preventing grainy noise buildup.",
  },
  {
    question: "Will this fix motion blur and camera shake?",
    answer: "Mild to moderate camera shake and soft focus can be dramatically improved by increasing the Radius (2-3px) and boosting Amount. However, extreme optical blur where light trails span dozens of pixels cannot be fully restored by any non-destructive algorithmic filter.",
  },
  {
    question: "Are my photos uploaded to a server?",
    answer: "Never. All sharpening algorithms execute on your own computer or mobile phone through local HTML5 canvas processing. Your photos remain 100% private.",
  },
  {
    question: "Is there any watermark on downloaded images?",
    answer: "No. SquarePic is completely watermark-free, free of charge, and requires no account or credit card.",
  },
];

export default function SharpenImagePage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Sharpen Image", url: `${SITE}/sharpen-image` }]} />
      <WebAppSchema
        name="SquarePic - Image Sharpen & Deblur Tool"
        url={`${SITE}/sharpen-image`}
        description="Fix blurry photos, deblur text, and sharpen soft images online free without AI. Precision unsharp mask with threshold noise protection."
        dateModified="2026-11-28"
      />
      <FAQPageSchema questions={questions} />

      <SharpenTool />

      <ToolSynergyBanner current="/sharpen-image" />

      <ToolLinks current="/sharpen-image" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[#8d9aaa] leading-relaxed">
        <h2 className={heading}>How to sharpen blurry photos without AI hallucinations</h2>
        <p>
          Whether dealing with a slightly out-of-focus camera capture, motion softness, or a low-contrast document scan, SquarePic provides precision mathematical unsharp masking right in your browser. Unlike generative AI models that hallucinate fake features or garble text, algorithmic deblurring enhances the genuine contours already captured in your camera sensor.
        </p>

        <ol className="list-decimal pl-5 space-y-2 mt-4">
          <li><strong>Upload your image:</strong> Drag and drop any PNG, JPG, or WebP file up to 30 MB.</li>
          <li><strong>Choose a Deblur Preset:</strong> Select from <em>Fix Camera Blur</em> (ideal for hand shake), <em>Sharpen Scans</em> (for scanned documents and old prints), <em>Text & Line Art</em> (ultra-sharp contrast for lettering), or <em>Subtle Pop</em>.</li>
          <li><strong>Tune Kernel Parameters:</strong> Adjust <strong>Amount</strong> to scale edge contrast, <strong>Radius</strong> to match the width of blur halos, and <strong>Threshold</strong> to silence background noise.</li>
          <li><strong>Compare & Export:</strong> Drag the interactive comparison split slider to inspect fine edges, then download in lossless PNG, WebP, or high-res JPG.</li>
        </ol>

        <h2 className={heading}>Understanding the unsharp mask parameters</h2>
        <h3 className={subHeading}>Amount (Sharpening Intensity)</h3>
        <p>
          Amount determines how much contrast is added along detected borders. A moderate amount (60%–120%) works best for portraits and landscapes, while higher values (150%–200%) are ideal for schematics, typography, and graphic logos.
        </p>

        <h3 className={subHeading}>Radius (Kernel Blur Size)</h3>
        <p>
          Radius defines how far out the edge-detection algorithm searches. For high-resolution files with slight softness, a small radius of 1px to 2px delivers razor-sharp results. For heavier camera blur, a wider radius of 3px to 4px recovers lost macro-contrast.
        </p>

        <h3 className={subHeading}>Threshold (Noise Gate)</h3>
        <p>
          Conventional sharpeners often amplify unwanted digital grain in skies, shadows, and flat walls. The threshold setting acts as a protective buffer: pixel luminance differences below the threshold are ignored, ensuring smooth backgrounds stay clean and noise-free.
        </p>
      </section>
    </>
  );
}
