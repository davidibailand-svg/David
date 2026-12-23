import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const [, , comp, outDir, ...secs] = process.argv;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp });
for (const s of secs) { const frame = Math.min(composition.durationInFrames - 1, Math.round(parseFloat(s) * 30));
  try { await renderStill({ composition, serveUrl, frame, output: `${outDir}/f_${String(s).padStart(7, "0")}.jpg`, imageFormat: "jpeg", scale: 0.5 }); process.stdout.write("."); } catch (e) { console.log("\nFAIL", s, String(e.message).split("\n")[0]); } }
console.log("done");
