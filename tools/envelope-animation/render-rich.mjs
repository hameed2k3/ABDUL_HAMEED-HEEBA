import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFile, mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import {
  renderMedia,
  renderStill,
  selectComposition,
} from "@remotion/renderer";
import { browserOptions } from "./browser.ts";
const directory = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(directory, "../..");
const proof = path.resolve(project, "../edge-to-edge-review/render");
const cache = path.join(directory, ".cache", "rich-intro");
await mkdir(cache, { recursive: true });
const serveUrl = await bundle({
  entryPoint: path.join(directory, "src/index.ts"),
  publicDir: path.join(project, "public"),
  outDir: path.join(cache, "bundle"),
});
const browser = browserOptions();
const stillsOnly = process.argv.includes("--stills-only");
const checkpoints = [
  [0, "01-closed"],
  [76, "02-glide"],
  [120, "03-floral-detail"],
  [171, "04-rise"],
  [217, "05-settled"],
  [257, "06-handoff"],
];
const ffmpeg = (...args) =>
  execFileSync(
    "ffmpeg",
    ["-nostdin", "-hide_banner", "-loglevel", "error", "-y", ...args],
    { encoding: "utf8" },
  );
const hash = (file) =>
  ffmpeg(
    "-i",
    file,
    "-map",
    "0:v:0",
    "-frames:v",
    "1",
    "-c:v",
    "rawvideo",
    "-pix_fmt",
    "rgb24",
    "-f",
    "hash",
    "-hash",
    "sha256",
    "-",
  ).trim();
for (const [id, variant] of [
  ["RichIntroTall", "tall"],
  ["RichIntroPortrait", "portrait"],
  ["RichIntroWide", "wide"],
]) {
  const out = path.join(proof, variant);
  await mkdir(out, { recursive: true });
  const composition = await selectComposition({ id, serveUrl, ...browser });
  const base = { serveUrl, composition, ...browser };
  for (const [frame, label] of checkpoints)
    await renderStill({
      ...base,
      frame,
      output: path.join(out, label + ".png"),
      imageFormat: "png",
    });
  console.log(`${variant}: six checkpoints rendered`);
  if (stillsOnly) continue;
  const encoded = path.join(cache, variant + ".mp4");
  let last = -1;
  await renderMedia({
    ...base,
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
      if (step !== last) {
        console.log(`${variant}: ${step * 10}%`);
        last = step;
      }
    },
  });
  const name = `rich-intro-${variant}-v1`;
  const movie = path.join(out, name + ".mp4"),
    poster = path.join(out, name + ".webp");
  ffmpeg("-i", encoded, "-c", "copy", "-an", "-movflags", "+faststart", movie);
  ffmpeg(
    "-i",
    movie,
    "-frames:v",
    "1",
    "-pix_fmt",
    "bgra",
    "-c:v",
    "libwebp",
    "-lossless",
    "1",
    poster,
  );
  const probe = JSON.parse(
    execFileSync(
      "ffprobe",
      [
        "-v",
        "error",
        "-show_entries",
        "format=duration:stream=codec_type,codec_name,width,height,pix_fmt,color_space,r_frame_rate,nb_frames",
        "-of",
        "json",
        movie,
      ],
      { encoding: "utf8" },
    ),
  );
  assert.equal(probe.streams.length, 1);
  const video = probe.streams[0];
  assert.equal(video.codec_name, "h264");
  assert.equal(video.width, composition.width);
  assert.equal(video.height, composition.height);
  assert.equal(video.pix_fmt, "yuv420p");
  assert.equal(video.r_frame_rate, "60/1");
  assert.equal(Number(video.nb_frames), 258);
  assert.equal(Number(probe.format.duration), 4.3);
  const firstFrame = hash(movie);
  assert.equal(
    hash(poster),
    firstFrame,
    "Poster must match decoded first frame",
  );
  await writeFile(
    path.join(out, "render.json"),
    JSON.stringify(
      {
        ...probe,
        composition: id,
        crf: 20,
        faststart: true,
        posterVerified: true,
        decodedFirstFrameRGB: firstFrame,
        movieBytes: (await stat(movie)).size,
        checkpoints,
      },
      null,
      2,
    ) + "\n",
  );
  await copyFile(
    movie,
    path.join(project, "public/assets/media", name + ".mp4"),
  );
  await copyFile(
    poster,
    path.join(project, "public/assets/images", name + ".webp"),
  );
  console.log(
    `${variant}: verified 4.3-second silent film and matching poster, installed locally`,
  );
}
