import {bundle} from "@remotion/bundler";
import {renderStill, selectComposition} from "@remotion/renderer";
import {fileURLToPath} from "node:url";
import path from "node:path";
import {mkdir} from "node:fs/promises";
import {browserOptions} from "./browser.ts";

const directory = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(directory, "../..");
const output = path.resolve(project, "../follow-the-gold-review/first-frame-centered-seal-v3.png");
await mkdir(path.dirname(output), {recursive:true});
const serveUrl = await bundle({
  entryPoint:path.join(directory, "src/index.ts"),
  publicDir:path.join(project, "public"),
  outDir:path.join(directory, ".cache/first-frame-study"),
});
const browser = browserOptions();
const composition = await selectComposition({serveUrl,id:"FollowTheGoldFirstFrame",...browser});
await renderStill({serveUrl,composition,frame:0,imageFormat:"png",output,...browser});
console.log(output);
