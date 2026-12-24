import measurements from "@/data/image-measurements.json";
import { DetailComparison } from "./detail-comparison";

const photos = [
  ["coffee.png", "Coffee", "Rachel Michetti", "CC0"],
  ["chelsea.png", "Cat", "Stefan van der Walt", "CC0"],
  ["rocket.jpg", "Rocket", "SpaceX", "Public domain"],
  ["hubble_deep_field.jpg", "Deep field", "NASA", "Public domain"],
  ["astronaut.png", "Astronaut", "NASA", "Public domain"],
  ["camera.png", "Camera", "Lav Varshney", "CC0"],
  ["brick.png", "Brick", "CC0Textures", "CC0"],
  ["grass.png", "Grass", "linolafett", "CC0"],
  ["gravel.png", "Gravel", "CC0Textures", "CC0"],
  ["clock_motion.png", "Clock", "Stefan van der Walt", "Public domain"],
] as const;

const { info, results } = measurements;
const formats = ["jpeg", "webp", "png"];
const link = "text-[var(--accent)] underline underline-offset-4";
const bytes = (name: string) => info[name as keyof typeof info].bytes;
const size = (name: string) => (bytes(name) / 1024).toFixed(1) + " KiB";
const total = (format: string) => results.filter(r => r.format === format).reduce((sum, r) => sum + bytes(r.name), 0);
const rows = photos.map(([file, label]) => ({
  file, label, ...info[file],
  exports: formats.map(format => results.find(r => r.file === file && r.format === format)!),
}));

export function FormatBenchmark() {
  const smaller = rows.filter(({ exports: [jpg, webp] }) => bytes(webp.name) < bytes(jpg.name)).length;
  const saving = (100 * (1 - total("webp") / total("jpeg"))).toFixed(1);
  return (
    <section id="benchmark" className="mx-auto my-8 w-full min-w-0 max-w-[900px] scroll-mt-24 space-y-5 px-4 text-[var(--text-secondary)] leading-relaxed">
      <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">JPEG, WebP and PNG on ten photographs</h2>
      <p>We exported each photo three times at its original dimensions. At quality 80, WebP produced a smaller file on <strong className="text-[var(--text-primary)]">{smaller} of {photos.length} photos</strong> and used <strong className="text-[var(--text-primary)]">{saving}% fewer bytes</strong> in total than JPEG. Every PNG matched the decoded source pixel for pixel.</p>
      <DetailComparison examples={rows.map(({ label, file, width, height, exports }) => ({ label, width, height, files: [file, exports[0].name, exports[1].name] }))} />
      <p>Start with WebP at 80 for a photo on a web page. Check fine detail before committing. On the brick wall, WebP used about half the bytes of JPEG, but JPEG stayed closer to the source pixels. For the grass, WebP retained more detail by the same measure and saved much less space.</p>
      <p>Choose JPEG if the destination requires it. Use PNG when exact pixel values matter. Saving an existing JPEG as PNG preserves the image you see today. It cannot restore detail lost during the first compression.</p>
      <div className="overflow-x-auto rounded-xl border border-[var(--border)]" tabIndex={0} role="region" aria-label="Downloadable format comparison">
        <table className="w-full text-sm text-left tabular-nums">
          <caption className="text-left p-3">Select a photo or file size to download it. Higher PSNR in decibels means less pixel error. Visual preference can differ.</caption>
          <thead className="bg-[var(--hover)] text-[var(--text-primary)]"><tr>{["Source", "JPEG · 80", "WebP · 80", "PNG"].map(label => <th key={label} scope="col" className="p-3 whitespace-nowrap">{label}</th>)}</tr></thead>
          <tbody>{rows.map(({ file, label, width, height, exports }) => (
            <tr key={file} className="border-t border-[var(--border)]">
              <th scope="row" className="p-3 font-normal"><a className={link} download href={`/examples/lab/${file}`}>{label}</a><span className="block text-xs whitespace-nowrap">{width} × {height} · {size(file)}</span></th>
              {exports.map(({ name, format, db }) => <td key={name} className="p-3 whitespace-nowrap">
                <a className={link} download href={`/examples/lab/${name}`} aria-label={`Download ${label} ${format}, ${size(name)}`}>{size(name)}</a>
                <span className="block text-xs">{db === null ? "Exact" : db.toFixed(2) + " dB"}</span>
              </td>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <a className={link} download href="/examples/lab/measurements.csv">Download all 30 measurements as CSV</a>
      <details id="sources" className="scroll-mt-24 text-sm">
        <summary className="cursor-pointer py-3 font-semibold text-[var(--text-primary)]">How to repeat the test and photo credits</summary>
        <p>December 12, 2026 · {measurements.browser}. Open each original in the converter above. Export JPEG and WebP at 80 and PNG with its lossless setting. Compare decoded files at the same dimensions. One KiB is 1,024 bytes. Encoders vary by browser, and the two quality scales are independent.</p>
        <p className="my-3">We compared 8-bit RGB values on a browser canvas. PSNR = 10 × log₁₀(255² / mean squared error) across all color channels and pixels. Exact means zero error. This small set includes five grayscale photos and two JPEG inputs. All are opaque. Results may differ for screenshots, graphics or transparent files.</p>
        <p>Source files from scikit-image 0.25.2</p>
        <ul className="list-none grid gap-1 sm:grid-cols-2">{photos.map(([file, label, credit, license]) => (
          <li key={file}><a className={link} href={`https://scikit-image.org/docs/0.25.x/api/skimage.data.html#skimage.data.${file === "clock_motion.png" ? "clock" : file.split(".")[0]}`}>{label}</a> · {credit} · {license}</li>
        ))}</ul>
      </details>
    </section>
  );
}
