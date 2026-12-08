// Quality check of a finished video. Writes qc.md, sheet.jpg (12 frames) and first.jpg next to the video.
//   ./rs qc <video> [--landscape]
// Exit code 1 if a hard check fails.
import fs from "node:fs";
import path from "node:path";
import { args, fail, ffmpeg, ffprobe, loudness, duration } from "./lib/env.mjs";

const a = args();
const file = a._[0];
if (!file || !fs.existsSync(file)) fail("usage: ./rs qc <video> [--landscape]");
const dir = path.dirname(file), base = path.basename(file, path.extname(file));
const res = [];
const check = (level, ok, name, detail) => res.push({ level, ok, name, detail });

const pr = JSON.parse(ffprobe(["-show_streams", "-show_format", "-of", "json", file]).out || "{}");
const v = (pr.streams || []).find((s) => s.codec_type === "video");
const au = (pr.streams || []).find((s) => s.codec_type === "audio");
const dur = duration(file);
if (!v) fail("no video stream");
const [W, H] = a.landscape ? [1920, 1080] : [1080, 1920];
check("hard", v.width === W && v.height === H, "Resolution", `${v.width}×${v.height} (need ${W}×${H})`);
const [fn, fd] = String(v.r_frame_rate).split("/").map(Number); const fps = fn / (fd || 1);
check("hard", fps >= 29.9, "Frame rate", `${fps.toFixed(2)} fps`);
const vbr = parseInt(v.bit_rate || pr.format?.bit_rate || 0) / 1e6;
check(vbr < 1.5 ? "hard" : "soft", vbr >= 8, "Video bitrate", `${vbr.toFixed(1)} Mbps (finals export at 12 so Instagram's re-encode stays sharp)`);
check("hard", !!au, "Audio track", au ? `${au.codec_name}, ${au.sample_rate} Hz` : "missing");

if (au) {
  const L = loudness(file);
  check("hard", L.lufs !== null && L.lufs >= -15.5 && L.lufs <= -12.5, "Loudness", `${L.lufs} LUFS (target -14)`);
  check("hard", L.peak !== null && L.peak <= -1.0, "True peak", `${L.peak} dBFS (max -1)`);
  const sil = ffmpeg(["-t", "0.5", "-i", file, "-vn", "-af", "silencedetect=n=-45dB:d=0.3", "-f", "null", "-"]).err;
  check("soft", !/silence_start/.test(sil), "Sound from the first frame", /silence_start/.test(sil) ? "the first 0.3 s are silent" : "ok");
}

const bl = ffmpeg(["-i", file, "-an", "-vf", "blackdetect=d=0.25:pix_th=0.06:pic_th=0.98", "-f", "null", "-"]).err;
const blacks = [...bl.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map((m) => [+m[1], +m[2]]).filter(([s]) => s < dur - 1.2);
check("hard", blacks.length === 0, "No black frames", blacks.length ? blacks.map(([s, e]) => `${s.toFixed(1)}–${e.toFixed(1)}s`).join(", ") : "ok");

const fz = ffmpeg(["-i", file, "-an", "-vf", "freezedetect=n=0.002:d=3", "-f", "null", "-"]).err;
const freezes = [...fz.matchAll(/freeze_start: ([\d.]+)[\s\S]*?freeze_end: ([\d.]+)/g)].map((m) => [+m[1], +m[2]]).filter(([s]) => s < dur - 2.5);
check("soft", freezes.length === 0, "Nothing frozen for 3 s+", freezes.length ? freezes.map(([s, e]) => `${s.toFixed(1)}–${e.toFixed(1)}s`).join(", ") : "ok");

// frames for the visual review
const n = 12, step = dur / n;
ffmpeg(["-y", "-v", "error", "-i", file, "-vf", `fps=1/${step.toFixed(3)},scale=270:-1,tile=6x2`, "-frames:v", "1", path.join(dir, `${base}.sheet.jpg`)]);
ffmpeg(["-y", "-v", "error", "-ss", "0.05", "-i", file, "-frames:v", "1", "-vf", "scale=540:-1", path.join(dir, `${base}.first.jpg`)]);

const hardFail = res.some((r) => r.level === "hard" && !r.ok);
const md = [`# QC: ${path.basename(file)}`, "", `${dur.toFixed(2)} s · ${hardFail ? "❌ FAILED" : "✅ passed machine checks"}`, "",
  "| | Check | Result |", "|---|---|---|",
  ...res.map((r) => `| ${r.ok ? "✅" : r.level === "hard" ? "❌" : "⚠️"} | ${r.name} | ${r.detail} |`), "",
  `Frames: ${base}.sheet.jpg (every ${step.toFixed(1)} s), ${base}.first.jpg (thumbnail / first frame)`, "",
  "Next: look at both images and run the visual review in quality-gate.md before sending."].join("\n");
fs.writeFileSync(path.join(dir, `${base}.qc.md`), md);
console.log(md);
process.exit(hardFail ? 1 : 0);
