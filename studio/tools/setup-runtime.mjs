// Makes sure ffmpeg and ffprobe exist. Uses the computer's own if present, else puts a private copy in .runtime/bin.
import fs from "node:fs";
import path from "node:path";
import { ROOT, IS_WIN, run } from "./lib/env.mjs";

const RT_BIN = path.join(ROOT, ".runtime", "bin");
fs.mkdirSync(RT_BIN, { recursive: true });
const ext = IS_WIN ? ".exe" : "";
const works = (p) => run(p, ["-version"]).code === 0;

const need = ["ffmpeg", "ffprobe"].filter((n) => !works(n) && !works(path.join(RT_BIN, n + ext)));
if (!need.length) { console.log("✓ ffmpeg and ffprobe found"); process.exit(0); }

console.log(`▸ Installing a private ${need.join(" + ")} into the studio folder`);
const pkgs = need.map((n) => `${n}-static`);
const r = run(IS_WIN ? "npm.cmd" : "npm", ["install", "--no-save", "--no-fund", "--no-audit", "--loglevel=error", ...pkgs], { cwd: path.join(ROOT, "studio"), shell: IS_WIN });
if (r.code !== 0) { console.error(r.err); process.exit(1); }
for (const n of need) {
  const mod = path.join(ROOT, "studio/node_modules", `${n}-static`);
  let src;
  if (n === "ffmpeg") src = path.join(mod, "ffmpeg" + ext);
  else {
    src = path.join(mod, "bin", process.platform, process.arch, "ffprobe" + ext);
    if (!fs.existsSync(src)) src = path.join(mod, "bin", process.platform, "x64", "ffprobe" + ext); // ARM Windows/Mac run x64 builds
  }
  if (!fs.existsSync(src)) { console.error(`✗ could not find ${n} in ${mod}`); process.exit(1); }
  const dst = path.join(RT_BIN, n + ext);
  fs.copyFileSync(src, dst); if (!IS_WIN) fs.chmodSync(dst, 0o755);
}
console.log("✓ ffmpeg and ffprobe installed");
