import { WorkedExample } from "@/components/guides/worked-example";
import { pageMetadata } from "@/lib/seo";
import { SharpenTool } from "@/components/sharpen/sharpen-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";

export const metadata = pageMetadata({
  title: "Sharpen Photos and Scans Online Free",
  description: "Sharpen photos and scanned text locally with an unsharp mask. Adjust edge contrast, radius and threshold and compare the result against your original.",
  path: "/sharpen-image",
  image: "/og/og-photo-enhancer.png",
});

const heading = "text-[1.25rem] font-extrabold text-[var(--text-primary)] mt-10 mb-3";
const subHeading = "text-[1.05rem] font-bold text-[var(--text-primary)] mt-6 mb-2";

const questions = [
  {
    question: "How do I sharpen a blurry photo online for free?",
    answer: "Upload your photo to SquarePic Image Sharpener. Select a preset such as 'Soft Focus' or 'Text & Line Art', or adjust the Amount, Radius, and Threshold sliders. Preview the changes with the before/after comparison slider, then download as PNG, JPEG, or WebP.",
  },
  {
    question: "What is an Unsharp Mask and how does it work?",
    answer: "The filter compares your photo with a blurred copy and increases contrast along existing edges. Strong settings can leave light or dark outlines.",
  },
  {
    question: "What does the Threshold slider do?",
    answer: "It limits the effect on low-contrast areas. Increase it gradually if smooth areas become grainy.",
  },
  {
    question: "Will this fix motion blur and camera shake?",
    answer: "Sharpening can make an existing edge easier to see. It cannot reverse motion or reconstruct missing detail. If a moving subject has two outlines, the filter may strengthen both.",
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
        name="SquarePic - Image Sharpener"
        url={`${SITE}/sharpen-image`}
        description="Adjust edge contrast in photos and scans with an unsharp mask and compare the result with the original."
        dateModified="2026-12-12"
      />
      <FAQPageSchema questions={questions} />

      <SharpenTool />
      <WorkedExample tool="sharpen-image" />

      <ToolSynergyBanner current="/sharpen-image" />

      <ToolLinks current="/sharpen-image" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
        <h2 className={heading}>How to sharpen a photo or scan</h2>
        <p>
          Find one crisp boundary and a smooth area next to it. On a scan, use a printed letter and the paper beside it. On a portrait, use an eyelash and the skin nearby. Compare both while adjusting the controls.
        </p>

        <ol className="list-decimal pl-5 space-y-2 mt-4">
          <li><strong>Upload your image:</strong> Drag and drop any PNG, JPG, or WebP file up to 30 MB.</li>
          <li><strong>Choose a sharpening preset.</strong> Select from <em>Soft Focus</em> (for slightly soft photos), <em>Sharpen Scans</em> (for scanned documents and old prints), <em>Text & Line Art</em> (ultra-sharp contrast for lettering), or <em>Subtle Pop</em>.</li>
          <li><strong>Tune Kernel Parameters:</strong> Adjust <strong>Amount</strong> to scale edge contrast, <strong>Radius</strong> to match the width of blur halos, and <strong>Threshold</strong> to silence background noise.</li>
          <li><strong>Compare & Export:</strong> Drag the interactive comparison split slider to inspect fine edges, then download in PNG, WebP or JPEG.</li>
        </ol>

        <h2 className={heading}>Understanding the unsharp mask parameters</h2>
        <h3 className={subHeading}>Amount (Sharpening Intensity)</h3>
        <p>
          Amount determines how much contrast is added along detected borders. A moderate amount (60%–120%) works best for portraits and landscapes, while higher values (150%–200%) are ideal for schematics, typography, and graphic logos.
        </p>

        <h3 className={subHeading}>Radius (Kernel Blur Size)</h3>
        <p>
          Radius sets the width of the contrast band. Try 1 px for small text and compare with 2 px on a photo. Back off if a bright outline appears.
        </p>

        <h3 className={subHeading}>Threshold (Noise Gate)</h3>
        <p>
          Raise the threshold if grain becomes more visible. Check fine strokes as you adjust it because a high threshold can also skip faint edges.
        </p>
        <h2 className={heading}>Questions about sharpening</h2>
        {questions.map(({ question, answer }) => (
          <details key={question} className="border-b border-[var(--border)] py-3">
            <summary className="cursor-pointer font-semibold text-[var(--text-primary)]">{question}</summary>
            <p className="mt-2">{answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
