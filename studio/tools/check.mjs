// Studio health check. Prints a checklist; exits 1 if something must be fixed.
//   ./rs check            everything
//   ./rs check --key-only only the ElevenLabs key
import fs from "node:fs";
import path from "node:path";
import { ROOT, readEnv, bin, run, args } from "./lib/env.mjs";

const a = args();
const rows = [];
const add = (ok, name, fix) => rows.push({ ok, name, fix });

async function keyOk() {
  const key = readEnv().ELEVENLABS_API_KEY;
  if (!key) return [false, "missing"];
  try {
    for (const p of ["/v1/user", "/v1/models"]) {
      const r = await fetch(`https://api.elevenlabs.io${p}`, { headers: { "xi-api-key": key } });
      if (r.ok) return [true, ""];
      if (r.status === 401) return [false, "not accepted (expired or wrong)"];
    }
    return [false, "not accepted"];
  } catch { return [false, "no internet?"]; }
}

const [kOk, kWhy] = await keyOk();
add(kOk, "ElevenLabs key", kOk ? "" : `${kWhy}. Run: bash setup/ask-key.sh  (Windows: powershell -ExecutionPolicy Bypass -File setup/ask-key.ps1)`);

if (!a["key-only"]) {
  const [maj, min] = process.versions.node.split(".").map(Number);
  add(maj > 22 || (maj === 22 && min >= 19), `Node ${process.versions.node}`, "Run the setup again");
  const ff = run(bin("ffmpeg"), ["-version"]); add(ff.code === 0, "ffmpeg", "Run the setup again");
  const fp = run(bin("ffprobe"), ["-version"]); add(fp.code === 0, "ffprobe", "Run the setup again");
  const hf = path.join(ROOT, "studio/node_modules/hyperframes/package.json");
  add(fs.existsSync(hf), `HyperFrames ${fs.existsSync(hf) ? JSON.parse(fs.readFileSync(hf, "utf8")).version : ""}`.trim(), "Run the setup again");
  add(fs.existsSync(path.join(ROOT, ".claude/skills/hyperframes/SKILL.md")), "HyperFrames skills for Claude", "Run: ./rs install-skills");
}

for (const r of rows) console.log(`${r.ok ? "✓" : "✗"} ${r.name}${r.ok ? "" : `  →  ${r.fix}`}`);
if (!a["key-only"]) console.log("• Magnific: Claude checks the connection itself (it can't be checked from here)");
process.exit(rows.every((r) => r.ok) ? 0 : 1);
