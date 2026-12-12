import { OutputExample } from "./output-example";

const exampleFiles = [
  { src: "/examples/vector-mountain-source.png", label: "Source PNG", width: 512, height: 512, size: "34.1 KB", alt: "Original black-and-white mountain logo made of raster pixels" },
  { src: "/examples/vector-mountain-traced.svg", label: "Traced SVG", width: 512, height: 512, size: "4.3 KB", alt: "The same mountain logo traced as an SVG path" },
];

export function VectorExample() {
  return (
    <OutputExample files={exampleFiles} showTransparency>
      Select <strong>Mountain (B&amp;W)</strong> in the tool to reproduce this export with <strong>Monochrome</strong> and the default <strong>Auto</strong> threshold.
      The export represents the logo with one editable SVG path. The checkerboard shows where the trace left the background transparent. Zoom in on the ridgeline in both files to compare the edges.
      Use this approach for high-contrast logos and line art. Keep photos as raster images to preserve smooth gradients and fine texture.
    </OutputExample>
  );
}
