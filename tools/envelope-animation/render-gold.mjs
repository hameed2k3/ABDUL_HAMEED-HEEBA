import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFile, mkdir, rename, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { browserOptions } from "./browser.ts";

const directory = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(directory, "../..");
const velvet = process.argv.includes("--velvet");
const proofDir = path.resolve(project, velvet ? "../follow-the-gold-review/velvet-v2" : "../follow-the-gold-review");
const reviewDir = path.resolve(project, "../nikah-design-study/review");
const cache = path.join(directory, ".cache", "follow-the-gold");
const basename = velvet ? "follow-the-gold-v2" : "follow-the-gold-v1";
const movie = path.join(proofDir, basename + ".mp4");
const poster = path.join(proofDir, basename + ".webp");
const stillsOnly = process.argv.slice(2).some(arg => ["--stills", "--stills-only"].includes(arg));
const checkpoints = [
  [0, "01-seal"],
  [76, "02-gold-glide"],
  [120, "03-rose"],
  [171, "04-rise"],
  [257, "05-overhead"],
];

await Promise.all([cache, proofDir].map(dir => mkdir(dir, { recursive: true })));
const serveUrl = await bundle({
  entryPoint: path.join(directory, "src/index.ts"),
  publicDir: path.join(project, "public"),
  outDir: path.join(cache, "bundle"),
});
const browser = browserOptions();
const composition = await selectComposition({ id: velvet ? "FollowTheGoldVelvet" : "FollowTheGold", serveUrl, ...browser });
const render = { serveUrl, composition, ...browser };

for (const [frame, label] of checkpoints) {
  await renderStill({ ...render, frame, imageFormat: "png", output: path.join(proofDir, label + ".png") });
  console.log(`Rendered frame ${frame}: ${label}`);
}
if (stillsOnly) process.exit(0);

let previousStep = -1;
const encoded = path.join(cache, "encoded.mp4");
await renderMedia({
  ...render,
  outputLocation: encoded,
  codec: "h264",
  pixelFormat: "yuv420p",
  colorSpace: "bt709",
  crf: 20,
  imageFormat: "png",
  muted: true,
  concurrency: 2,
  onProgress: ({ progress }) => {
    const step = Math.floor(progress * 10);
    if (step !== previousStep) {
      console.log(`Rendering ${step * 10}%`);
      previousStep = step;
    }
  },
});

function ffmpeg(...args) {
  return execFileSync("ffmpeg", ["-nostdin", "-hide_banner", "-loglevel", "error", "-y", ...args], { encoding: "utf8" });
}
ffmpeg("-i", encoded, "-c", "copy", "-an", "-movflags", "+faststart", movie);
ffmpeg("-i", movie, "-frames:v", "1", "-pix_fmt", "bgra", "-c:v", "libwebp", "-lossless", "1", poster);

function firstFrameHash(file) {
  return ffmpeg("-i", file, "-map", "0:v:0", "-frames:v", "1", "-c:v", "rawvideo", "-pix_fmt", "rgb24", "-f", "hash", "-hash", "sha256", "-").trim();
}
const hash = firstFrameHash(movie);
assert.equal(firstFrameHash(poster), hash, "Poster RGB must match the first decoded video frame");
const probe = JSON.parse(execFileSync("ffprobe", [
  "-v", "error", "-show_entries",
  "format=duration:stream=codec_type,codec_name,width,height,pix_fmt,color_space,r_frame_rate,nb_frames",
  "-of", "json", movie,
], { encoding: "utf8" }));
assert.equal(probe.streams.length, 1, "The review MP4 must contain one silent video stream");
const [video] = probe.streams;
assert.equal(video.codec_type, "video");
assert.equal(video.codec_name, "h264");
assert.equal(video.width, 1080);
assert.equal(video.height, 1920);
assert.equal(video.pix_fmt, "yuv420p");
assert.equal(video.color_space, "bt709");
assert.equal(video.r_frame_rate, "60/1");
assert.equal(Number(video.nb_frames), 258);
assert.equal(Number(probe.format.duration), 4.3);

await writeFile(path.join(proofDir, "render.json"), JSON.stringify({
  composition: composition.id,
  ...probe,
  crf: 20,
  faststart: true,
  decodedFirstFrameRGB: hash,
  posterVerified: true,
  movieBytes: (await stat(movie)).size,
  checkpoints: checkpoints.map(([frame, label]) => ({ frame, label })),
}, null, 2) + "\n");

// Stage each complete file before swapping it into the local phone review.
await mkdir(reviewDir, { recursive: true });
for (const source of [poster, movie]) {
  const destination = path.join(reviewDir, path.basename(source));
  const staged = destination + ".tmp-" + process.pid;
  await copyFile(source, staged);
  await rename(staged, destination);
}
console.log(`Verified film and RGB-matched poster in ${reviewDir}`);
