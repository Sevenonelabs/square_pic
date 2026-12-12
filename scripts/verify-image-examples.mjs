// Run from the repository root with Node 24.
import { embedDpiMetadata } from "../src/lib/dpi-utils.ts";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculate4KScale, upscaleLimit } from "../src/lib/upscaler-utils.ts";
import measurements from "../src/data/image-measurements.json" with { type: "json" };
import examples from "../src/data/resize-examples.json" with { type: "json" };
import presets from "../src/data/social-presets.json" with { type: "json" };

const { info, results } = measurements;
const read = name => readFileSync("public/examples/lab/" + name);
for (const [name, { bytes }] of Object.entries(info)) assert.equal(read(name).length, bytes, name);
assert.equal(results.length, 30);
assert.equal(new Set(results.map(r => r.file)).size, 10);
assert.equal(new Set(results.map(r => r.file + r.format)).size, 30);
const rows = read("measurements.csv").toString().trim().split(/\r?\n/).slice(1);
assert.equal(rows.length, results.length);
for (const [i, { file, format, name, db }] of results.entries()) {
  const { width, height, bytes } = info[file];
  assert.ok(["jpeg", "webp", "png"].includes(format));
  assert.equal(info[name].width, width);
  assert.equal(info[name].height, height);
  assert.ok(format === "png" ? db === null : Number.isFinite(db));
  assert.equal(rows[i], [file, width, height, bytes, name, format, format === "png" ? "" : 80, info[name].bytes, db ?? "exact"].join(","));
}

assert.deepEqual(Object.keys(examples).sort(), Object.keys(presets).sort());
for (const [platform, { file, preset }] of Object.entries(examples)) {
  assert.ok(info[file]);
  const { w, h } = presets[platform].types[preset];
  const { width, height } = info[platform + "-fit.webp"];
  assert.deepEqual([width, height], [w, h], platform);
}
const print = read("coffee-300.png");
const offset = print.indexOf("pHYs");
assert.ok(offset > 0);
assert.equal(print.readUInt32BE(offset + 4), 11811);
assert.equal(print.readUInt32BE(offset + 8), 11811);
assert.equal(print[offset + 12], 1);
// Exercise the application code as well as the static downloads. Updating an
// existing density should preserve all other bytes and avoid duplicate tags.
for (const [name, mime] of [["coffee.png", "image/png"], ["rocket.jpg", "image/jpeg"]]) {
  const source = new Blob([read(name)], { type: mime });
  const output = await embedDpiMetadata(source, 300);
  const reference = read(name.replace(".", "-300."));
  assert.deepEqual(Buffer.from(await output.arrayBuffer()), reference);
  const updated = Buffer.from(await (await embedDpiMetadata(output, 600)).arrayBuffer());
  assert.equal(updated.length, reference.length);
  if (mime === "image/jpeg") {
    assert.equal(reference.toString("ascii", 6, 10), "JFIF");
    assert.equal(reference[13], 1);
    assert.equal(reference.readUInt16BE(14), 300);
    assert.equal(reference.readUInt16BE(16), 300);
    assert.equal(updated.readUInt16BE(14), 600);
    assert.equal(updated.readUInt16BE(16), 600);
    assert.deepEqual(updated.subarray(0, 13), reference.subarray(0, 13));
    assert.deepEqual(updated.subarray(18), reference.subarray(18));
  } else {
    assert.equal(updated.readUInt32BE(offset + 4), 23622);
    assert.equal(updated.readUInt32BE(offset + 8), 23622);
  }
}

for (const [w, h, expectedWidth, expectedHeight] of [
  [1920, 1080, 3840, 2160],
  [900, 1350, 2560, 3840],
  [480, 320, 3840, 2560],
  [3840, 2160, 3840, 2160],
  [4096, 3000, 4096, 3000],
]) {
  const { scale, width, height, isAlready4K } = calculate4KScale(w, h);
  assert.deepEqual([width, height], [expectedWidth, expectedHeight]);
  assert.equal(isAlready4K, Math.max(w, h) >= 3840);
  assert.equal(upscaleLimit(w, h, scale), null);
}
assert.match(upscaleLimit(479, 300, calculate4KScale(479, 300).scale), /8×/);
assert.equal(upscaleLimit(4000, 2500, 2), null);
assert.match(upscaleLimit(4000, 2501, 2), /40 million/);
assert.match(upscaleLimit(16385, 1, 1), /16,384/);
assert.equal(upscaleLimit(451, 300, 1), null);
console.log("Verified", Object.keys(info).length, "sample files, 30 measurements, preset dimensions, DPI and upscaling limits.");
