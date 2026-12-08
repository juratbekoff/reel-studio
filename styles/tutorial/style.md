# Style: tutorial

A product walkthrough for Reels: the real screen in a clean browser frame, the camera zooms to where the action
is, a cursor shows each click, a step label says where we are, captions carry the voice.

## What makes it this style
- The product is real (a screen recording or screenshots), never redrawn.
- The viewer's eye is led: zoom in on the action, cursor moves with intent, a ring on each click.
- One step at a time, numbered, same position every time.

## Canvas
- 1080×1920, 30 fps. Background `#F5F5F5` with a white radial lift at 50% 40%.

## Device frame
- x 60–1020, y 470–1066 (960×596). Radius 26, hairline `#E6E6E8`, shadow `0 30px 80px -30px rgba(17,18,20,.28)`.
- Browser bar 56 px: three `#E2E2E5` dots, URL pill `#F0F0F2` with the real domain in `#55595F` 19 px.
- Screen area 960×540 (a 16:9 recording). Record at 1920×1080 or larger; phone screens: use a phone frame
  instead (ask for a 1080×1920 screen recording and drop the browser bar).

## Type (Inter)
- Step number: 30 px, 700, uppercase, +0.08em, `#FF4D2E` ("1-qadam")
- Step text: 58 px, 900, −0.025em, `#111214`, centred at y 300–420
- Captions: 60 px, 900, ≤ 4 words per group, band y 1100–1240; highlight box `#FF4D2E` with white text on
  UI names the viewer must find ("Get started")

## Camera
- Zoom 1.6–2.2× to the action, 0.5–0.7 s `power3.inOut`, starting on the word that names the step.
- Hold while the action happens; zoom out (scale 1, same ease) before the next step if it's elsewhere.
- Never zoom more than once per 2 s; never zoom on a static screen with nothing to read.

## Cursor and clicks
- Arrow 44 px, ink fill, white outline, soft shadow. Moves 0.6–0.9 s `power2.inOut`, arrives ≥ 0.3 s before
  the click. Hidden until its first move.
- Click: arrow presses to 0.82× for 0.08 s; coral ring 6 px from 0.3→1.25× with fade, 0.55 s `power2.out`.
- The click lands on the word that says "bosing / click".

## Pace
- A step every 3–6 s. Cut waiting time; speed up typing or loading 2–4× (say so with a small "⏩ 3×" label).
- Frame 0: step 1 label and the screen already visible.

## Sound
- Voice leads. Optional quiet music 14–16 dB under the voice. A soft click SFX on each click (−20 dB).

## Privacy
- Blur or replace emails, tokens, phone numbers and other people's names before they're on screen.
