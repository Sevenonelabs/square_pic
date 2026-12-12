# Reproducing the image examples

The converter comparison at `/converter#benchmark` uses the same browser code as the editor. The downloadable inputs are the original files in [scikit-image 0.25.2](https://github.com/scikit-image/scikit-image/tree/v0.25.2/skimage/data). The public page lists the photographer or provider, usage terms and [source documentation](https://scikit-image.org/docs/0.25.x/api/skimage.data.html) for each photograph. The pixel sprite comes from SquarePic’s built-in sample generator.

## Run locally

From the project root with Node 24, pnpm, Python and project dependencies installed, run these commands in PowerShell. The temporary bundle imports the production tool functions and JSZip. The test server binds to the loopback interface and serves only its scratch directory.

```powershell
New-Item -ItemType Directory -Force tmp/photo-lab | Out-Null
$photos = (Get-Content src/data/image-measurements.json -Raw | ConvertFrom-Json).results.file | Sort-Object -Unique
foreach ($photo in $photos) {
  Copy-Item -LiteralPath "public/examples/lab/$photo" -Destination tmp/photo-lab
}
pnpm dlx esbuild@0.25.12 scripts/render-examples.mjs --bundle --outfile=tmp/photo-lab/bundle.js
'<!doctype html><meta charset="utf-8"><title>SquarePic sample exports</title><pre>Starting</pre><button disabled>Save example archive</button><script src="bundle.js"></script>' | Set-Content tmp/photo-lab/index.html
python -m http.server 4210 --bind 127.0.0.1 --directory tmp/photo-lab
```

Open [the local generator](http://127.0.0.1:4210/). Wait for 30 measurements and select **Save example archive**. Stop the server with Ctrl+C. Extract the archive into a separate scratch folder to compare results. The ZIP contains the exports, CSV and JSON. It omits the ten source photos.

To update the site, put the reviewed `measurements.json` at `src/data/image-measurements.json` and the remaining files under `public/examples/lab/`. Keep the source photos there. Run `node scripts/verify-image-examples.mjs` to check sizes, measurement consistency, preset coverage, DPI updates and scaling boundaries. Run `pnpm build` to check the pages. If the inputs, browser or settings change, check the observations, date and credits in `format-benchmark.tsx` before publishing.

## Interpreting the results

The December 12, 2026 run used Chromium reporting Chrome 159. Each comparison starts from the same decoded original at native dimensions. JPEG and WebP use quality 0.8. PNG ignores the quality parameter. The comparison rejects transparent sources and mismatched dimensions. It computes the mean squared error of all 8-bit RGB channels on a default browser canvas. PSNR in decibels is 10 × log₁₀(255² / MSE). Zero error is recorded as `null` in JSON and `exact` in CSV. Aggregate savings use the sums of the encoded file sizes. The table divides bytes by 1,024 for KiB.

Browser codecs and color handling can change the numbers. A common slider setting does not guarantee equal perceptual quality. Rocket and deep field are already JPEG inputs. Five photos are grayscale. The other worked examples use separate settings specified in `scripts/render-examples.mjs` and `src/data/resize-examples.json`. The generated files should be served unchanged so a second encoding cannot affect the comparison.

The density examples retain the original image data and update [PNG pHYs](https://www.w3.org/TR/png-3/#11pHYs) or [JPEG JFIF APP0](https://www.w3.org/Graphics/JPEG/jfif3.pdf). A 300 DPI PNG stores 11,811 pixels per metre. The JPEG has 300 dots per inch in each axis. Print applications can override those values.
