# Styles

A style is a look measured from a reference and saved so it can be reused without the reference:

```
styles/<style>/
  style.md      the spec: every choice as a number (see below)
  template/     HyperFrames starter: index.html (+ compositions/, assets/) already in this look
  learned.md    the person's corrections for this style (local, never committed)
```

Saved styles: `ls styles/`. Starters that ship with the studio: `dark-explainer` (dark background, 3D cartoon
presenter, word captions with highlights, icon scenes), `story-cards` (light cream page, serif headline, reel cover cards with play counts, yellow sticker
labels), `tutorial` (screen recording with zoom-ins, cursor highlight, step labels and captions).

## From a reference to a style

1. Save the file to `references/<short-name>.<ext>`.
2. Measure it. All of these, not some:
   - **Format:** `ffprobe` size, fps, length.
   - **Cuts:** `ffmpeg -i ref -vf "select='gt(scene,0.3)',showinfo" -f null -` → cut times → average and
     shortest shot length.
   - **Frames:** a sheet every 1 s (`ffmpeg -i ref -vf fps=1,scale=270:-1,tile=6x4 sheet.jpg`) plus full-size
     frames at 3–4 key moments. Look at them closely.
   - **Words:** `./rs transcribe ref` → words per second, words per caption group, how captions appear.
   - **Sound:** `./rs music analyze` on the reference (beat, loudness), whether music runs under speech, sound
     effects and where they hit.
3. Write `styles/<name>/style.md` with this outline, numbers everywhere:
   - Canvas: size, background (hex), texture/glow
   - Type: font family (closest free match: Inter, Montserrat, Manrope, Poppins, Bebas Neue…), sizes in px for
     headline/caption/label, weight, letter spacing, case, colour (hex)
   - Captions: words per group, position (px from top), how a word appears (cut / pop 0.12 s / fade), highlight
     style and how often
   - Layout: where the presenter/subject sits, safe margins, what stays on screen
   - Motion: easing names and durations (e.g. in `power3.out` 0.35 s, out `power2.in` 0.2 s), scene change type
     and length, camera moves (punch-in 1.08× over 0.4 s)
   - Pace: average shot length, new element every N s, hook in the first N s
   - Colour: palette with hex, accent usage rule
   - Sound: music level under the voice (dB), where music starts, SFX list and when
   - What makes it *this* style: 3 bullets
4. Build `template/` from the closest starter, changed to match the spec. Render a 5-second test of the template
   and compare frames side by side with the reference. Adjust until a viewer would say "same style".
5. Tell the person the style name and a one-paragraph summary. Next time they can say "in <name> style".

Copy the **look and the pacing**, never their logo, their character, their footage or their exact words.

## Using a style

Read `style.md` and `learned.md` before building; `learned.md` wins over `style.md` when they disagree. When a
correction is about the style (not just this video), add it to `learned.md` in one line with the date.
