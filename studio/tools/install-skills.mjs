// Copies the HyperFrames skills that ship with the installed engine into .claude/skills/ (matching versions).
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./lib/env.mjs";

const src = path.join(ROOT, "studio/node_modules/hyperframes/dist/skills");
const dst = path.join(ROOT, ".claude/skills");
if (!fs.existsSync(src)) { console.error("✗ HyperFrames is not installed yet"); process.exit(1); }
for (const name of fs.readdirSync(src)) {
  fs.rmSync(path.join(dst, name), { recursive: true, force: true });
  fs.cpSync(path.join(src, name), path.join(dst, name), { recursive: true });
}
console.log(`✓ HyperFrames skills installed: ${fs.readdirSync(src).join(", ")}`);
