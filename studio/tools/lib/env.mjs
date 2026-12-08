// Shared helpers for studio tools: paths, the .env key (never printed), ffmpeg, small utils.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
export const IS_WIN = process.platform === "win32";
const RT_BIN = path.join(ROOT, ".runtime", "bin");

export function readEnv() {
  const file = path.join(ROOT, ".env");
  const out = {};
  if (!fs.existsSync(file)) return out;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*["']?(.*?)["']?\s*$/);
    if (m) out[m[1]] = m[2];
  }
  return out;
}

export function writeEnvVar(name, value) {
  const file = path.join(ROOT, ".env");
  let text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  const line = `${name}=${value}`;
  text = new RegExp(`^${name}=.*$`, "m").test(text) ? text.replace(new RegExp(`^${name}=.*$`, "m"), line) : (text && !text.endsWith("\n") ? text + "\n" : text) + line + "\n";
  fs.writeFileSync(file, text, { mode: 0o600 });
}

export function elevenKey() {
  const k = process.env.ELEVENLABS_API_KEY || readEnv().ELEVENLABS_API_KEY;
  if (!k) fail("No ElevenLabs key. Run the setup again (it opens the key window): bash setup/ask-key.sh  (Windows: powershell -File setup/ask-key.ps1)");
  return k;
}

export function bin(name) {
  const local = path.join(RT_BIN, IS_WIN ? `${name}.exe` : name);
  return fs.existsSync(local) ? local : name;
}

export function has(cmd) {
  const r = spawnSync(cmd, ["-version"], { encoding: "utf8" });
  return r.status === 0;
}

// Run a command, return { code, out, err }. Never uses a shell, so paths with spaces are safe.
export function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: "utf8", maxBuffer: 1 << 28, ...opts });
  return { code: r.status ?? 1, out: r.stdout || "", err: r.stderr || "" };
}

export const ffmpeg = (args, opts) => run(bin("ffmpeg"), ["-hide_banner", ...args], opts);
export const ffprobe = (args) => run(bin("ffprobe"), ["-v", "error", ...args]);

export function args(argv = process.argv.slice(2)) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const n = argv[i + 1];
      if (n === undefined || n.startsWith("--")) o[k] = true; else { o[k] = n; i++; }
    } else o._.push(a);
  }
  return o;
}

export function fail(msg) { console.error(`✗ ${msg}`); process.exit(1); }

export async function eleven(pathname, { method = "GET", json, form } = {}) {
  const headers = { "xi-api-key": elevenKey() };
  let body;
  if (json) { headers["Content-Type"] = "application/json"; body = JSON.stringify(json); }
  if (form) body = form;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(`https://api.elevenlabs.io${pathname}`, { method, headers, body });
    if (res.ok) return res;
    const text = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < 4) { await new Promise((r) => setTimeout(r, 1500 * attempt)); continue; }
    fail(`ElevenLabs ${res.status}: ${text.slice(0, 300)}`);
  }
}

// Integrated loudness (LUFS) and true peak of a file or a slice of it.
export function loudness(file, { ss, t } = {}) {
  const pre = []; if (ss != null) pre.push("-ss", String(ss)); if (t != null) pre.push("-t", String(t));
  const r = ffmpeg([...pre, "-i", file, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"]);
  const s = r.err.slice(r.err.lastIndexOf("Summary:"));
  const I = s.match(/I:\s+(-?[\d.]+|-inf)\s+LUFS/); const P = s.match(/Peak:\s+(-?[\d.]+|-inf)\s+dBFS/);
  return { lufs: I ? parseFloat(I[1]) : null, peak: P ? parseFloat(P[1]) : null };
}

export function duration(file) {
  const r = ffprobe(["-show_entries", "format=duration", "-of", "csv=p=0", file]);
  return parseFloat(r.out) || 0;
}
