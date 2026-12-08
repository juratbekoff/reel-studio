// Music tools.
//   ./rs music analyze <track>       -> <track>.json next to it: length, loudness, where the beat starts, tempo,
//                                        loudest sections. Keeps any notes already written there.
//   ./rs music level --voice <voice.mp3> --track <track> [--skip 6.1] [--gap 12]
//                                    -> the data-volume to give the music so it sits <gap> dB under the voice
import fs from "node:fs";
import { args, fail, ffmpeg, loudness, duration, bin } from "./lib/env.mjs";
import { spawnSync } from "node:child_process";

const a = args();
const cmd = a._[0];

function pcm(file, rate = 11025, ss = 0) {
  const r = spawnSync(bin("ffmpeg"), ["-v", "error", "-ss", String(ss), "-i", file, "-ac", "1", "-ar", String(rate), "-f", "s16le", "-"], { maxBuffer: 1 << 30 });
  if (r.status) fail(String(r.stderr).slice(-300));
  return new Int16Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length / 2);
}
const db = (x) => (x > 0 ? 20 * Math.log10(x) : -120);

if (cmd === "analyze") {
  const file = a._[1];
  if (!file || !fs.existsSync(file)) fail("usage: ./rs music analyze <track>");
  const rate = 11025, s = pcm(file, rate);
  const hop = Math.round(rate * 0.05); // 50 ms windows
  const rms = [];
  for (let i = 0; i + hop <= s.length; i += hop) { let e = 0; for (let j = i; j < i + hop; j++) e += (s[j] / 32768) ** 2; rms.push(db(Math.sqrt(e / hop))); }
  const loudest = Math.max(...rms);
  // beat start: where the music becomes steadily full, not a lone hit in a quiet intro
  const med = (arr) => { const x = [...arr].sort((p, q) => p - q); return x[Math.floor(x.length / 2)] ?? -120; };
  let beatStart = 0;
  for (let i = 0; i + 40 < rms.length; i++) {
    const before = i >= 20 ? med(rms.slice(i - 20, i)) : -120;
    const after = med(rms.slice(i, i + 40));
    if (after > loudest - 20 && after - before > 8 && rms[i] > after - 6 && Math.min(...rms.slice(i, i + 20)) > after - 18) { beatStart = +(i * 0.05).toFixed(2); break; }
  }
  // tempo: autocorrelation of the onset envelope (10 ms frames), 70-180 BPM
  const fh = Math.round(rate * 0.01); const env = [];
  for (let i = 0; i + fh <= s.length; i += fh) { let e = 0; for (let j = i; j < i + fh; j++) e += Math.abs(s[j]); env.push(e / fh); }
  const on = env.map((v, i) => Math.max(0, v - (env[i - 1] ?? v)));
  let best = 0, bestLag = 0;
  for (let lag = Math.round(6000 / 180); lag <= Math.round(6000 / 70); lag++) {
    let c = 0; for (let i = lag; i < on.length; i++) c += on[i] * on[i - lag];
    if (c > best) { best = c; bestLag = lag; }
  }
  const bpm = bestLag ? Math.round(6000 / bestLag) : null;
  // loudness per 5 s block -> sections
  const per = []; for (let t = 0; t < rms.length * 0.05; t += 5) { const sl = rms.slice(t / 0.05, (t + 5) / 0.05); per.push({ at: t, db: +(sl.reduce((x, y) => x + y, 0) / sl.length).toFixed(1) }); }
  const top = [...per].sort((x, y) => y.db - x.db).slice(0, 3).map((p) => p.at).sort((x, y) => x - y);
  const out = file.replace(/\.[^.]+$/, "") + ".json";
  const old = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, "utf8")) : {};
  const info = {
    file: file.split(/[\\/]/).pop(),
    source: old.source ?? "", license: old.license ?? "", contentIdRisk: old.contentIdRisk ?? "unknown",
    mood: old.mood ?? "", notes: old.notes ?? [], usedIn: old.usedIn ?? [],
    duration: +duration(file).toFixed(2), lufs: loudness(file).lufs, bpm, beatStart,
    quietIntro: beatStart > 1.5, loudestSections: top, loudnessEvery5s: per,
  };
  fs.writeFileSync(out, JSON.stringify(info, null, 2));
  console.log(`✓ ${out}\n  ${info.duration}s, ${info.lufs} LUFS, ~${bpm} BPM, beat starts at ${beatStart}s${info.quietIntro ? " (quiet intro: start the music at " + beatStart + "s with data-media-start)" : ""}\n  loudest parts start at: ${top.join("s, ")}s`);
} else if (cmd === "level") {
  if (!a.voice || !a.track) fail("usage: ./rs music level --voice <voice> --track <track> [--skip s] [--gap 12]");
  const gap = parseFloat(a.gap ?? 12);
  const v = loudness(a.voice).lufs;
  const m = loudness(a.track, { ss: a.skip ?? 0, t: duration(a.voice) || 60 }).lufs;
  const vol = Math.min(1, Math.pow(10, (v - gap - m) / 20));
  console.log(JSON.stringify({ voiceLufs: v, musicLufs: m, gapDb: gap, dataVolume: +vol.toFixed(3) }));
  console.log(`→ music data-volume="${vol.toFixed(3)}" puts it ${gap} dB under the voice`);
} else fail("usage: ./rs music analyze <track>  |  ./rs music level --voice v.mp3 --track t.mp3 [--skip s] [--gap 12]");
