import { getImageProps, type ImageProps } from "next/image";

function ExampleImage(props: ImageProps) {
  const { style, ...image } = getImageProps(props).props;
  void style;
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...image} alt={props.alt} />;
}

const EXAMPLES = [
  {
    kind: "portrait",
    asset: "portrait",
    title: "Portrait photo comparison",
    width: 900,
    height: 1350,
    edge: 1350,
    subject: "A man in a white shirt against a gray background",
    fit: "Full portrait with background added on the left and right",
    crop: "Square crop of the portrait with the top and bottom trimmed",
    credit: "Joseph Gonzalez",
    link: "https://unsplash.com/photos/man-wearing-white-v-neck-shirt-iFgRcqHznqg",
  },
  {
    kind: "product",
    asset: "product-sneaker",
    title: "Product photo comparison",
    width: 900,
    height: 600,
    edge: 900,
    subject: "A red Nike sneaker photographed against a red background",
    fit: "Full sneaker photo with a light background added above and below",
    crop: "Centered square crop of the sneaker photo with the left and right background trimmed",
    credit: "Ryan Waring",
    link: "https://unsplash.com/photos/unpaired-red-nike-sneaker-164_6wVEHfI",
  },
];

export function SquareOutputExample({
  compact = false,
  kind,
}: {
  compact?: boolean;
  kind?: "portrait" | "product";
}) {
  return (
    <figure className="my-6">
      {EXAMPLES.filter((example) => !kind || example.kind === kind).map((example) => (
        <div key={example.kind} className="mb-6 last:mb-0">
          <div className="flex items-center justify-between mb-3">
            <p className="font-semibold text-[var(--text-primary)] text-base m-0">{example.title}</p>
            <span className="text-xs text-[var(--text-tertiary)]">Outer border 0%, zoom 100%</span>
          </div>
          <div className={compact ? "grid grid-cols-2 gap-4" : "grid grid-cols-1 sm:grid-cols-3 gap-4"}>
            {[
              { file: "source", tag: "Source", label: `Original (${example.width} × ${example.height})`, alt: example.subject, width: example.width, height: example.height },
              { file: "fit", tag: "Fitted Square", label: `Solid fit (${example.edge} × ${example.edge})`, alt: example.fit, width: example.edge, height: example.edge },
              { file: "crop", tag: "Cropped Square", label: `Centered crop (${example.edge} × ${example.edge})`, alt: example.crop, width: example.edge, height: example.edge },
            ]
              .filter(({ file }) => !compact || file !== "source")
              .map(({ file, tag, label, alt, width, height }) => (
                <div key={file} className="flex flex-col">
                  <div className="relative aspect-square flex items-center justify-center bg-[var(--bg-stage)] overflow-hidden border border-[var(--border)]">
                    <span className="absolute top-2 left-2 z-10 text-[0.7rem] font-semibold px-2 py-0.5 bg-black/70 text-white border border-white/15">
                      {tag}
                    </span>
                    <ExampleImage
                      src={`/examples/${example.asset}-${file}.webp`}
                      alt={alt}
                      width={width}
                      height={height}
                      sizes={compact ? "(max-width: 767px) 45vw, 400px" : "(max-width: 639px) 100vw, 33vw"}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-xs md:text-sm font-semibold text-[var(--text-secondary)] mt-2.5 m-0 text-center">{label}</p>
                  <a
                    download
                    href={`/examples/${example.asset}-${file}.webp`}
                    aria-label={`Download ${example.kind} ${tag.toLowerCase()}`}
                    className="inline-flex min-h-6 items-center justify-center py-2 text-center text-sm text-[var(--accent)] underline"
                  >
                    Download {tag.toLowerCase()}
                  </a>
                </div>
              ))}
          </div>
          <p className="text-xs text-[var(--text-tertiary)] mt-3">
            {compact && <a download className="mr-3 inline-flex min-h-6 items-center text-[var(--accent)] underline" href={`/examples/${example.asset}-source.webp`}>Download original</a>}
            Photo by <a href={example.link} className="text-[var(--text-secondary)] underline hover:text-[var(--accent)]">{example.credit} on Unsplash</a>
          </p>
        </div>
      ))}
      <figcaption className="text-xs md:text-sm text-[var(--text-tertiary)] mt-4 pt-3 border-t border-[var(--border-subtle)] leading-relaxed">
        Open the original in the square editor. Set Zoom to 100% and Outer Border to 0%, then export WebP in each mode. <strong>Solid fit</strong> keeps the entire photo and adds padding so no details are lost. <strong>Centered crop</strong> fills the canvas by trimming longer edges.
      </figcaption>
    </figure>
  );
}
