// Voiceover with ElevenLabs, plus word timings for captions.
//   ./rs voice --text script.txt --out projects/x/assets/voice [--voice <id>] [--model eleven_v4]
//              [--say "noisewhy=Noise why;Reels'lariz=Rils-lariz"]   spoken spelling => caption spelling
//              [--speed 1.1]   speeds the finished audio up (or down) and the timings with it
//              [--prev "text before"] [--next "text after"]  for re-recording one line so it flows
// Writes <out>.mp3 and <out>.words.json  [{ text, start, end }]
import fs from "node:fs";
import path from "node:path";
import { eleven, args, fail, ffmpeg } from "./lib/env.mjs";

const a = args();
if (!a.text || !a.out) fail("usage: ./rs voice --text <file or text> --out <path without extension> [--voice id] [--say a=b;c=d] [--speed 1.1]");
const shown = fs.existsSync(a.text) ? fs.readFileSync(a.text, "utf8").trim() : String(a.text);
const voice = a.voice || "xYNr7ASOv9x4zO9QtMy8"; // Akmal, Uzbek/Russian male. Pick per project.
const model = a.model || "eleven_v4";
const pairs = String(a.say || "").split(";").map((p) => p.split("=")).filter((p) => p.length === 2 && p[0].trim())
  .map(([show, say]) => ({ show: show.trim(), say: say.trim() }));

let spoken = shown;
for (const p of pairs) spoken = spoken.split(p.show).join(p.say);

const body = { text: spoken, model_id: model };
if (a.prev) body.previous_text = a.prev;
if (a.next) body.next_text = a.next;
const res = await eleven(`/v1/text-to-speech/${voice}/with-timestamps?output_format=mp3_44100_128`, { method: "POST", json: body });
const r = await res.json();
fs.mkdirSync(path.dirname(a.out), { recursive: true });
const raw = a.speed ? `${a.out}.raw.mp3` : `${a.out}.mp3`;
fs.writeFileSync(raw, Buffer.from(r.audio_base64, "base64"));

// characters -> words
const al = r.alignment;
let words = [], cur = null;
al.characters.forEach((ch, i) => {
  if (/\s/.test(ch)) { if (cur) words.push(cur); cur = null; return; }
  if (!cur) cur = { text: "", start: al.character_start_times_seconds[i] };
  cur.text += ch; cur.end = al.character_end_times_seconds[i];
});
if (cur) words.push(cur);

// put caption spellings back (a spoken phrase may be several words)
for (const p of pairs) {
  const toks = p.say.split(/\s+/);
  for (let i = 0; i + toks.length <= words.length; i++) {
    const seg = words.slice(i, i + toks.length).map((w) => w.text).join(" ");
    const clean = seg.replace(/[.,!?;:'"’]+$/, "");
    if (clean === p.say) {
      const tail = seg.slice(clean.length);
      words.splice(i, toks.length, { text: p.show + tail, start: words[i].start, end: words[i + toks.length - 1].end });
    }
  }
}

const sp = a.speed ? parseFloat(a.speed) : 1;
if (a.speed) {
  const f = ffmpeg(["-y", "-i", raw, "-af", `atempo=${sp}`, "-c:a", "libmp3lame", "-b:a", "192k", `${a.out}.mp3`]);
  if (f.code) fail(f.err.slice(-400));
}
words = words.map((w, i) => ({ id: `w${i}`, text: w.text, start: +(w.start / sp).toFixed(3), end: +(w.end / sp).toFixed(3) }));
fs.writeFileSync(`${a.out}.words.json`, JSON.stringify(words, null, 1));
console.log(`✓ ${a.out}.mp3  ${words.length} words, ${words.at(-1)?.end ?? 0}s`);
