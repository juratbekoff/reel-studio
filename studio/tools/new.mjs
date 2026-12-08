// Start a new project from a style.
//   ./rs new <name> [--style dark-explainer|story-cards|tutorial|<your style>]
// Creates projects/<name>/ : brief.md, notes.md, index.html (+ compositions/, assets/) from the style's template,
// versions/ (finished renders, never overwritten), drafts/ (quick previews).
import fs from "node:fs";
import path from "node:path";
import { ROOT, args, fail } from "./lib/env.mjs";

const a = args();
const name = String(a._[0] || "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
if (!name) fail("usage: ./rs new <name> [--style <style>]");
const dir = path.join(ROOT, "projects", name);
if (fs.existsSync(dir)) fail(`projects/${name} already exists. Pick another name (e.g. ${name}-2).`);
const style = a.style || "";
const tpl = style ? path.join(ROOT, "styles", style, "template") : "";
if (style && !fs.existsSync(tpl)) fail(`no template for style "${style}". Styles: ${fs.readdirSync(path.join(ROOT, "styles")).join(", ")}`);

fs.mkdirSync(dir, { recursive: true });
for (const d of ["assets", "compositions", "versions", "drafts", "script"]) fs.mkdirSync(path.join(dir, d), { recursive: true });
if (tpl) fs.cpSync(tpl, dir, { recursive: true });
fs.writeFileSync(path.join(dir, "hyperframes.json"), JSON.stringify({
  $schema: "https://hyperframes.heygen.com/schema/hyperframes.json",
  registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry",
  paths: { blocks: "compositions", components: "compositions/components", assets: "assets" },
  media: { autoProxy: true },
}, null, 2));
fs.writeFileSync(path.join(dir, "meta.json"), JSON.stringify({ id: name, name, createdAt: new Date().toISOString() }, null, 2));
fs.writeFileSync(path.join(dir, "brief.md"), `# ${name}: brief

- Goal:
- Audience:
- Platform and format: Instagram Reels, 1080×1920
- Length:
- Style: ${style || "(new: from a reference)"}
- Reference(s):
- Script / voice:
- Brand (logo, colours, fonts):
- Music:
- Call to action:
`);
fs.writeFileSync(path.join(dir, "notes.md"), `# ${name}: log\n\nOne line per version: what changed and why.\n\n`);
console.log(`✓ projects/${name}${style ? ` (style: ${style})` : ""}`);
