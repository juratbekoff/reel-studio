# Craft rules

What separates a professional edit from AI slop. Read before every build. The style file decides the look;
these rules hold in every style.

## The first second
- Frame 0 is the thumbnail and the hook: the subject, the result or one bold line is already on screen.
  Never black, never a logo, never an empty background fading in.
- Sound from frame 0 (music or voice). Silence at the start reads as broken.
- The question or the promise lands in the first 1–2 s. Muted viewers must get the hook from the picture alone.

## Pace
- Something changes every 1–3 s: a new word group, a new element, a cut, a punch-in. No dead frame longer than 3 s.
- Changes land on speech (the word that matters) or on the beat, never at random times.
- Shots of 1–2 s for reels, 2–4 s for tutorials. Hold longer only on purpose (a reveal, a number).
- End on the last word or the CTA. No slow fade to black, no lingering logo.

## Motion
- Every move eases. Entrances `power3.out` / `expo.out` 0.25–0.45 s; exits faster than entrances (0.15–0.25 s,
  `power2.in`). Linear motion is only for a constant crawl or a progress bar.
- Animate transform and opacity (scale, translate, rotate), never width/height/top/left.
- Stagger groups by 0.04–0.08 s per item; never everything at once, never the same delay for everything.
- Scale pops: from 0.85–0.92, not from 0. Slides: 30–80 px, not across the screen.
- One idea moves at a time. If three things animate at once, two of them are noise.
- Punch-ins on emphasis: 1.05–1.12× over 0.3–0.5 s. Not on every line.
- Overshoot (`back.out`) only for playful styles, and only on small elements.

## Type and layout
- Two font families at most (usually one). Clear hierarchy: headline ≥ 1.6× caption size.
- Vertical 1080×1920: text and key content inside x 120–888, y 288–1248 (Reels/TikTok/Shorts UI covers the rest).
  Captions at the bottom of that band. Nothing readable under 28 px; captions 52–72 px.
- Max ~5 words per caption group, 2 lines max. Cut words, never shrink the text.
- Captions are synced to word timings: a word appears when it's said (±0.05 s), never early.
- Highlight 1 word in 2–3 groups at most; highlight meaning (numbers, the key noun), not filler.
- Left-align or centre with intent; keep one alignment per scene. Consistent margins.
- Never put text or a card over a face.
- Uzbek: o‘ and g‘ with the turned comma (‘), other apostrophes as ’ (the templates do this for captions and
  labels when `<html lang="uz">`). Russian: «ёлочки» quotes. Check the language's own spelling, not English rules.

## Colour and image
- The palette from the style or brand, nothing else. One accent colour, used for meaning (highlight, the result).
- Contrast: text over images needs a scrim or a solid plate; check it on the frame, not in your head.
- Images sharp at their display size (never upscale a small logo). Real screens/products from their source.
- Consistent light and look across generated images (same prompt base, same character sheet).

## Sound
- Voice is king: music sits ~12 dB under speech (see `music.md`), starts on the beat, ends on a phrase.
- Cuts and big reveals land on beats when music has a clear beat.
- SFX only for visible actions (a tap, a pop-in, a counter). Quiet (−18 to −24 dB under voice), short, varied.
  No whoosh on every transition, no page-flip sounds.
- Final loudness −14 LUFS, peaks under −1 dB (the render tool does this).

## Banned (the slop list)
- Purple-to-blue or rainbow gradients; neon glow on everything; random lens flares and light leaks.
- Emoji as graphics; generic "AI brain", robot, circuit-board, rocket, lightbulb icons; stock-clipart people.
- Floating particles, bokeh or blobs with no meaning; parallax "depth" for its own sake.
- Fade-in on every element; spin-ins; bounce on everything; typewriter effect on long text.
- Centre-aligned walls of text; more than 2 fonts; drop shadows on flat UI; glassmorphism by default.
- Filler copy: "Unlock your potential", "Game-changer", "In today's fast-paced world", "Let's dive in",
  "Revolutionize", "Elevate". Write what the product does, with numbers.
- Fake UI that doesn't match the real product, fake numbers, fake testimonials.
- Text cut off by the Instagram UI; captions out of sync; a black first frame; a silent first second.
- Logo intro or outro animations longer than 1 s.

## Tutorials (screen recordings)
- Record or receive at 1080p+; render with `--video-frame-format png` quality for sharp UI.
- Zoom to where the action is (1.5–2.2×, 0.5 s ease in/out), hold while it happens, zoom out between steps.
- Highlight the cursor/click target (a ring or soft spotlight), not the whole screen.
- Step label at each step ("Step 2: Connect Instagram"), same position every time.
- Cut waiting time (loading, typing long text) or speed it up 2–4× with a small "⏩" mark. Never show a spinner
  for more than 1 s.
- Blur or replace private data (emails, tokens, other people's names) before it's on screen.
