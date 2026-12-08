// Copy a finished version to exports/ with a clean name.
//   ./rs export <project> [vN]   (default: the newest version)
import fs from "node:fs";
import path from "node:path";
import { ROOT, args, fail } from "./lib/env.mjs";

const a = args();
const name = a._[0];
if (!name) fail("usage: ./rs export <project> [vN]");
const vroot = path.join(ROOT, "projects", name, "versions");
if (!fs.existsSync(vroot)) fail(`no versions in projects/${name}`);
const v = a._[1] || fs.readdirSync(vroot).filter((d) => /^v\d+$/.test(d)).sort((x, y) => +x.slice(1) - +y.slice(1)).pop();
const vdir = path.join(vroot, v);
if (!fs.existsSync(path.join(vdir, "render.mp4"))) fail(`no render.mp4 in ${name}/${v}`);
fs.mkdirSync(path.join(ROOT, "exports"), { recursive: true });
for (const [f, suffix] of [["render.mp4", ""], ["render-nomusic.mp4", "_nomusic"]]) {
  if (!fs.existsSync(path.join(vdir, f))) continue;
  const out = path.join(ROOT, "exports", `${name}_${v}${suffix}.mp4`);
  fs.copyFileSync(path.join(vdir, f), out);
  console.log(`✓ ${path.relative(ROOT, out)}`);
}
