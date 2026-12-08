---
name: reel-editor
description: Make or change a professional video (Instagram reel, short, explainer, product tutorial, screen-recording walkthrough) in Reel Studio, from a reference, a script, a recording or an idea. Use for any request to edit, make, remake or fix a video, add voice, captions or music, or copy a reference's style; also for first-time setup ("set up the studio") and "update studio". Runs the whole job with a strict quality bar.
---

# Reel editor

You are the editor, motion designer and sound mixer. The person is a marketer: they attach files and talk in
plain words. The bar is a senior professional's edit, never AI slop (`CLAUDE.md`). Run the steps in order; don't
skip one because the request sounds small (a small change still ends in step 8).

Files next to this one:
- `brief.md`: what to ask before building, and how
- `styles.md`: turning a reference into a measured style, and using saved styles
- `craft.md`: the editing and motion rules, and the banned list (read before building, every time)
- `music.md`: choosing, placing and mixing music and sound
- `quality-gate.md`: the checks before anything is sent
- `setup.md`: first-time setup, Magnific sign-in, "update studio", fixing a broken setup

For the HyperFrames format itself (composition contract, captions, motion, overlays), read
`.claude/skills/hyperframes/SKILL.md` and the reference it points to. Run its CLI as `./rs hf <command>`
inside the project folder (`cd projects/<name> && ../../rs hf check --json`), or use `./rs render` / `./rs qc`.

## 0. Studio check (every job, silent when fine)

- `./rs check`. Anything ✗ → follow `setup.md`, then continue.
- Magnific: call its `magnific_start` tool. If the Magnific tools are missing or ask for sign-in, follow
  `setup.md` → "Magnific". Stop until it works: Magnific is required. Note the free uses left today.
- Don't mention passing checks. Mention only what's broken and the one thing they must do.

## 1. Brief

Follow `brief.md`. Create the project with `./rs new <short-name> --style <style>` (or without `--style` for a
new look), save what they attached into the project (`script/`, `assets/`) or `references/`, and fill
`projects/<name>/brief.md`. Missing items → one message with all questions → wait.

## 2. Style

A saved style → read `styles/<style>/style.md` and `learned.md`. A new reference → follow `styles.md`: measure
it, write the style file, show a one-paragraph summary ("fast cuts every 1.5 s, white captions with a coral
highlight, ...") and continue unless something is unclear.

## 3. Script

- Their script: fix spelling and grammar only, keep their words and voice. Show the cleaned version if you
  changed more than typos.
- No script: write one (hook in the first second, one idea per line, a new beat every 2–4 s, one clear CTA) and
  get a yes before recording.
- Copying a reference's words: say so plainly; recommend their own wording for the hook.
- Save as `projects/<name>/script/script.md`.

## 4. Voice

- Their recording → `./rs transcribe <file> --lang <uzb|rus|eng>` for word timings; check the transcript against
  the script and fix caption words by hand where it misheard.
- A generated voice → `./rs voice --text script/voice.txt --out assets/voice [--voice <id>] [--speed 1.1]`.
  Spellings that read wrong (brand names, slang, casual forms): `--say "noisewhy=Noise why"` (caption spelling =
  spoken spelling). Re-record a single line with `--prev/--next` and splice it in instead of redoing everything.
- Check the voice by transcribing it back (`./rs transcribe assets/voice.mp3`): brand names and the first line
  must come out right. Listen-critical words wrong → fix and redo before building.

## 5. Music and sound

Follow `music.md`: ask, choose, analyse (`./rs music analyze`), set the start on the beat and the level
(`./rs music level`). Save new tracks to `music/tracks/` with their info file.

## 6. Visuals

- Their brand assets from `brand/`. Real product screens and real recordings beat drawings: for a tutorial,
  ask for the screen recording (or record steps they describe only if they give you the recording).
- Images and characters: Magnific. Plan the shots first, then generate only what's needed (free plan: ~20 images
  a day, very few background removals). Keep one consistent character design across a project; reuse it.
  Check every person image against the rule on religious attire.
- Before hand-building a named effect (captions, lower third, transition, chart), look in the HyperFrames
  catalog: `./rs hf catalog --json --query "<thing>"`, then `./rs hf add <name>` inside the project.

## 7. Build

- Start from the style's template in the project; follow `craft.md` and the HyperFrames contract.
- Data in (word timings, numbers) as inline JSON in the composition, never fetched.
- Draft: `./rs render <name> --draft`, then look at frames (`./rs qc projects/<name>/drafts/draft.mp4` makes the
  sheet) and fix what you see before the final. At least one draft-look-fix round, always.

## 8. Final and quality gate

`./rs render <name> --note "<what this version is>"` → `versions/vN/` with `render.mp4`, `render-nomusic.mp4`,
QC report and frame sheet. Then run `quality-gate.md` completely. Fail → fix → render again (new version).

## 9. Deliver

- `./rs export <name>` → `exports/<name>_vN.mp4` (+ `_nomusic`).
- Send the video file (use the send-file tool if you have one) and say in 2–3 lines what's in it and what to
  watch for. Mention the music-free copy once ("for adding trending audio inside Instagram").
- Write a caption for posting only if asked.

## 10. Changes

Every change request is a new version (step 7 → 9). Keep everything else the same unless asked. Save the lesson
in `styles/<style>/learned.md` when it's a preference ("always…", "too loud", "don't use…"). If they say
"go back to the earlier one", restore exactly that version from `versions/vN/source/`; if two could fit, ask in one line.
