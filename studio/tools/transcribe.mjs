// Word timings from any audio or video with ElevenLabs Scribe (works for Uzbek, Russian, English...).
//   ./rs transcribe <file> [--lang uzb] [--out path.words.json]
import fs from "node:fs";
import { eleven, args, fail, ffmpeg } from "./lib/env.mjs";
import path from "node:path";
import os from "node:os";

const a = args();
const file = a._[0];
if (!file || !fs.existsSync(file)) fail("usage: ./rs transcribe <audio or video> [--lang uzb|rus|eng] [--out x.words.json]");
const tmp = path.join(os.tmpdir(), `rs-${Date.now()}.mp3`);
const c = ffmpeg(["-y", "-i", file, "-vn", "-ac", "1", "-ar", "44100", "-b:a", "128k", tmp]);
if (c.code) fail(c.err.slice(-300));
const form = new FormData();
form.append("model_id", "scribe_v2");
if (a.lang) form.append("language_code", a.lang);
form.append("file", new Blob([fs.readFileSync(tmp)]), "audio.mp3");
const r = await (await eleven("/v1/speech-to-text", { method: "POST", form })).json();
fs.rmSync(tmp, { force: true });
const words = (r.words || []).filter((w) => w.type === "word").map((w, i) => ({ id: `w${i}`, text: w.text, start: +w.start.toFixed(3), end: +w.end.toFixed(3) }));
const out = a.out || file.replace(/\.[^.]+$/, "") + ".words.json";
fs.writeFileSync(out, JSON.stringify(words, null, 1));
console.log(`✓ ${out}  ${words.length} words`);
console.log(r.text);
