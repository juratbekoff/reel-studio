// Render a project.
//   ./rs render <project> --draft            quick preview -> projects/<p>/drafts/draft.mp4 (may be overwritten)
//   ./rs render <project> --note "what changed"
//        final -> projects/<p>/versions/vN/ (N = next free number, never overwrites):
//        render.mp4 (with music), render-nomusic.mp4 (for adding trending audio in Instagram),
//        source/ (the exact composition used), qc report + frame sheet. Audio normalised to -14 LUFS.
//   [--no-nomusic] skip the music-free copy   [--composition other.html]
import fs from "node:fs";
import path from "node:path";
import { ROOT, args, fail, run, ffmpeg, IS_WIN } from "./lib/env.mjs";

const a = args();
const name = a._[0];
if (!name) fail("usage: ./rs render <project> [--draft] [--note \"...\"]");
const dir = path.isAbsolute(name) || name.includes("/") ? path.resolve(name) : path.join(ROOT, "projects", name);
if (!fs.existsSync(path.join(dir, "index.html"))) fail(`no index.html in ${dir}`);
const comp = a.composition || "index.html";
const node = process.execPath;
const hfBin = path.join(ROOT, "studio/node_modules/hyperframes/bin/hyperframes.mjs");
const hf = (argv) => run(node, [hfBin, ...argv], { cwd: dir, stdio: ["ignore", "inherit", "inherit"] });

// 1. check (lint, layout, contrast, motion...): stop on errors
const chk = run(node, [hfBin, "check", "--json"], { cwd: dir });
let report = null; try { report = JSON.parse(chk.out); } catch {}
const errors = [];
if (report) for (const [section, v] of Object.entries(report)) {
  for (const f of (v && typeof v === "object" && Array.isArray(v.findings) ? v.findings : [])) if (f.severity === "error") errors.push(`${section}: ${f.code} ${f.selector || ""} ${f.message}`);
}
if (errors.length) { console.error(errors.join("\n")); fail("hyperframes check found errors: fix them first (details above)"); }

function normalise(src, dst) {
  // two-pass loudnorm to -14 LUFS / -1.5 dBTP, video stream copied untouched
  const p1 = ffmpeg(["-i", src, "-vn", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"]).err;
  const j = JSON.parse(p1.slice(p1.lastIndexOf("{"), p1.lastIndexOf("}") + 1));
  const af = `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo`;
  const r = ffmpeg(["-y", "-i", src, "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "192k", "-ac", "2", "-movflags", "+faststart", dst]);
  if (r.code) throw new Error(r.err.slice(-500));
}

if (a.draft) {
  fs.mkdirSync(path.join(dir, "drafts"), { recursive: true });
  const out = path.join(dir, "drafts", "draft.mp4");
  const r = hf(["render", "-c", comp, "-q", "draft", "-o", out]);
  if (r.code) fail("render failed");
  console.log(`✓ draft: ${path.relative(ROOT, out)}`);
  process.exit(0);
}

// 2. next version folder
const vroot = path.join(dir, "versions"); fs.mkdirSync(vroot, { recursive: true });
const nums = fs.readdirSync(vroot).map((d) => +(d.match(/^v(\d+)$/)?.[1] ?? 0));
const v = `v${Math.max(0, ...nums) + 1}`, vdir = path.join(vroot, v);
fs.mkdirSync(vdir);
const failV = (m) => { fs.rmSync(vdir, { recursive: true, force: true }); fail(m + ` (${v} removed)`); };

// 3. render with music
const raw = path.join(vdir, "raw.mp4");
if (hf(["render", "-c", comp, "--video-bitrate", "12M", "--keyframe-interval", "2", "-o", raw]).code) failV("render failed");
try { normalise(raw, path.join(vdir, "render.mp4")); } catch (e) { failV("loudness step failed: " + e.message); } fs.rmSync(raw);

// 4. render without music (the <audio id="music"> element removed)
const html = fs.readFileSync(path.join(dir, comp), "utf8");
const musicRe = /<audio\b[^>]*\bid=["']music["'][^>]*>\s*<\/audio>/i;
if (!a["no-nomusic"] && musicRe.test(html)) {
  const nm = path.join(dir, comp.replace(/\.html$/, "") + ".nomusic.html");
  fs.writeFileSync(nm, html.replace(musicRe, ""));
  const raw2 = path.join(vdir, "raw-nomusic.mp4");
  const r = hf(["render", "-c", path.basename(nm), "--video-bitrate", "12M", "--keyframe-interval", "2", "-o", raw2]);
  fs.rmSync(nm, { force: true });
  if (r.code) failV("music-free render failed");
  try { normalise(raw2, path.join(vdir, "render-nomusic.mp4")); } catch (e) { failV("loudness step failed: " + e.message); } fs.rmSync(raw2);
}

// 5. keep the exact source of this version
const src = path.join(vdir, "source"); fs.mkdirSync(src);
fs.copyFileSync(path.join(dir, comp), path.join(src, comp));
if (fs.existsSync(path.join(dir, "compositions"))) fs.cpSync(path.join(dir, "compositions"), path.join(src, "compositions"), { recursive: true });

// 6. log + QC
fs.appendFileSync(path.join(dir, "notes.md"), `- ${v} (${new Date().toISOString().slice(0, 10)}): ${a.note || "(no note)"}\n`);
console.log(`✓ ${path.relative(ROOT, path.join(vdir, "render.mp4"))}`);
const q = run(node, [path.join(ROOT, "studio/tools/qc.mjs"), path.join(vdir, "render.mp4")], { stdio: ["ignore", "inherit", "inherit"] });
process.exit(q.code);
