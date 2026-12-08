# Quality gate

Nothing is sent until all four steps pass. A failure means fix and render again (a new version), then run the
gate again from step 1.

## 1. Machine check

`./rs render` runs `./rs qc` on the result; for any other file run `./rs qc <video>`. Every ❌ must be fixed:
size 1080×1920, ≥ 29.9 fps, ≥ 5 Mbps, audio present, −14 LUFS (±1.5), peaks ≤ −1 dB, no black frames.
Every ⚠️ needs a reason to keep it (a deliberate 3 s hold is fine; a silent first second is not).

Also check:
- Music vs voice: `./rs music level --voice <voice> --track <track> --skip <start>` reports where they sit;
  speech must stay ~12 dB above the music.
- Length matches the brief (±10%).
- Transcribe the final (`./rs transcribe versions/vN/render.mp4`): brand names, numbers and the CTA come out right.

## 2. Your own frame review

Look at `render.sheet.jpg` and `render.first.jpg`, then pull full-size frames at every scene change and every
caption highlight (`ffmpeg -ss <t> -i render.mp4 -frames:v 1 f.jpg`). For each frame, check against `craft.md`:

- [ ] First frame: hook visible, not black, readable as a thumbnail
- [ ] Text inside the safe zone, nothing under the Instagram UI, nothing over a face
- [ ] Captions match the words being said at that time; highlights on meaning words
- [ ] Hierarchy clear in one glance; ≤ 2 fonts; consistent margins and alignment
- [ ] Colours from the style/brand only; contrast readable
- [ ] Images sharp, people consistent, no religious attire or symbols
- [ ] Nothing from the banned list
- [ ] Something changes every 1–3 s (compare neighbouring frames 1 s apart through the whole video)
- [ ] Matches the reference/style side by side (put a reference frame next to yours)
- [ ] The ending lands on the CTA, no dead tail

Score it 1–10 on: hook, pace, motion, typography, sound, brand fit, "would a pro post this". Anything under 8 →
fix before going on. Write the scores and fixes into `versions/vN/review.md`.

## 3. Independent reviewer

Get a second opinion that isn't anchored on your reasoning. Start a subagent (Agent tool) and give it only:
the path to the video, the frame sheet, 6–10 full-size frames you extracted, 2–3 reference frames (if any), the
brief, and `craft.md`. Not your notes, not what you intended. Prompt:

> You are a picky senior motion designer reviewing a junior's Instagram reel before it goes to a client.
> Look at the frames and the brief. List every problem a professional would notice: typography, timing, safe
> zones, motion, colour, consistency with the reference, anything that looks generic or AI-made. Be specific
> (frame time, element, what's wrong, the fix). Then give one verdict: SHIP or FIX.

Fix everything it finds that is real (it can be wrong; check each point on the frames). If the verdict was FIX,
render the fixed version and run the gate again. If you can't start a subagent, do this review yourself as a
separate pass, reading only those inputs.

## 4. Send

Only now. Tell the person in 2–3 lines what's in it. Don't list the checks unless they ask; do mention anything
you couldn't fix and why (a weak source file, a copyright risk).
